const validateWorkloads = (req,res,next) => {
    // Extract workloads from the request body
    const { workloads } = req?.body || {};

    // Ensure at least one workload is provided
    if(!Array.isArray(workloads) || workloads.length === 0){
        return res.status(400).json({
            success : false,
            error : true,
            message : "At least one workload is required"
        });
    }

    // Allowed task categories
    const validTaskTypes = [
        "chat",
        "classification/extraction",
        "summarization",
        "code generation",
        "RAG/Q&A",
        "agentic/multi-step"
    ];

    // Allowed quality preferences
    const validQualityRequirements = [
        "must stay frontier",
        "good enough is fine",
        "cheapest that works",
    ];

    // Validate each workload individually
    for (let i=0;i<workloads.length;i++){
        const workload = workloads[i];

        // Validate provider name
        if(!workload.provider || typeof workload.provider !== "string"){
            return res.status(400).json({
                success : false,
                error : true,
                message : `Workload ${i + 1}: Valid provider is required`
            });
        }

        // Validate model name
        if(!workload.model || typeof workload.model !== "string"){
            return res.status(400).json({
                success : false,
                error : true,
                message : `Workload ${i+1}: Valid model is required`
            });
        }

        // Validate monthly request count
        if(!Number.isInteger(workload.monthlyRequests) || workload.monthlyRequests <= 0){
            return res.status(400).json({
                success : false,
                error : true,
                message : `Workload ${i+1}: Monthly requests must be a positive integer`
            });
        }

        // Validate average input tokens
        if(!Number.isInteger(workload.avgInputTokens) || workload.avgInputTokens < 0){
            return res.status(400).json({
                success : false,
                error : true,
                message : `Workload ${i+1}: Average input tokens must be a non-negative integer`
            });
        }

        // Validate average output tokens
        if(!Number.isInteger(workload.avgOutputTokens) || workload.avgOutputTokens < 0){
            return res.status(400).json({
                success : false,
                error : true,
                message : `Workload ${i+1}: Average output tokens must be a non-negative integer`
            });
        }

        // Validate task type
        if(!validTaskTypes.includes(workload.taskType)){
            return res.status(400).json({
                success : false,
                error : true,
                message : `Workload ${i+1}: Invalid task type`
            });
        }

        // Validate quality requirement
        if(!validQualityRequirements.includes(workload.qualityRequirement)){
            return res.status(400).json({
                success : false,
                error : true,
                message : `Workload ${i+1}: Invalid quality requirement`
            });
        }

        const prefixShare = workload.repeatedPrefixShare ?? 0;

        // Ensure repeated prefix share is between 0 and 100
        if(typeof prefixShare !== "number" || prefixShare < 0 || prefixShare > 100){
            return res.status(400).json({
                success : false,
                error : true,
                message : `Workload ${i+1}: Repeated prefix share must be between 0 and 100`
            });
        }

        // Validate batch eligibility
        if(workload.canWait24h !== undefined && typeof workload.canWait24h !== "boolean"){
            return res.status(400).json({
                success : false,
                error : true,
                message : `Workload ${i+1}: canWait24h must be true or false`
            });
        }
    }

    next();
}

module.exports = validateWorkloads;