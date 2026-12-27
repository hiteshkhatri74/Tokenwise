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

test("selects the cheapest recommended model", () => {
    const result = optimizeWorkload(sampleWorkload);

    assert.ok(result.recommendedModel);

    assert.equal(
        result.recommendedModel,
        result.modelComparisons[0].model
    );
});

test("returns at most three model comparisons sorted by cost", () => {
    const result = optimizeWorkload(sampleWorkload);

    assert.ok(result.modelComparisons.length <= 3);

    for (let i = 1; i < result.modelComparisons.length; i++) {
        assert.ok(
            result.modelComparisons[i - 1].monthlyCost <=
            result.modelComparisons[i].monthlyCost
        );
    }
});

test("handles workload with no suitable models", () => {
    const result = optimizeWorkload({
        ...sampleWorkload,
        taskType: "unsupported-task"
    });

    assert.equal(result.optimizedCost, result.currentCost);
    assert.equal(result.monthlySavings, 0);
    assert.equal(result.annualSavings, 0);
    assert.equal(result.recommendedModel, null);
    assert.deepEqual(result.modelComparisons, []);
});

test("selects the cheaper discount strategy", () => {
    const result = optimizeWorkload({
        ...sampleWorkload,
        batchEligibleShare: 30
    });

    assert.ok(
        ["batch", "committed_capacity"].includes(
            result.optimizationStrategy 
        )
    );
});

test("returns a savings breakdown for each optimization lever", () => {
    const result = optimizeWorkload({
        ...sampleWorkload,
        repeatedPrefixShare: 30,
        batchEligibleShare: 40,
    });

    assert.ok(result.savingsBreakdown);

    assert.ok(
        typeof result.savingsBreakdown.modelSwitching === "number"
    );

    assert.ok(
        typeof result.savingsBreakdown.promptCaching === "number"
    );

    assert.ok(
        typeof result.savingsBreakdown.batchProcessing === "number"
    );

    assert.ok(
        typeof result.savingsBreakdown.committedCapacity === "number"
    );
});