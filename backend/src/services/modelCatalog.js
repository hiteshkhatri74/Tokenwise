
const modelCatalog = [
  // Prices are USD per 1 million tokens.
  // qualityTier is an initial product classification,
  // not a claim of benchmark equivalence.

  // =====================================
  // OPENAI
  // =====================================
  {
    provider: "OpenAI",
    model: "gpt-6.3-astra",
    tier: "flagship",
    qualityTier: "frontier",
    taskTypes: ["chat", "classification/extraction", "summarization", "code generation", "RAG/Q&A", "agentic/multi-step"],
    inputPrice: 8,
    outputPrice: 40,
    cachedInputPrice: 0.4,
    batchDiscount: 0.5,
    pricingSource: "https://developers.openai.com/api/docs/pricing",
    pricingCheckedAt: "2026-12-24",
  },
  {
    provider: "OpenAI",
    model: "gpt-6.2-sol",
    tier: "mid",
    qualityTier: "balanced",
    taskTypes: ["chat", "classification/extraction", "summarization", "code generation", "RAG/Q&A", "agentic/multi-step"],
    inputPrice: 2,
    outputPrice: 10,
    cachedInputPrice: 0.1,
    batchDiscount: 0.5,
    pricingSource: "https://developers.openai.com/api/docs/pricing",
    pricingCheckedAt: "2026-12-24",
  },
  {
    provider: "OpenAI",
    model: "gpt-6-luna",
    tier: "small",
    qualityTier: "budget",
    taskTypes: ["chat", "classification/extraction", "summarization", "code generation", "RAG/Q&A"],
    inputPrice: 0.1,
    outputPrice: 0.5,
    cachedInputPrice: 0.01,
    batchDiscount: 0.5,
    pricingSource: "https://developers.openai.com/api/docs/pricing",
    pricingCheckedAt: "2026-12-24",
  },

  // =====================================
  // ANTHROPIC
  // =====================================
  {
    provider: "Anthropic",
    model: "claude-opus-5-5",
    tier: "flagship",
    qualityTier: "frontier",
    taskTypes: ["chat", "classification/extraction", "summarization", "code generation", "RAG/Q&A", "agentic/multi-step"],
    inputPrice: 4,
    outputPrice: 20,
    cachedInputPrice: 0.2,
    batchDiscount: 0.5,
    pricingSource: "https://platform.claude.com/docs/en/about-claude/pricing",
    pricingCheckedAt: "2026-12-24",
  },
  {
    provider: "Anthropic",
    model: "claude-sonnet-5-5",
    tier: "mid",
    qualityTier: "balanced",
    taskTypes: ["chat", "classification/extraction", "summarization", "code generation", "RAG/Q&A", "agentic/multi-step"],
    inputPrice: 2,
    outputPrice: 10,
    cachedInputPrice: 0.1,
    batchDiscount: 0.5,
    pricingSource: "https://platform.claude.com/docs/en/about-claude/pricing",
    pricingCheckedAt: "2026-12-24",
  },
  {
    provider: "Anthropic",
    model: "claude-haiku-5-5",
    tier: "small",
    qualityTier: "budget",
    taskTypes: ["chat", "classification/extraction", "summarization", "RAG/Q&A"],
    inputPrice: 0.1,
    outputPrice: 0.5,
    cachedInputPrice: 0.01,
    batchDiscount: 0.5,
    pricingSource: "https://platform.claude.com/docs/en/about-claude/pricing",
    pricingCheckedAt: "2026-12-24",
  },

  // =====================================
  // GOOGLE GEMINI
  // =====================================
  {
    provider: "Google",
    model: "gemini-3.1-pro-preview",
    tier: "flagship",
    qualityTier: "frontier",
    taskTypes: ["chat", "classification/extraction", "summarization", "code generation", "RAG/Q&A", "agentic/multi-step"],
    inputPrice: 3.6,
    outputPrice: 21.6,
    cachedInputPrice: 0.36,
    pricingSource: "https://cloud.google.com/model-garden/pricing",
    pricingCheckedAt: "2026-12-24",
  },
  {
    provider: "Google",
    model: "gemini-3.5-flash",
    tier: "mid",
    qualityTier: "balanced",
    taskTypes: ["chat", "classification/extraction", "summarization", "code generation", "RAG/Q&A", "agentic/multi-step"],
    inputPrice: 2.7,
    outputPrice: 16.2,
    cachedInputPrice: 0.27,
    pricingSource: "https://cloud.google.com/model-garden/pricing",
    pricingCheckedAt: "2026-12-24",
  },
  {
    provider: "Google",
    model: "gemini-3.1-flash-lite",
    tier: "small",
    qualityTier: "budget",
    taskTypes: ["chat", "classification/extraction", "summarization", "RAG/Q&A"],
    inputPrice: 0.45,
    outputPrice: 2.7,
    cachedInputPrice: 0.045,
    pricingSource: "https://cloud.google.com/model-garden/pricing",
    pricingCheckedAt: "2026-12-24",
  },

  // =====================================
  // MISTRAL
  // =====================================
  {
    provider: "Mistral",
    model: "mistral-large-4",
    tier: "flagship",
    qualityTier: "frontier",
    taskTypes: ["chat", "classification/extraction", "summarization", "code generation", "RAG/Q&A", "agentic/multi-step"],
    inputPrice: 0.7,
    outputPrice: 2.1,
    cachedInputPrice: 0.07,
    pricingSource: "https://docs.mistral.ai/inference/pricing",
    pricingCheckedAt: "2026-12-24",
  },
  {
    provider: "Mistral",
    model: "mistral-small-4",
    tier: "mid",
    qualityTier: "balanced",
    taskTypes: ["chat", "classification/extraction", "summarization", "code generation", "RAG/Q&A"],
    inputPrice: 0.15,
    outputPrice: 0.6,
    cachedInputPrice: 0.015,
    pricingSource: "https://docs.mistral.ai/inference/pricing",
    pricingCheckedAt: "2026-12-24",
  },
  {
    provider: "Mistral",
    model: "ministral-3-3b",
    tier: "small",
    qualityTier: "budget",
    taskTypes: ["chat", "classification/extraction", "summarization"],
    inputPrice: 0.1,
    outputPrice: 0.1,
    cachedInputPrice: 0.01,
    pricingSource: "https://docs.mistral.ai/inference/pricing",
    pricingCheckedAt: "2026-12-24",
  },

  // =====================================
  // DEEPSEEK
  // Official API currently lists two models.
  // Peak-hour pricing is used here.
  // =====================================
  {
    provider: "DeepSeek",
    model: "deepseek-v4-pro",
    tier: "flagship",
    qualityTier: "frontier",
    taskTypes: ["chat", "classification/extraction", "summarization", "code generation", "RAG/Q&A", "agentic/multi-step"],
    inputPrice: 1.32,
    outputPrice: 3.96,
    cachedInputPrice: 0.044,
    pricingSource: "https://api-docs.deepseek.com/quick_start/pricing/",
    pricingCheckedAt: "2026-12-24",
  },
  {
    provider: "DeepSeek",
    model: "deepseek-flash",
    tier: "small",
    qualityTier: "budget",
    taskTypes: ["chat", "classification/extraction", "summarization", "code generation", "RAG/Q&A"],
    inputPrice: 0.3,
    outputPrice: 1.2,
    cachedInputPrice: 0.006,
    pricingSource: "https://api-docs.deepseek.com/quick_start/pricing/",
    pricingCheckedAt: "2026-12-24",
  },

  // =====================================
  // GROQ - HOSTED OPEN-WEIGHT MODELS
  // =====================================
  {
    provider: "Groq",
    model: "openai/gpt-oss-120b",
    tier: "flagship",
    qualityTier: "frontier",
    taskTypes: ["chat", "classification/extraction", "summarization", "code generation", "RAG/Q&A", "agentic/multi-step"],
    inputPrice: 0.33,
    outputPrice: 0.71,
    cachedInputPrice: 0.17,
    pricingSource: "https://console.groq.com/docs/model/openai/gpt-oss-120b",
    pricingCheckedAt: "2026-12-24",
  },
  {
    provider: "Groq",
    model: "qwen/qwen3.8-27b",
    tier: "mid",
    qualityTier: "balanced",
    taskTypes: ["chat", "classification/extraction", "summarization", "code generation", "RAG/Q&A", "agentic/multi-step"],
    inputPrice: 0.8,
    outputPrice: 4,
    pricingSource: "https://console.groq.com/docs/model/qwen/qwen3.8-27b",
    pricingCheckedAt: "2026-12-24",
  },
  {
    provider: "Groq",
    model: "openai/gpt-oss-20b",
    tier: "small",
    qualityTier: "budget",
    taskTypes: ["chat", "classification/extraction", "summarization", "code generation", "RAG/Q&A"],
    inputPrice: 0.17,
    outputPrice: 0.36,
    cachedInputPrice: 0.09,
    pricingSource: "https://console.groq.com/docs/model/openai/gpt-oss-20b",
    pricingCheckedAt: "2026-12-24",
  },
];

