const { test } = require("node:test");
const assert = require("node:assert/strict");

const { calculateRoutingCost } = require("../services/routingEngine");

const sampleWorkload = {
    taskType : "chat",
    qualityRequirement: "cheapest that works",
    monthlyRequests: 10000,
    avgInputTokens: 1000,
    avgOutputTokens: 500,
    repeatedPrefixShare: 0,
    batchEligibleShare: 0,
}

test("calculates routing cost successfully", () => {
    const result = calculateRoutingCost(sampleWorkload, 70);

    assert.equal(result.routingApplied, true);
    assert.ok(result.monthlyCost >= 0);
});

test("uses the requested routing precentage", () => {
    const result = calculateRoutingCost(sampleWorkload, 70);

    assert.equal(result.primaryShare, 70);
    assert.equal(result.secondaryShare, 30);
});

test("rejects invalid routing percentages", () => {
    assert.throws(
        () => calculateRoutingCost(sampleWorkload, 120),
        /Routing split must be between 0 and 100/
    );
});