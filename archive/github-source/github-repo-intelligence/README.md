# GitHub Repository Intelligence

A standalone Node.js repository-analysis engine designed to compare repositories across:

- Technical Complexity
- Innovation
- Ambition
- Feasibility
- Novelty
- Engineering Quality
- Insanity
- Impact Potential

It also produces special rankings such as:

- Most technically advanced
- Most innovative
- Most ambitious
- Most insane
- Least realistic
- Most promising
- Most potentially disruptive

## Requirements

Node.js 20+.

## Setup

```bash
cp .env.example .env
```

Set `GITHUB_TOKEN` if you want authenticated access.

Run:

```bash
npm start
```

Analyze a single repository:

```bash
GITHUB_OWNER=owner GITHUB_REPO=repo npm start
```

Deep scanning is intentionally disabled by default:

```bash
DEEP_SCAN=true npm start
```

## Important

This is an analysis engine, not a claim of objective truth. The "Insanity" metric means **ambition/complexity relative to practical feasibility**, not mental health or a judgment about the developer.

The engine works without an LLM. An AI layer can be added later for semantic README/code understanding.
