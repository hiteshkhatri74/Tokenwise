const { test } = require("node:test");
const assert = require("node:assert/strict");

const { optimizeWorkload } = require("../services/optimizationEngine");

const sampleWorkload = {
    provider: "OpenAI",
    model: "gpt-6.3-astra",
    taskType: "chat",
    qualityRequirement: "cheapest that works",
    monthlyRequests: 10000,
    avgInputTokens: 1000,
    avgOutputTokens: 500,
    repeatedPrefixShare: 0,
    batchEligibleShare: 0
};

test("calculates current and optimized costs", () => {
    const result = optimizeWorkload(sampleWorkload);

    assert.ok(result.currentCost >= 0);
    assert.ok(result.optimizedCost >= 0);
});

test("calculates monthly and annual savings", () => {
    const result = optimizeWorkload(sampleWorkload);

    assert.ok(result.monthlySavings >= 0);
    assert.equal(
        result.annualSavings,
        Number((result.monthlySavings * 12).toFixed(2))
    );
});

test("returns an optimization message", () => {
    const result = optimizeWorkload(sampleWorkload);

    assert.ok(result.message);
});

test("handles batch eligible percentage in optimization", () => {
    const result = optimizeWorkload({
        ...sampleWorkload,
        batchEligibleShare: 30
    });

    assert.ok(result.currentCost >= 0);
    assert.ok(result.optimizedCost >= 0);
    assert.ok(result.monthlySavings >= 0);
});