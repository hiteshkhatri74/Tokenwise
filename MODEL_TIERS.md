# Model Quality Tiers – TokenWise

## Purpose

TokenWise filters candidate models according to the user's task type and quality requirement.

A model's price alone does not establish that it is suitable for a workload. Model recommendations require quality evidence and must account for task-specific trade-offs.

## Quality Tier Definitions

| Tier | Meaning |
|---|---|
| Frontier | Intended for workloads requiring strong reasoning, complex instruction following, or high output quality |
| Balanced | Intended for general-purpose workloads where cost and quality both matter |
| Small | Intended for simpler workloads where low cost and latency are important |

## Supported Task Types

TokenWise uses the following task types:

- `chat`
- `classification/extraction`
- `summarization`
- `code generation`
- `RAG/Q&A`
- `agentic/multi-step`

## Quality Requirements

The workload form supports these exact requirements:

- `must stay frontier`
- `good enough is fine`
- `cheapest that works`

## Recommendation Approach

1. Read the workload's task type and quality requirement.
2. Filter the model catalog for compatible task types.
3. Filter models according to the configured quality tier.
4. Calculate estimated monthly cost for the eligible models.
5. Sort suitable recommendations by estimated cost.
6. Return the top three model options.

## Evidence and Limitations

Model quality is task-dependent. A model that performs well in summarization may not perform equally well in code generation or multi-step reasoning.

Recommended evidence sources for tier placement include:

- Provider model documentation.
- Public benchmark results.
- Artificial Analysis: https://artificialanalysis.ai/
- LMSYS Chatbot Arena: https://lmarena.ai/
- SWE-bench: https://www.swebench.com/

A source must be selected for each model and task-type placement before claiming that a quality tier is benchmark-verified.

## Important Limitations

- Quality tiers are estimates, not guarantees of equivalent output quality.
- The current recommendation engine uses catalog metadata and configured rules.
- No independent benchmark evaluation has been performed by TokenWise.
- Recommendations should be validated with representative prompts before production use.