# AI Prompts – TokenWise

## Purpose

TokenWise uses Google Gemini to convert plain-English workload descriptions into structured workload data.

The AI feature reduces the effort required to fill in token counts and workload details.

AI is used only for workload extraction. Cost calculations and savings are performed by deterministic backend services.

## Workload Extraction Prompt

The workload parser asks the model to return a JSON object with a `workloads` array.

Each workload contains:

- `provider`
- `model`
- `monthlyRequests`
- `avgInputTokens`
- `avgOutputTokens`
- `taskType`
- `qualityRequirement`
- `repeatedPrefixShare`
- `batchEligibleShare`
- `inferredFields`

## Prompt Rules

The extraction prompt instructs Gemini to:

1. Extract multiple workloads when the description contains multiple workloads.
2. Never invent provider or model names. Return `null` when they are not specified.
3. Estimate missing numeric values only when necessary and mark estimated fields.
4. Use only supported task types.
5. Use only supported quality requirements.
6. Use zero as the default for unspecified repeated-prefix and batch-eligible percentages.
7. Mark estimated or defaulted fields in `inferredFields`.
8. Return JSON only.
9. Represent percentages between 0 and 100, not as fractions.

## Output Schema

The output is validated with Zod before it is returned to the frontend.

```json
{
  "workloads": [
    {
      "provider": "OpenAI",
      "model": null,
      "monthlyRequests": 10000,
      "avgInputTokens": 1000,
      "avgOutputTokens": 500,
      "taskType": "chat",
      "qualityRequirement": "good enough is fine",
      "repeatedPrefixShare": 30,
      "batchEligibleShare": 40,
      "inferredFields": ["provider", "model"]
    }
  ]
}
```

The values above are an illustrative example, not a guaranteed Gemini response.

## Validation

The Zod schema checks:
- Workload array is not empty.
- Monthly requests are positive.
- Token counts are non-negative.
- Task type belongs to the allowed list.
- Quality requirement belongs to the allowed list.
- Percentages are between 0 and 100.
- Inferred fields are returned as an array of strings.

## Failure Handling

If the AI call fails or returns invalid data, the backend returns an error response and the user can use the manual workload form.

The application must not calculate costs from unvalidated AI output.

## Prompt Evolution and Lessons

During testing, percentage values were initially returned as fractions, such as `0.2`, instead of percentages, such as `20`.

The prompt was clarified to explicitly require percentage values between 0 and 100.

The parser was also tested with incomplete workload descriptions. Missing provider or model information should remain null rather than being invented.

## Why AI Is Not Used for Cost Calculation

Cost calculation depends on numerical pricing and token usage. Using an LLM for this would introduce unnecessary variability.

TokenWise therefore keeps cost calculation, model filtering, and savings arithmetic in deterministic backend code.

## Cost and Safety

The parser limits description length and applies endpoint rate limiting.

A hard daily spending cap must also be implemented and verified independently. Rate limiting alone does not guarantee a fixed monetary budget.