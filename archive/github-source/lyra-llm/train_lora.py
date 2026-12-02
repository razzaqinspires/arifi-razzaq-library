#!/usr/bin/env python3
# train_lora.py (from assistant message)
import os
import argparse
import json
import gzip
import math
from pathlib import Path
import logging
logging.basicConfig(level=logging.INFO, format='[train] %(asctime)s %(levelname)s %(message)s')

def parse_args():
    p = argparse.ArgumentParser()
    p.add_argument("--dataset", type=str, required=True)
    p.add_argument("--output_dir", type=str, required=True)
    p.add_argument("--base_model", type=str, required=True)
    p.add_argument("--micro_batch_size", type=int, default=4)
    p.add_argument("--batch_size", type=int, default=128)
    p.add_argument("--num_epochs", type=int, default=3)
    p.add_argument("--learning_rate", type=float, default=2e-4)
    p.add_argument("--use_qlora", type=lambda x: x.lower()=='true', default=True)
    p.add_argument("--lora_r", type=int, default=16)
    p.add_argument("--lora_alpha", type=int, default=32)
    p.add_argument("--target_modules", type=str, default="q_proj,k_proj,v_proj,o_proj")
    p.add_argument("--max_seq_len", type=int, default=2048)
    p.add_argument("--save_total_limit", type=int, default=3)
    p.add_argument("--push_to_hub", type=lambda x: x.lower()=='true', default=False)
    p.add_argument("--hub_repo_id", type=str, default=None)
    p.add_argument("--trust_remote_code", type=lambda x: x.lower()=='true', default=True)
    return p.parse_args()

args = parse_args()
os.makedirs(args.output_dir, exist_ok=True)

import torch
from datasets import load_dataset
from transformers import AutoTokenizer, default_data_collator
from peft import LoraConfig, get_peft_model, prepare_model_for_kbit_training
from transformers import AutoModelForCausalLM

logging.info("Loading tokenizer and base model: %s", args.base_model)
tokenizer = AutoTokenizer.from_pretrained(args.base_model, use_fast=False, trust_remote_code=args.trust_remote_code)
if tokenizer.pad_token_id is None:
    tokenizer.add_special_tokens({'pad_token': '[PAD]'})

device_count = torch.cuda.device_count()
logging.info("CUDA device count: %s", device_count)

model_kwargs = {}
if args.use_qlora:
    try:
        model = AutoModelForCausalLM.from_pretrained(
            args.base_model,
            load_in_4bit=True,
            device_map="auto",
            trust_remote_code=args.trust_remote_code
        )
        logging.info("Loaded model in 4-bit (QLoRA) mode.")
    except Exception as e:
        logging.error("Failed to load model in 4-bit mode. Error: %s", e)
        logging.info("Attempting to load full-precision model (may OOM).")
        model = AutoModelForCausalLM.from_pretrained(args.base_model, device_map="auto", trust_remote_code=args.trust_remote_code)
else:
    model = AutoModelForCausalLM.from_pretrained(args.base_model, device_map="auto", trust_remote_code=args.trust_remote_code)

if args.use_qlora:
    model = prepare_model_for_kbit_training(model)

target_modules = [m.strip() for m in args.target_modules.split(",") if m.strip()]
lora_config = LoraConfig(
    r=args.lora_r,
    lora_alpha=args.lora_alpha,
    target_modules=target_modules,
    lora_dropout=0.05,
    bias="none",
    task_type="CAUSAL_LM"
)

model = get_peft_model(model, lora_config)
logging.info("PEFT/LoRA modules attached. Trainable parameters (rough): %s", sum(p.numel() for p in model.parameters() if p.requires_grad))

def read_jsonl(file_path):
    if file_path.endswith(".gz"):
        with gzip.open(file_path, "rt", encoding="utf-8") as f:
            for line in f:
                line = line.strip()
                if not line: continue
                yield json.loads(line)
    else:
        with open(file_path, "r", encoding="utf-8") as f:
            for line in f:
                line = line.strip()
                if not line: continue
                yield json.loads(line)

records = []
for rec in read_jsonl(args.dataset):
    if "text" in rec:
        text = rec["text"]
    elif "prompt" in rec and "response" in rec:
        text = f"### Prompt:\n{rec['prompt']}\n\n### Response:\n{rec['response']}"
    else:
        if "content" in rec:
            text = rec["content"]
        else:
            text = json.dumps(rec, ensure_ascii=False)
    if not isinstance(text, str) or len(text.strip()) < 4:
        continue
    records.append({"text": text})

logging.info("Records loaded (count): %d", len(records))
if len(records) == 0:
    logging.error("No usable records found in dataset. Exiting.")
    raise SystemExit(1)

from datasets import Dataset
ds = Dataset.from_list(records)

def tokenize_fn(examples):
    out = tokenizer(examples["text"], truncation=True, max_length=args.max_seq_len)
    return out

tokenized = ds.map(tokenize_fn, batched=True, remove_columns=["text"])
tokenized = tokenized.shuffle(seed=42)

from transformers import Trainer, TrainingArguments, default_data_collator

total_batch_size = args.micro_batch_size * max(1, (args.batch_size // args.micro_batch_size))
logging.info("Micro batch %d, target batch %d, effective batch %d", args.micro_batch_size, args.batch_size, total_batch_size)
training_args = TrainingArguments(
    output_dir=args.output_dir,
    per_device_train_batch_size=args.micro_batch_size,
    gradient_accumulation_steps=max(1, args.batch_size // args.micro_batch_size),
    num_train_epochs=args.num_epochs,
    learning_rate=args.learning_rate,
    fp16=True,
    logging_steps=50,
    save_strategy="epoch",
    save_total_limit=args.save_total_limit,
    remove_unused_columns=False,
    report_to="none",
    dataloader_pin_memory=True,
    run_name="orion-e1-lora",
)

trainer = Trainer(
    model=model,
    args=training_args,
    train_dataset=tokenized,
    data_collator=default_data_collator,
)

logging.info("Starting training...")
trainer.train()
logging.info("Training finished. Saving PEFT model to %s", args.output_dir)

model.save_pretrained(args.output_dir)
tokenizer.save_pretrained(args.output_dir)

if args.push_to_hub and args.hub_repo_id:
    try:
        logging.info("Pushing to HF Hub: %s", args.hub_repo_id)
        from huggingface_hub import Repository, login
        if os.getenv("HF_API_TOKEN"):
            login(token=os.getenv("HF_API_TOKEN"))
        model.push_to_hub(args.hub_repo_id)
        tokenizer.push_to_hub(args.hub_repo_id)
        logging.info("Pushed to hub successfully.")
    except Exception as e:
        logging.error("Push to hub failed: %s", e)

logging.info("train_lora.py complete.")
