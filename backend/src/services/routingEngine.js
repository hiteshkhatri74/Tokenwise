const { getRecommendedModels } = require("./recommendationEngine");
const { calculateMonthlyCost } = require("./costCalculator");

// Calculate monthly cost by distributing workload requests across two models.
const calculateRoutingCost = (workload, routingSplit = 70) => {

    // Validate the routing percentage is between 0 and 100
    if(routingSplit < 0 || routingSplit > 100){
        throw new Error("Routing split must be between 0 and 100");
    }

    const result = getRecommendedModels(workload);

    // Routing requires at least two suitable models otherwise it returns
    if(result.recommendations.length < 2){
        return {
            routingApplied : false,
            message : "Not enough suitable models for routing",
            monthlyCost : null,
        };
    }

    // Select the two cheapest suitable models from the recommendations.
    const primaryModel = result.recommendations[0];
    const secondaryModel = result.recommendations[1];

    // Convert the model's routing percentage into a decimal share
    const primaryShare = routingSplit / 100;
    const secondaryShare = 1 - primaryShare;

    // Calculate the monthly cost of processing the entire workload
    const primaryCost = calculateMonthlyCost({
        ...workload,
        provider: primaryModel.provider,
        model: primaryModel.model,
    });

    const secondaryCost = calculateMonthlyCost({
        ...workload,
        provider: secondaryModel.provider,
        model: secondaryModel.model
    });

     // Apply routing percentages to each model's estimated cost.
    const primaryMonthlyCost = primaryCost.totalCost * primaryShare;
    const secondaryMonthlyCost = secondaryCost.totalCost * secondaryShare;

    // Calculate the combined monthly cost based on each model's assigned share
    const monthlyCost = primaryMonthlyCost + secondaryMonthlyCost;

    return {
        routingApplied: true,
        primaryModel: primaryModel.model,
        secondaryModel: secondaryModel.model,
        primaryProvider: primaryModel.provider,
        secondaryProvider: secondaryModel.provider,
        primaryShare: routingSplit,
        secondaryShare: 100-routingSplit,
        primaryMonthlyCost: Number(primaryMonthlyCost.toFixed(4)),
        secondaryMonthlyCost: Number(secondaryMonthlyCost.toFixed(4)),
        monthlyCost: Number(monthlyCost.toFixed(4))
    };
}

module.exports = { calculateRoutingCost };