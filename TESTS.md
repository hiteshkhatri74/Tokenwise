# Tests – TokenWise

## Test Framework

Backend automated tests are executed using the project's npm test script.

```bash
cd backend
npm test
```

## Test Coverage

The backend test suite previously completed with 27 passing tests and no failures.

The tests cover the following areas:

| Area | What is tested |
|---|---|
| Cost calculation | Monthly input and output token cost calculation |
| Prompt caching | Cost reduction from repeated input prefixes |
| Batch processing | Batch discount calculations |
| Committed capacity | Flat 20% commitment discount assumption |
| Model recommendations | Suitable model selection based on workload requirements |
| Optimization | Current cost versus optimized cost |
| Savings calculation | Monthly and annual savings |
| Routing | Cost calculation for the configured routing split |
| Savings breakdown | Presence and numeric values of optimization breakdown fields |
| Workload validation | Validation of workload data |
| LLM output validation | Structured response validation against the Zod schema |

## Important Cost Engine Scenarios

1. Calculate input token cost using the selected model's input price.
2. Calculate output token cost using the selected model's output price.
3. Apply cached input pricing to the repeated-prefix share.
4. Apply batch discounts to eligible traffic.
5. Apply the committed-capacity discount assumption.
6. Compare suitable model recommendations.
7. Calculate monthly and annual savings.
8. Verify that optimization breakdown fields are returned.

## LLM Validation

The workload parser uses Zod to validate structured JSON returned by Gemini.

Validation covers:
- Required workload array.
- Positive monthly request count.
- Non-negative input and output tokens.
- Supported task types.
- Supported quality requirements.
- Percentage values between 0 and 100.
- At least one workload in the response.

## Manual Verification

The following application flows were manually tested during development:

- Plain-English workload parsing.
- Reviewing and editing extracted workload details.
- Manual model selection.
- Cost calculation and results generation.
- Top-three model comparison.
- Lead submission.
- Duplicate lead rejection.
- Public report access through a share token.

## Known Testing Limitations

- The exact test file inventory should be checked against the final repository.
- Pricing correctness requires independent comparison with official provider pricing pages.
- The production deployment must be tested separately from localhost.
- The daily monetary LLM spending cap requires separate verification.

**Final verification:** Run `npm test` from the backend directory immediately before submission.