module.exports = modelCatalog;


// const modelCatalog = [
//     // OpenAI
//     {
//         provider: "OpenAI",
//         model: "gpt-6.3-astra",
//         tier: "flagship",
//         inputPrice: 8,
//         outputPrice: 40,
//         pricingSource: "https://developers.openai.com/api/docs/pricing",
//         pricingCheckedAt: "2026-12-24",
//         cachedInputPrice: 0.4,
//         batchDiscount: 0.5,
//     },
//     {
//         provider: "OpneAI",
//         model: "gpt-6.2-sol",
//         tier: "mid",
//         inputPrice: 2,
//         outputPrice: 10,
//         pricingSource: "https://developers.openai.com/api/docs/pricing",
//         pricingCheckedAt: "2026-12-24",
//     },
//     {
//         provider: "OpenAI",
//         model: "gpt-6-luna",
//         tier: "small",
//         inputPrice: 0.1,
//         outputPrice: 0.5,
//         pricingSource: "https://developers.openai.com/api/docs/pricing",
//         pricingCheckedAt: "2026-12-24",
//     },

//     // Anthropic
//     {
//         provider: "Anthropic",
//         model: "claude-opus-5-6",
//         tier: "flagship",
//         inputPrice: 4,
//         outputPrice: 20,
//         pricingSource: "https://platform.claude.com/docs/en/about-claude/pricing",
//         pricingCheckedAt: "2026-12-24",
//     },
//     {
//         provider: "Anthropic",
//         model: "claude-sonnet-5-6",
//         tier: "mid",
//         inputPrice: 2,
//         outputPrice: 10,
//         pricingSource: "https://platform.claude.com/docs/en/about-claude/pricing",
//         pricingCheckedAt: "2026-12-24",

