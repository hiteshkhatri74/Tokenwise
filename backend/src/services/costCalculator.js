const modelCatalog = require("./modelCatalog");

// Calculates the estimated monthly API cost for a given workload
const calculateMonthlyCost = ({ 
    provider, 
    model, 
    monthlyRequests, 
    avgInputTokens, 
    avgOutputTokens, 
    repeatedPrefixShare = 0, 
    batchEligibleShare = 0, 
    committedCapacityEligible = false 
}) => {

    // Find the selected model and its pricing details in the model catalog.
    const selectedModel = modelCatalog.find((item) => item.provider === provider && item.model === model);

    // Throw an error if pricing information for the selected model is unavailable.
    if(!selectedModel){
        throw new Error("Model pricing not found");
    }

    // Calculate total monthly tokens
    const totalInputTokens = monthlyRequests * avgInputTokens;
    const totalOutputTokens = monthlyRequests * avgOutputTokens;

    // Calculate how many input tokens belong to repeated prefixes that may be cached.
    const cachedInputTokens = totalInputTokens * (repeatedPrefixShare / 100);

    // Calculate the remaining input tokens that are charged at the normal input rate.
    const normalInputTokens = totalInputTokens - cachedInputTokens

    // Calculate the cost of normal input tokens using the model's input price
    const inputCost = (normalInputTokens * selectedModel.inputPrice)/ 1_000_000;

    // Calculate cost of cached input tokens if cached pricing is unavailable then use normal input price
    const cachedInputCost = selectedModel.cachedInputPrice != null ? (cachedInputTokens * selectedModel.cachedInputPrice) / 1_000_000
                                                                    : (cachedInputTokens * selectedModel.inputPrice) / 1_000_000;
    // Calculate the cost of output tokens
    const outputCost = (totalOutputTokens * selectedModel.outputPrice) / 1_000_000;

    // Calculate total monthly cost
    let totalCost = inputCost +cachedInputCost + outputCost;

    // Apply one discount at a time to avoid double counting.
    let appliedDiscount = "none";

    // Batch pricing: apply only when the catalog contains a verified batch discount.
    if(batchEligibleShare > 0 && selectedModel.batchDiscount != null){
        totalCost -= totalCost * (batchEligibleShare / 100) * selectedModel.batchDiscount;
        appliedDiscount = "batch";
    }
    // If batch pricing is nor applied, check whether committed capacity is eligible.
    else if(committedCapacityEligible){
        totalCost *= 0.80;
        appliedDiscount = "committed_capacity";
    }

    return {
        provider,
        model,

        totalInputTokens,
        normalInputTokens,
        cachedInputTokens,
        totalOutputTokens,
        
        inputCost: Number(inputCost.toFixed(4)),
        cachedInputCost: Number(cachedInputCost.toFixed(4)),
        outputCost: Number(outputCost.toFixed(4)),
        totalCost: Number(totalCost.toFixed(4)),
        appliedDiscount,
    };
};

module.exports = { calculateMonthlyCost };