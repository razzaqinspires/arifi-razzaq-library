#!/usr/bin/env python3
# training_webhook.py (from assistant message)
import os
import uuid
import json
import time
import subprocess
from pathlib import Path
from flask import Flask, request, jsonify, abort
import threading

app = Flask(__name__)
WORK_DIR = Path(os.getenv("TRAINING_WORK_DIR", "./training_jobs")).absolute()
WORK_DIR.mkdir(parents=True, exist_ok=True)
TRAINING_SCRIPT = os.getenv("TRAINING_SCRIPT", "train_lora.py")
TRAINING_WEBHOOK_TOKEN = os.getenv("TRAINING_WEBHOOK_TOKEN", "changeme")
MAX_UPLOAD_SIZE = int(os.getenv("MAX_UPLOAD_SIZE", 5 * 1024 * 1024 * 1024))

jobs = {}

def run_job_async(jobid, dataset_path, output_dir, extra_args=None):
    extra_args = extra_args or []
    log_path = Path(output_dir) / "train.log"
    cmd = ["python", TRAINING_SCRIPT, "--dataset", str(dataset_path), "--output_dir", str(output_dir), "--base_model", os.getenv("BASE_MODEL", "facebook/llama-2-7b-chat-hf"), "--use_qlora", "true"]
    cmd += extra_args
    jobs[jobid]["status"] = "running"
    jobs[jobid]["started_at"] = time.time()
    jobs[jobid]["log_path"] = str(log_path)
    with open(log_path, "wb") as logf:
        proc = subprocess.Popen(cmd, stdout=logf, stderr=logf)
        jobs[jobid]["pid"] = proc.pid
        try:
            exitcode = proc.wait()
            jobs[jobid]["exitcode"] = exitcode
            jobs[jobid]["finished_at"] = time.time()
            jobs[jobid]["status"] = "completed" if exitcode == 0 else "failed"
        except Exception as e:
            jobs[jobid]["status"] = "failed"
            jobs[jobid]["err"] = str(e)

@app.route("/start", methods=["POST"])
def start_training():
    token = request.headers.get("x-admin-token")
    if token != TRAINING_WEBHOOK_TOKEN:
        return abort(403)
    if "file" in request.files:
        f = request.files["file"]
        content = f.read()
    else:
        content = request.get_data()
    if not content:
        return jsonify({"error": "no_content"}), 400
    if len(content) > MAX_UPLOAD_SIZE:
        return jsonify({"error": "file_too_large"}), 413

    jobid = str(uuid.uuid4())
    jobdir = WORK_DIR / jobid
    jobdir.mkdir(parents=True, exist_ok=True)
    dataset_path = jobdir / "dataset.jsonl.gz"
    with open(dataset_path, "wb") as fh:
        fh.write(content)

    output_dir = Path(os.getenv("TRAINING_OUTPUT_DIR", "./models")) / f"{os.getenv('TARGET_MODEL','lyra-orion-e1')}-{jobid}"
    output_dir.mkdir(parents=True, exist_ok=True)

    jobs[jobid] = {"status": "queued", "created_at": time.time(), "dataset": str(dataset_path), "output": str(output_dir)}

    t = threading.Thread(target=run_job_async, args=(jobid, dataset_path, output_dir, []), daemon=True)
    t.start()

    return jsonify({"jobId": jobid, "status": "queued", "dataset": str(dataset_path), "output": str(output_dir)}), 202

@app.route("/status/<jobid>", methods=["GET"])
def status(jobid):
    token = request.headers.get("x-admin-token")
    if token != TRAINING_WEBHOOK_TOKEN:
        return abort(403)
    job = jobs.get(jobid)
    if not job:
        return jsonify({"error": "not_found"}), 404
    log_text = ""
    if "log_path" in job and job["log_path"] and Path(job["log_path"]).exists():
        try:
            with open(job["log_path"], "rb") as fh:
                fh.seek(0, os.SEEK_END)
                size = fh.tell()
                tail = min(size, 200_000)
                fh.seek(size - tail)
                log_text = fh.read().decode("utf-8", errors="replace")
        except Exception as e:
            log_text = f"(failed to read log: {e})"
    return jsonify({"job": job, "log_tail": log_text})

@app.route("/health", methods=["GET"])
def health():
    return jsonify({"status": "ok", "jobs": len(jobs)})

if __name__ == "__main__":
    bind = os.getenv("BIND", "0.0.0.0:8000")
    host, port = bind.split(":")
    from waitress import serve
    print("starting training webhook on", bind)
    serve(app, host=host, port=int(port))
