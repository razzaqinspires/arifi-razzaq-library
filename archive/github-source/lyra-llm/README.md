# Lyra-LLM Package (Orion-e1)
This package includes:
- lyra-core.mjs : Node.js core server (advanced)
- lyra-upgrader.mjs : Auto-upgrader orchestrator
- train_lora.py : QLoRA/LoRA training script (Python)
- training_webhook.py : Flask webhook that runs training jobs
- package.json : Node dependencies
- README.md, .env.example

**Important**
- Review privacy, consent, and legal compliance before collecting user data.
- Training requires GPU infra. The upgrader triggers jobs but does not provide GPU itself.

See conversation logs for architecture details.
