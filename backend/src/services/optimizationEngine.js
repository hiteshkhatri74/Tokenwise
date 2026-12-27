const { calculateMonthlyCost } = require("./costCalculator");
const { getRecommendedModels } = require("./recommendationEngine");
const { calculateRoutingCost } = require("./routingEngine");

// Optimizes a workload by comparing its current cost with alternative optimization strategies.
const optimizeWorkload = (workload) => {
    // 1. Calculate the current monthly cost using the model selected by the user.
    // Disable batch pricing and committed capacity to establish the baseline cost.
    const current = calculateMonthlyCost({
        ...workload,
        repeatedPrefixShare: 0,
        batchEligibleShare:0,
        committedCapacityEligible: false,
    });

    // 2. Find the alternative models that meet the workload's quality requirements.
    const recommendations = getRecommendedModels(workload);

    // if no suitable alternative model is available return the current cost without applying model optimization.
    if(recommendations.recommendations.length === 0){
        return {
            currentCost: current.totalCost,
            optimizedCost: current.totalCost,
            monthlySavings: 0,
            annualSavings: 0,
            recommendedModel: null,
            modelComparisons: [],
            message : "No suitable alternative model found"
        };
    }

    // Select the first model from the recommendations list. The recommendation engine determines the order of recommended models.
    const cheapestModel = recommendations.recommendations[0];

    // Calculate cost after switching to the cheapest model only.
    const modelOnly = calculateMonthlyCost({
      ...workload,
      provider: cheapestModel.provider,
      model: cheapestModel.model,
      repeatedPrefixShare: 0,
      batchEligibleShare: 0,
      committedCapacityEligible: false,
    });

    // Calculate cost after applying prompt caching.
    const cached = calculateMonthlyCost({
      ...workload,
      provider: cheapestModel.provider,
      model: cheapestModel.model,
      batchEligibleShare: 0,
      committedCapacityEligible: false,
    });

    // 3. Calculate the monthly cost using the recommended alternative model.
    // Apply batch pricing only to the percentage of requests eligible for batch perocessing.
    // Calculate cost using batch pricing.
    const optimizedWithBatch = calculateMonthlyCost({
      ...workload,
      provider: cheapestModel.provider,
      model: cheapestModel.model,
      batchEligibleShare: workload.batchEligibleShare ?? 0,
      committedCapacityEligible: false,
    });

    // Calculate cost using committed capacity discount.
    const optimizedWithCommitment = calculateMonthlyCost({
       ...workload,
       provider: cheapestModel.provider,
       model: cheapestModel.model,
       batchEligibleShare: 0,
       committedCapacityEligible: true,
    });

    // Select the cheaper optimization strategy.
    const optimized =
       optimizedWithBatch.totalCost <= optimizedWithCommitment.totalCost
        ? optimizedWithBatch
        : optimizedWithCommitment;

    // 4. Calculate routing cost when possible, value 70 represents the routing configuration passed to the routing engine.
    const routing = calculateRoutingCost(workload, 70);

    
    const useRouting = false;
    const optimizedCost = useRouting  ? routing.monthlyCost : optimized.totalCost;
    const optimizationStrategy = useRouting ? "routing" : optimized.appliedDiscount === "batch" ? "batch" : "committed_capacity";

    const savingsBreakdown = {
    modelSwitching: Number(
        (current.totalCost - modelOnly.totalCost).toFixed(2)
    ),

    promptCaching: Number(
        (modelOnly.totalCost - cached.totalCost).toFixed(2)
    ),

    batchProcessing: optimized.appliedDiscount === "batch"
        ? Number((cached.totalCost - optimizedWithBatch.totalCost).toFixed(2))
        : 0,

    committedCapacity: optimized.appliedDiscount === "committed_capacity"
        ? Number((cached.totalCost - optimizedWithCommitment.totalCost).toFixed(2))
        : 0,
    };

    // 5. Calculate savings
    const monthlySavings = Math.max(0, Number((current.totalCost - optimizedCost).toFixed(2)));

    return {
        currentCost : current.totalCost,
        optimizedCost: Number(optimizedCost.toFixed(2)),
        monthlySavings,
        annualSavings: Number((monthlySavings * 12).toFixed(2)),
        recommendedModel: cheapestModel.model,
        modelComparisons: recommendations.recommendations,
        routing,
        optimizationStrategy,
        savingsBreakdown,
        appliedDiscount: useRouting ? "routing" : optimized.appliedDiscount,
        message: "Optimization completed successfully"
    };
};

module.exports = { optimizeWorkload };