const { pool } = require("../config/db");

// Create and save a new Lead in the database
const createLead = async (req, res) => {
    try{
        const { reportId, email, company, role, monthlySpendBand } = req.body;

        // Validate required fiels
        if(typeof reportId !== "string" || !reportId.trim() || typeof email !== "string" || !email.trim()){
            return res.status(400).json({
                success : false,
                error : true,
                message : "Report ID and email are reuired"
            });
        }

        const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

        if (!uuidRegex.test(reportId.trim())) {
            return res.status(400).json({
                success: false,
                error: true,
                message: "Invalid report ID format"
        });
        }

        // Normalize email before validation and storage
        const normalizedEmail = email.trim().toLowerCase();

        // Basic email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if(!emailRegex.test(normalizedEmail)){
            return res.status(400).json({
                success : false,
                error : true,
                message : "Please provide a valid email address"
            });
        }

        // Validate optional text fields
        const optionalFields = [
            { value: company, name: "Company", maxLength: 150 },
            { value: role, name: "Role", maxLength: 100 },
            { value: monthlySpendBand, name: "Monthly spend band", maxLength: 50 }
        ];

        for(const field of optionalFields){
            if(field.value !== undefined && field.value !== null && (typeof field.value !== "string" || field.value.trim().length > field.maxLength)){
                return res.status(400).json({
                    success : false,
                    error : true,
                    message : `Invalid ${field.name}`
                });
            }
        }

        // Save lead in database
        const result = await pool.query(
            `INSERT INTO leads (
                report_id,
                email,
                company,
                role,
                monthly_spend_band
            )
            VALUES ($1, $2, $3, $4, $5)
            RETURNING id, report_id, email`,
            [
                reportId.trim(),
                normalizedEmail,
                company?.trim() || null,
                role?.trim() || null,
                monthlySpendBand?.trim() || null
            ]
        );

        return res.status(201).json({
            success : true,
            error : false,
            message : "Lead saved successfully",
            data : result.rows[0]
        });
    }
    catch(error){
        console.error("Lead creation error:", error.message);

        // Handle invalid report reference
        if(error.code === "23503"){
            return res.status(400).json({
                success : false,
                error : true,
                message : "Invalid report ID"
            });
        }

        // Handle duplicate lead records
        if(error.code === "23505"){
            return res.status(409).json({
                success : false,
                error : true,
                message : "Lead already exists for this report"
            });
        }

        // Handle unexpected database errors
        return res.status(500).json({
            success : false,
            error : true,
            message : "Unable to save lead"
        });
    }
};

module.exports = { createLead };