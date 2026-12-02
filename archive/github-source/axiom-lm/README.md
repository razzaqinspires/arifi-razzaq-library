# AXIOM-LM

**Native language-model research prototype — v0.1.0**

AXIOM-LM is an experimental decoder-only Transformer language model whose parameters are initialized locally and trained from scratch. It does not call a hosted LLM provider. The first release prioritizes a transparent, reproducible training path over model size or benchmark claims.

## Capabilities

- UTF-8 byte tokenizer with explicit BOS/EOS/PAD token IDs.
- Pre-LayerNorm decoder-only Transformer with causal self-attention.
- Random parameter initialization through PyTorch.
- Next-token training from plain-text corpus files.
- Local checkpoint save/load and autoregressive sampling.
- Optional AXIOM JSONL Cloud bridge for training metadata.
- Cloud bridge disabled by default and fail-open by default.

## Requirements

- Python 3.10+
- PyTorch 2.3+
- CPU works for tiny smoke tests; CUDA is recommended for larger experiments.

## Install

```bash
python -m venv .venv
source .venv/bin/activate
python -m pip install --upgrade pip
pip install -e '.[dev]'
```

On Windows PowerShell, activate with `.venv\Scripts\Activate.ps1`.

## Train a tiny model from scratch

```bash
axiom-lm train \
  --config configs/tiny.json \
  --data data/sample_corpus.txt \
  --out runs/tiny \
  --steps 100 \
  --batch-size 8
```

Generate text from that checkpoint:

```bash
axiom-lm generate --checkpoint runs/tiny --prompt "AXIOM FORGE"
```

The included corpus is only a smoke-test corpus. It is not large or diverse enough to create a useful general-purpose assistant. Training for a few steps verifies the pipeline, not intelligence.

## Model specification

The default tiny configuration is deliberately small:

| Parameter | Value |
|---|---:|
| Tokenizer | UTF-8 byte-level |
| Vocabulary | 259 IDs (256 bytes + 3 special tokens) |
| Architecture | Decoder-only Transformer |
| Layers | 4 |
| Attention heads | 4 |
| Hidden dimension | 128 |
| Context length | 256 |
| MLP | 4 × hidden dimension |

All model weights are initialized by PyTorch. No external pretrained checkpoint is downloaded. The byte tokenizer is a simple bootstrap choice: it covers Unicode text, but produces longer sequences than a learned subword tokenizer. Replacing it with an audited BPE tokenizer is a future milestone and requires a tokenizer version migration plan.

## Cloud integration

Copy `.env.example` to `.env` and configure. `python-dotenv` loads this file automatically when the CLI runs:

```dotenv
AXIOM_CLOUD_ENABLED=true
AXIOM_CLOUD_URL=https://YOUR-CLOUD-PROJECT.vercel.app
AXIOM_CLOUD_API_KEY=your-shared-secret
AXIOM_CLOUD_STRICT=false
```

The connector only emits metadata events such as `training.run.started`, `training.run.completed`, and `system.connector.test`. It does not upload prompts, corpus text, user messages, model checkpoints, or gradients. If the cloud is unavailable, training continues unless `AXIOM_CLOUD_STRICT=true`.

## Tests

```bash
pytest
```

## Checkpoint format

- `model.pt`: PyTorch state dictionary only.
- `config.json`: JSON model configuration and tokenizer metadata.

Treat checkpoints as trusted local artifacts. Do not load unknown checkpoint files. Back up checkpoints independently; the cloud bridge does not send them.

## Current limitations

- This is a prototype, not a production-quality foundation model.
- Tiny models and tiny corpora will produce low-quality, repetitive text.
- No distributed training, mixed precision, gradient accumulation, optimizer-state resume, tokenizer BPE, tool-use fine-tuning, or safety training is included yet.
- No claim of parity with, or superiority to, ChatGPT, Gemini, Claude, or other advanced models is made.

## Roadmap

1. `v0.1.0`: native model, byte tokenizer, local training and inference, cloud metadata bridge.
2. `v0.2.x`: tokenizer training, data lineage, resumable checkpoints, validation/perplexity reporting.
3. `v0.3.x`: scalable data loaders, mixed precision, gradient accumulation, GPU profiling.
4. `v0.4.x`: instruction dataset governance, supervised fine-tuning and evaluation.
5. `v0.5.x`: independent serving runtime and versioned model registry.

See `docs/ARCHITECTURE.md`, `docs/TRAINING.md`, and `docs/CLOUD_BRIDGE.md`.
