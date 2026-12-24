# Model Tiers

This document explains how models are grouped for TokenWise recommendations.

## 1. Flagship

Flagship models are intended for demanding workloads where high
reasoning capability and output quality are important.

Examples:
- OpenAI GPT-6.3 Astra
- Anthropic Claude Opus 5.6

## 2. Mid-tier

Mid-tier models are intended to balance quality, latency, and cost.

Examples:
- OpenAI GPT-6.2 Sol
- Anthropic Claude Sonnet 5.6

## 3. Small / Budget

Small models are intended for simpler workloads where lower cost
is more important than maximum capability.

Examples:
- OpenAI GPT-6 Luna

## Important Notes

- Tier placement is a working classification, not a universal benchmark ranking.
- Model suitability must be evaluated separately for each task.
- A cheaper model should not be recommended for a task unless it meets
  the workload's quality requirement.
- Pricing is stored in USD per 1 million tokens.
- Pricing must be checked against official provider documentation.