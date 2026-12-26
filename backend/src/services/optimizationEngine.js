const { calculateMonthlyCost } = require("./costCalculator");
const { getRecommendedModels } = require("./recommendationEngine");
const { calculateRoutingCost } = require("./routingEngine");

// Optimizes a workload by comparing its current cost with alternative optimization strategies.
const optimizeWorkload = (workload) => {
    // 1. Calculate the current monthly cost using the model selected by the user.
    // Disable batch pricing and committed capacity to establish the baseline cost.
    const current = calculateMonthlyCost({
        ...workload,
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
            message : "No suitable alternative model found"
        };
    }

    // Select the first model from the recommendations list. The recommendation engine determines the order of recommended models.
    const cheapestModel = recommendations.recommendations[0];

    // 3. Calculate the monthly cost using the recommended alternative model.
    // Apply batch pricing only to the percentage of requests eligible for batch perocessing.
    const optimized = calculateMonthlyCost({
        ...workload,
        provider: cheapestModel.provider,
        model: cheapestModel.model,
        batchEligibleShare: workload.batchEligibleShare ?? 0,
        committedCapacityEligible: false,
    });

    // 4. Calculate routing cost when possible, value 70 represents the routing configuration passed to the routing engine.
    const routing = calculateRoutingCost(workload, 70);

    
    const optimizedCost = Math.min(optimized.totalCost, routing.routingApplied ? routing.monthlyCost : Infinity);

    // 5. Calculate savings
    const monthlySavings = Math.max(0, Number((current.totalCost - optimizedCost).toFixed(2)));

    return {
        currentCost : current.totalCost,
        optimizedCost: Number(optimizedCost.toFixed(2)),
        monthlySavings,
        annualSavings: Number((monthlySavings * 12).toFixed(2)),
        recommendedModel: cheapestModel.model,
        routing,
        message: "Optimization completed successfully"
    };
};

module.exports = { optimizeWorkload };