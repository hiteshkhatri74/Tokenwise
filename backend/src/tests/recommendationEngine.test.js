const { test } = require("node:test");
const assert = require("node:assert/strict");

const { getRecommendedModels } = require("../services/recommendationEngine");


const sampleWorkload = {
    taskType: "chat",
    qualityRequirement: "must stay frontier",
    monthlyRequests: 10000,
    avgInputTokens: 1000,
    avgOutputTokens: 500,
    repeatedPrefixShare: 0,
    batchEligibleShare: 0
}

// Test 1: Recommendations should be generated
test("generates model recommendations", () => {
    const result = getRecommendedModels(sampleWorkload);

    assert.ok(result.recommendations.length > 0);
    assert.equal(
        result.message,
        "Recommendations generated successfully"
    );
});

// Test 2: Only frontier models for frontier requirement.
test("returns only frontier models when frontier quality is required", () => {
    const result = getRecommendedModels(sampleWorkload);

    for(const model of result.recommendations){
        assert.equal(model.qualityTier, "frontier");
    }
});

// Test 3: Recommendations should be sorted by cost.
test("sorts recommendations from cheapest to most expensive", () => {
    const result = getRecommendedModels(sampleWorkload);

    const costs = result.recommendations.map((model) => model.monthlyCost);

    assert.deepEqual(costs,[...costs].sort((a,b) => a - b));
});

// Test 4: Maximum three recommendations
test("returns at most three recommendations", () => {
    const result = getRecommendedModels(sampleWorkload);

    assert.ok(result.recommendations.length <= 3);
});

// Test 5: Budget models are allowed for cheapest requirement.
test("allows budget models for cheapest that works requirement", () => {
    const result = getRecommendedModels({
        ...sampleWorkload,
        qualityRequirement: "cheapest that works"
    });

    assert.ok(result.recommendations.length > 0);
});

// Test 6: Empty result for unsupported task.
test("returns empty recommendations for unsupported task", () => {
    const result = getRecommendedModels({
        ...sampleWorkload,
        taskType: "unsupported-task",
    });

    assert.equal(result.recommendations.length, 0);
    assert.equal(result.message, "No suitable models found for this workload");
});

// Test 7: Recommendations handle batch eligible percentage
test("calculates recommendations with batch eligible percentage", () => {
    const result = getRecommendedModels({
        ...sampleWorkload,
        batchEligibleShare: 30
    });

    assert.ok(result.recommendations.length > 0);

    for(const model of result.recommendations){
        assert.ok(model.monthlyCost >= 0);
    }
});