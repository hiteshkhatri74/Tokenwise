# Pricing Sources – TokenWise

## Purpose

TokenWise uses per-token pricing data to estimate monthly LLM API costs.

Pricing must be verified against official provider documentation. Prices can change, so every catalog entry should include its source URL and the date on which it was checked.

## Official Provider Pricing References

### OpenAI
- Official pricing: https://openai.com/api/pricing/
- Verify input, output, and cached input token prices for every supported model.

### Anthropic
- Official pricing: https://www.anthropic.com/pricing
- Verify input, output, prompt caching write, and prompt caching read prices.

### Google Gemini
- Official pricing: https://ai.google.dev/gemini-api/docs/pricing
- Verify input, output, and cached content pricing.

### Mistral
- Official pricing: https://mistral.ai/pricing
- Verify model-specific input and output pricing.

### DeepSeek
- Official pricing: https://api-docs.deepseek.com/quick_start/pricing
- Verify input, output, and cache-hit pricing where applicable.

### Groq
- Official pricing: https://groq.com/pricing
- Verify the hosted model's input and output pricing.

## Pricing Data Requirements

For every model in `modelCatalog.js`, record:

| Field | Description |
|---|---|
| Provider | Model provider |
| Model | Exact official model identifier |
| Input price | USD per million input tokens |
| Output price | USD per million output tokens |
| Cached input price | USD per million cached input tokens, if supported |
| Batch discount | Official discount or documented assumption |
| Source URL | Official provider pricing page |
| Checked date | Actual date the price was verified |

## Assumptions

- Prices are represented in USD.
- Token-based costs are calculated per one million tokens.
- The committed-capacity scenario uses the assignment's assumed flat 20% discount.
- Unsupported pricing features must not be presented as official discounts.
- Missing cache pricing must not be replaced with an invented provider rate.

## Verification Status

The official provider pricing pages above are references for verification. The current model catalog still requires a model-by-model audit before its values can be described as verified published prices.

Do not treat illustrative or placeholder catalog prices as confirmed provider pricing.