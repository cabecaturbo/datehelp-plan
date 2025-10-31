# ADR 0004: Optional RAG for Dating Guidance (Post-MVP)
Date: 2025-10-31
Status: Proposed

## Context
- We want dating-domain specificity and truthful positioning without custom fine-tuning initially.
- A curated corpus of tips/patterns (licensed or owned) can ground responses.

## Decision
- Introduce Retrieval-Augmented Generation (RAG) after MVP:
  - Curate a corpus of short tips/patterns with metadata (topic, intent, tone).
  - Store embeddings in a vector store (pgvector or managed).
  - At analyze time, retrieve top-k relevant snippets and pass as context; encourage the model to cite tip ids in rationale.
- This is optional; MVP ships with prompt engineering only.

## Consequences
### Positive
- Improves domain relevance and consistency; enables later offline evaluation.
### Negative / Trade-offs
- Adds infra (embedding pipeline, store) and curation time; costs for embedding/retrieval.

## Links
- `packages/ai-service` stub for retrieval helper
- Goals/constraints: `docs/plan.yml`, `docs/PLAN.md`