//     },
//     {
//         provider: "Anthropic",
//         model: "claude-opus-5-5",
//         tier: "small",
//         inputPrice: 4,
//         outputPrice: 20,
//         pricingSource: "https://platform.claude.com/docs/en/about-claude/pricing",
//         pricingCheckedAt: "2026-12-24",
//     },

//     // Google Gemini
//     {
//         provider: "Google",
//         model: "gemini-4-carbon",
//         tier: "flagship",
//         inputPrice: 4,
//         outputPrice: 20,
//     },
//     {
//         provider: "Google",
//         model: "gemini-4-neon",
//         tier: "mid",
//         inputPrice: 3,
//         outputPrice: 15,
//     },
//     {
//         provider: "Google",
//         model: "gemini-4-hydrogen",
//         tier: "small",
//         inputPrice: 1.5,
//         outputPrice: 7.5,
//     },

//     // Mistral
//     {
//         provider: "Mistral",
//         model: "mistral-large-4",
//         tier: "flagship",
//         inputPrice: 0.7,
//         outputPrice: 2.1,
//         pricingSource: "https://docs.mistral.ai/inference/pricing",
//         pricingCheckedAt: "2026-12-24",

//     },
//     {
//         provider: "Mistral",
//         model: "mistral-small-4",
//         tier: "mid",
//         inputPrice: 0.15,
//         outputPrice: 0.6,
//         pricingSource: "https://docs.mistral.ai/inference/pricing",
//         pricingCheckedAt: "2026-12-24",

//     },
//     {
//         provider: "Mistral",
//         model: "ministral-3-3b",
//         tier: "small",
//         inputPrice: 0.1,
//         outputPrice: 0.1,
//         pricingSource: "https://docs.mistral.ai/inference/pricing",
//         pricingCheckedAt: "2026-12-24",

//     },

//     // DeepSeek
//     {
//         provider: "DeepSeek",
//         model: "deepseek-v4-pro",
//         tier: "flagship",
//         inputPrice: 1.32,
//         outputPrice: 3.96,
//         pricingSource: "https://api-docs.deepseek.com/quick_start/pricing/",
//         pricingCheckedAt: "2026-12-24",
//     },
//     {
//         provider: "DeepSeek",
//         model: "deepseek-flash",
//         tier: "small",
//         inputPrice: 0.3,
//         outputPrice: 1.2,
//         pricingSource: "https://api-docs.deepseek.com/quick_start/pricing/",
//         pricingCheckedAt: "2026-12-24",
//     },

//     // Groq - Hosted open-weight models
//     {
//         provider: "Groq",
//         model: "openai/gpt-oss-120b",
//         tier: "flagship",
//         inputPrice: 0.33,
//         outputPrice: 0.71,
//     },
//     {
//         provider: "Groq",
//         model: "openai/gpt-oss-20b",
//         tier: "mid",
//         inputPrice: 0.17,
//         outputPrice: 0.36,
//     },
//     {
//         provider: "Groq",
//         model: "qwen/qwen3.8-27b",
//         tier: "small",
//         inputPrice: 0.8,
//         outputPrice: 4,
//     },
// ]

// module.exports = modelCatalog;