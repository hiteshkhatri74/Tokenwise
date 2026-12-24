
const modelCatalog = require("./modelCatalog");
const { calculateMonthlyCost } = require("./costCalculator");

// Convert workload task names into catalog task names.
// This keeps the API and model catalog compatible.
const normalizeTaskType = (taskType) => {
  const taskMap = {
    chat: "chat",
    classification: "classification/extraction",
    extraction: "classification/extraction",
    summarization: "summarization",
    code_generation: "code generation",
    rag: "RAG/Q&A",
    agentic: "agentic/multi-step",
  };

  return taskMap[taskType] || taskType;
};

// Check whether a model supports the requested task.
const supportsTask = (model, taskType) => {
  const normalizedTask = normalizeTaskType(taskType);

  return model.taskTypes?.includes(normalizedTask) || false;
};

// Check model quality based on user's requirement.
const meetsQualityRequirement = (model, qualityRequirement) => {
  switch (qualityRequirement) {
    case "must stay frontier":
      return model.qualityTier === "frontier";

    case "good enough is fine":
      return ["balanced", "frontier"].includes(model.qualityTier);

    case "cheapest that works":
      return ["budget", "balanced", "frontier"].includes(model.qualityTier);

    default:
      return false;
  }
};

const getRecommendedModels = (workload) => {
  const {
    taskType,
    qualityRequirement,
    monthlyRequests,
    avgInputTokens,
    avgOutputTokens,
    repeatedPrefixShare = 0,
    canWait24h = false,
  } = workload;

  // Find models that support the task and quality requirement.
  const suitableModels = modelCatalog.filter((model) => {
    return (
      supportsTask(model, taskType) &&
      meetsQualityRequirement(model, qualityRequirement)
    );
  });

  // Calculate monthly cost for every suitable model.
  const recommendations = suitableModels.map((model) => {
    const cost = calculateMonthlyCost({
      provider: model.provider,
      model: model.model,
      monthlyRequests,
      avgInputTokens,
      avgOutputTokens,
      repeatedPrefixShare,
      batchEligible: canWait24h,
    });

    return {
      provider: model.provider,
      model: model.model,
      tier: model.tier,
      qualityTier: model.qualityTier,
      monthlyCost: cost.totalCost,
      pricingSource: model.pricingSource || null,
    };
  });

  // Sort from cheapest to most expensive.
  recommendations.sort((a, b) => a.monthlyCost - b.monthlyCost);

  return {
    recommendations: recommendations.slice(0, 3),
    totalSuitableModels: recommendations.length,
    message:
      recommendations.length === 0
        ? "No suitable models found for this workload"
        : "Recommendations generated successfully",
  };
};

module.exports = {
  getRecommendedModels,
};


// const { calculateMonthlyCost } = require("./costCalculator");
// const modelCatalog = require("./modelCatalog");

// const getRecommendedModels = (workload) => {
//     const {
//         taskType,
//         qualityRequirement,
//         monthlyRequests,
//         avgInputTokens,
//         avgOutputTokens,
//     } = workload;

//     // Find models suitable for this task and quality level
//     const suitableModels = modelCatalog.filter((model) => {
//         const supportsTask = model.taskTypes?.includes(taskType);

//         const meetsQuality = qualityRequirement === "must stay frontier" 
//                                 ? model.qualityTier === "frontier"
//                                 : qualityRequirement === "good enough is fine"
//                                 ? ["frontier", "balanced", "budget"].includes(model.qualityTier)
//                                 : ["frontier", "balanced", "budget"].includes(model.qualityTier);
        
//         return supportsTask && meetsQuality;
//     });

//     // Calculate cost for every suitable model
//     const recommendations = suitableModels.map((model) => {
//         const cost = calculateMonthlyCost({
//             provider: model.provider,
//             model: model.model,
//             monthlyRequests,
//             avgInputTokens,
//             avgOutputTokens
//         });

//         return {
//             provider : model.provider,
//             model : model.model,
//             qualityTier : model.qualityTier,
//             monthlyCost : cost.totalCost
//         };
//     });

//     // Cheapest model first
//     recommendations.sort((a,b) => a.monthlyCost - b.monthlyCost);

//     return {
//         recommendations: recommendations.slice(0.3),
//         message: recommendations.length === 0 ? "No suitable models found" : "Recommendations generated successfully",
//     };
// };

// module.exports = { getRecommendedModels };
