const { GoogleGenAI } = require("@google/genai");
const { z } = require("zod");

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});

// Allowed task types
const taskTypes = [
    "chat",
    "classification",
    "summarization",
    "code_generation",
    "rag",
    "agentic",
];

// Allowed quality requirements
const qualityRequirements = [
    "must stay frontier",
    "good enough is fine",
    "cheapest that works",
];

// Validate AI-generated workload data
const workloadSchema = z.object({
    workloads: z.array(
        z.object({
            provider: z.string().nullable(),
            model: z.string().nullable(),
            monthlyRequests: z.number().positive(),
            avgInputTokens: z.number().nonnegative(),
            avgOutputTokens: z.number().nonnegative(),
            taskType: z.enum(taskTypes),
            qualityRequirement: z.enum(qualityRequirements),
            repeatedPrefixShare: z.number().min(0).max(100),
            canWait24h: z.boolean(),
            inferredFields: z.array(z.string()),
        })
    ).min(1),
});

const parseWorkloadDescription = async (description) => {
    if(!description || typeof description !== "string"){
        throw new Error("Please provide a workload description");
    }

    if(description.length > 5000){
        throw new Error("Description must be under 5000 characters");
    }

    const prompt = `
                You are a workload extraction assistant for TokenWise.
                Convert the user's description into JSON with this structure:
                {
                  "workloads": [
                     {
                       "provider": "string or null",
                       "model": "string or null",
                       "monthlyRequests": 10000,
                       "avgInputTokens": 1000,
                       "avgOutputTokens": 500,
                       "taskType": "chat",
                       "qualityRequirement": "cheapest that works",
                       "repeatedPrefixShare": 0,
                       "canWait24h": false,
                       "inferredFields": []
                      }
                    ]
                }

                Rules:
                1. Extract multiple workloads when multiple use cases are described.
                2. Never invent provider or model names. Use null if missing.
                3. Estimate missing numeric values and mark them in inferredFields.
                4. Allowed taskType: ${taskTypes.join(", ")}.
                5. Allowed qualityRequirement: ${qualityRequirements.join(", ")}.
                6. Default taskType to chat if unclear.
                7. Default qualityRequirement to good enough is fine.
                8. Default repeatedPrefixShare to 0.
                9. Default canWait24h to false.
               10. Mark every estimated or defaulted field in inferredFields.
               11. Return JSON only.

               User description:
               ${description}
    `;
    
    const response = await ai.models.generateContent({
        model: process.env.GEMINI_MODEL || "gemini-3.5-flash-lite",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
        }
    });

    const content = response.text;

    if(!content){
        throw new Error("AI returned an empty response");
    }

    let parsedData;

    try{
        parsedData = JSON.parse(content);
    }
    catch{
        throw new Error("AI returned invalid JSON");
    }

    const validation = workloadSchema.safeParse(parsedData);

    if(!validation.success){
        throw new Error("AI response validation failed");
    }
    return validation.data;
};

module.exports = { parseWorkloadDescription, workloadSchema };