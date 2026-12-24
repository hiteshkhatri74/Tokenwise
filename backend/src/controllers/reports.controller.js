const { pool } = require("../config/db");

const createReport = async (req, res) => {
    const client = await pool.connect();

    try{
        const { workloads } = req?.body;

        // check weather workloads are provided
        if(!Array.isArray(workloads) || workloads.length === 0){
            return res.status(400).json({
                success : false,
                error : true,
                message : "At least one workload is required"
            });
        }

        // Start database transaction
        await client.query("BEGIN");

        // Create report
        const reportResult = await client.query(`INSERT INTO reports DEFAULT VALUES RETURNING id, share_token`,);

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
                canWait24h = false,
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
                can_wait_24h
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
                  canWait24h,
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
                totalWorkloads: workloads.length
            }
        });
    }
    catch(error){
        await client.query("ROLLBACK");
        console.error("Create report error:", error.message);

        return res.status(500).json({
            success : false,
            error : true,
            message : error.message
        });
    }
    finally{
        client.release();
    }
}

module.exports = { createReport };