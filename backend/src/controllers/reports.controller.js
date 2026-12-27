const { pool } = require("../config/db");
const { optimizeWorkload } = require("../services/optimizationEngine");

// Creates a new optimization report and saves its workloads in the database.
const createReport = async (req, res) => {
    let client;

    try{
        const { workloads } = req.body || {};

        // check weather workloads are provided
        if(!Array.isArray(workloads) || workloads.length === 0){
            return res.status(400).json({
                success : false,
                error : true,
                message : "At least one workload is required"
            });
        }

        // Calculate current and optimized costs for every workload
        const optimizedResults = workloads.map((workload) => 
            optimizeWorkload(workload)
        );

        // Calculate the combined current monthly cost of all workloads.
        const currentMonthlyCost = optimizedResults.reduce((total, result) => total + result.currentCost, 0);

        const optimizedMonthlyCost = optimizedResults.reduce((total,result) => total + result.optimizedCost, 0);
        const monthlySavings = Math.max(0, currentMonthlyCost - optimizedMonthlyCost);
        const annualSavings = monthlySavings * 12;

        // Connect to database
        client = await pool.connect();

        // Start database transaction
        await client.query("BEGIN");

        // Create report and save calculated costs
        const reportResult = await client.query(
            `INSERT INTO reports (
                current_monthly_cost,
                optimized_monthly_cost,
                monthly_savings,
                annual_savings
            )
            VALUES ($1, $2, $3, $4)
            RETURNING id, share_token`,
            [
                currentMonthlyCost,
                optimizedMonthlyCost,
                monthlySavings,
                annualSavings
            ]
        );

        // Retrieve the unique ID of the newly created report
        const reportId = reportResult.rows[0].id;

        // Save each workload
        for (const workload of workloads){
            const {
                provider,
                model,
                monthlyRequests,
                avgInputTokens,
                avgOutputTokens,
                taskType,
                qualityRequirement,
                repeatedPrefixShare = 0,
                batchEligibleShare = 0,
            } = workload;

            await client.query(`
                INSERT INTO workloads (
                report_id,
                provider,
                model,
                monthly_requests,
                avg_input_tokens,
                avg_output_tokens,
                task_type,
                quality_requirement,
                repeated_prefix_share,
                batch_eligible_share
                )
                VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)`,
                [
                  reportId,
                  provider,
                  model,
                  monthlyRequests,
                  avgInputTokens,
                  avgOutputTokens,
                  taskType,
                  qualityRequirement,
                  repeatedPrefixShare,
                  batchEligibleShare,
                ]
            );
        }

        // Save all changes
        await client.query("COMMIT");

        return res.status(201).json({
            success : true,
            error : false,
            message : "Report and workloads created successfully",
            data : {
                reportId,
                shareToken: reportResult.rows[0].share_token,
                totalWorkloads: workloads.length,
                currentMonthlyCost,
                optimizedMonthlyCost,
                monthlySavings,
                annualSavings,
                workloadResults: optimizedResults
            }
        });
    }
    catch(error){
        if(client){
           await client.query("ROLLBACK");
        }
        console.error("Create report error:", error.message);

        return res.status(500).json({
            success : false,
            error : true,
            message : error.message
        });
    }
    finally{
        if(client){
          client.release();
        }
    }
}


// Retrieves a previously created report using its public share token
const getSharedReport = async (req, res) => {
    try{
        const { shareToken } = req.params;
        
        // Find the report associated with the provided share token.
        const reportResult = await pool.query(
            `SELECT
                id,
                share_token,
                current_monthly_cost,
                optimized_monthly_cost,
                monthly_savings,
                annual_savings,
                created_at
             FROM reports
             WHERE share_token = $1`,
            [shareToken]
        );

        // Return error if requesed report does not exist
        if(reportResult.rows.length === 0){
            return res.status(404).json({
                success : false,
                error : true,
                message : "Report not found"
            });
        }

        const report = reportResult.rows[0];

        // Retrieve all workload associated with the report ID.
        const workloadsResult = await pool.query(
            `SELECT
                provider,
                model,
                monthly_requests,
                avg_input_tokens,
                avg_output_tokens,
                task_type,
                quality_requirement,
                repeated_prefix_share,
                batch_eligible_share
            FROM workloads
            WHERE report_id = $1`,
            [report.id]
        );

        const normalizedWorkloads = workloadsResult.rows.map((workload) => ({
              provider: workload.provider,
              model: workload.model,
              monthlyRequests: Number(workload.monthly_requests),
              avgInputTokens: Number(workload.avg_input_tokens),
              avgOutputTokens: Number(workload.avg_output_tokens),
              taskType: workload.task_type,
              qualityRequirement: workload.quality_requirement,
              repeatedPrefixShare: Number(workload.repeated_prefix_share),
              batchEligibleShare: Number(workload.batch_eligible_share),
        }));

        const workloadResults = normalizedWorkloads.map((workload) =>
             optimizeWorkload(workload)
        );

        return res.status(200).json({
            success : true,
            error : false,
            data : {
                report : {
                    reportId: report.id,
                    currentMonthlyCost : Number(report.current_monthly_cost),
                    optimizedMonthlyCost : Number(report.optimized_monthly_cost),
                    monthlySavings: Number(report.monthly_savings),
                    annualSavings : Number(report.annual_savings),
                    createdAt : report.created_at
                },
                workloads : workloadsResult.rows,
                workloadResults
            }
        });
    }
    catch(error){
        console.error("Get shared report error:", error.message);

        return res.status(500).json({
            success : false,
            error : true,
            message : "Unable to retrieve report"
        });
    }
};

module.exports = { createReport, getSharedReport };