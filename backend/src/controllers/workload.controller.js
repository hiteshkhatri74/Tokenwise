const { parseWorkloadDescription } = require("../services/workloadParser");

// Handles AI-based workload description parsing requests from the frontend
const parseWorkload = async (req, res) => {
    try {
        const { description } = req.body;

        // Validate that non-empty string description is provided
        if(!description || typeof description !== "string"){
            return res.status(400).json({
                success : false,
                error : true,
                message : "Please provide a valid description"
            });
        }

        // Send the description to the AI parser to convert it into structured workload data.
        const result = await parseWorkloadDescription(description);

        return res.status(200).json({
            success : true,
            error : false,
            message : "Workload parsed successfully",
            data : result
        });
    }
    catch(error){
        console.error("Workload parsing error:", error.message);

        return res.status(500).json({
            success : false,
            error : true,
            message : "Unable to parse workload. Please use the manual form."
        });
    }
};

module.exports = { parseWorkload };