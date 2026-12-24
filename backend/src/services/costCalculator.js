const modelCatalog = require("./modelCatalog");

const calculateMonthlyCost = ({ provider, model, monthlyRequests, avgInputTokens, avgOutputTokens, repeatedPrefixShare = 0, batchEligible = false }) => {

    const selectedModel = modelCatalog.find((item) => item.provider === provider && item.model === model);
    if(!selectedModel){
        throw new Error("Model pricing not found");
    }

    // Calculate total monthly tokens
    const totalInputTokens = monthlyRequests * avgInputTokens;
    const totalOutputTokens = monthlyRequests * avgOutputTokens;

    // Repeated input tokens
    const cachedInputTokens = totalInputTokens * (repeatedPrefixShare / 100);
    const normalInputTokens = totalInputTokens - cachedInputTokens

    // Normal input cost
    const inputCost = (normalInputTokens * selectedModel.inputPrice)/ 1_000_000;

    // Cached input cost 
    const cachedInputCost = selectedModel.cachedInputPrice != null ? (cachedInputTokens * selectedModel.cachedInputPrice) / 1_000_000
                                                                    : (cachedInputTokens * selectedModel.inputPrice) / 1_000_000;
    // output costs
    const outputCost = (totalOutputTokens * selectedModel.outputPrice) / 1_000_000;

    // Calculate total monthly cost
    let totalCost = inputCost +cachedInputCost + outputCost;

    // Batch pricing: apply only when the catalog contains a verified batch discount.
    if(batchEligible && selectedModel.batchDiscount != null){
        totalCost *= 1 - selectedModel.batchDiscount;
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
        totalCost: Number(totalCost.toFixed(4))
    };
};

module.exports = { calculateMonthlyCost };