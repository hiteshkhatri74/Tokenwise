const { test, before, after } = require("node:test");
const assert = require("node:assert/strict");

const modelCatalog = require("../services/modelCatalog");
const { calculateMonthlyCost } = require("../services/costCalculator");

// Find the model used for testing
const testModel = modelCatalog.find(
  (item) =>
    item.provider === "OpenAI" &&
    item.model === "gpt-6.3-astra"
);

if (!testModel) {
  throw new Error("Test model not found in modelCatalog");
}

// Save original pricing values
const originalPricing = {
  cachedInputPrice: testModel.cachedInputPrice,
  batchDiscount: testModel.batchDiscount,
};

// Set controlled test prices
before(() => {
  testModel.cachedInputPrice = 0.4;
  testModel.batchDiscount = 0.5;
});

// Restore original values after tests
after(() => {
  testModel.cachedInputPrice =
    originalPricing.cachedInputPrice;

  testModel.batchDiscount =
    originalPricing.batchDiscount;
});

const sampleWorkload = {
  provider: "OpenAI",
  model: "gpt-6.3-astra",
  monthlyRequests: 10000,
  avgInputTokens: 1000,
  avgOutputTokens: 500,
};

// Test 1: Normal cost calculation
test("calculates normal monthly cost correctly", () => {
  const result = calculateMonthlyCost({
    ...sampleWorkload,
  });

  assert.equal(result.inputCost, 80);
  assert.equal(result.outputCost, 200);
  assert.equal(result.totalCost, 280);
});

// Test 2: Cached input calculation
test("calculates cached input cost correctly", () => {
  const result = calculateMonthlyCost({
    ...sampleWorkload,
    repeatedPrefixShare: 20,
  });

  assert.equal(result.inputCost, 64);
  assert.equal(result.cachedInputCost, 0.8);
  assert.equal(result.outputCost, 200);
  assert.equal(result.totalCost, 264.8);
});

// Test 3: Batch discount
test("applies batch discount correctly", () => {
  const result = calculateMonthlyCost({
    ...sampleWorkload,
    repeatedPrefixShare: 20,
    batchEligibleShare: 30,
  });

  assert.equal(result.appliedDiscount, "batch");
  assert.equal(result.totalCost, 225.08);
});

// Test 4: Zero tokens
test("returns zero cost when token usage is zero", () => {
  const result = calculateMonthlyCost({
    ...sampleWorkload,
    monthlyRequests: 0,
  });

  assert.equal(result.totalCost, 0);
});

// Test 5: Invalid model
test("throws error for an unknown model", () => {
  assert.throws(
    () =>
      calculateMonthlyCost({
        ...sampleWorkload,
        model: "unknown-model",
      }),
    {
      message: "Model pricing not found",
    }
  );
});

// Test 6: No double counting of input tokens
test("does not double count cached and normal input tokens", () => {
  const result = calculateMonthlyCost({
    ...sampleWorkload,
    repeatedPrefixShare: 20,
  });

  assert.equal(
    result.normalInputTokens + result.cachedInputTokens,
    result.totalInputTokens
  );

  assert.equal(
    result.inputCost +
      result.cachedInputCost +
      result.outputCost,
    result.totalCost
  );
});

test("applies 20 percent committed capacity discount", () => {
  const result = calculateMonthlyCost({
    provider: "OpenAI",
    model: "gpt-6.3-astra",
    monthlyRequests: 10000,
    avgInputTokens: 1000,
    avgOutputTokens: 500,
    committedCapacityEligible: true,
  });

  const expectedCost = (result.inputCost + result.cachedInputCost + result.outputCost) * 0.8;

  assert.equal(result.appliedDiscount, "committed_capacity");
  assert.equal(result.totalCost, Number(expectedCost.toFixed(4)));
});

// Test: No batch discount when eligibility is zero
test("does not apply batch discount when eligibility is zero", () => {
  const result = calculateMonthlyCost({
    ...sampleWorkload,
    batchEligibleShare: 0,
  });

  assert.equal(result.totalCost, 280);
  assert.equal(result.appliedDiscount, "none");
});