const { calculateMonthlyCost } = require("../src/services/costCalculator");

const result = calculateMonthlyCost({
    provider: "OpenAI",
    model: "gpt-6.3-astra",
    monthlyRequests: 10000,
    avgInputTokens: 1000,
    avgOutputTokens: 500,
    repeatedPrefixShare: 20,
    batchEligibleShare: 20,
});

console.log(result);