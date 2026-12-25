const { pool } = require("../config/db");

// maximum allowed AI API spending per day and estimated cost reserved for each AI request in USD 
const DAILY_LIMIT = 5;
const MAX_REQUEST_RESERVATION = 0.05;

// Middleware to check the daily AI spending limit
const checkDailySpendLimit = async (req, res, next) => {
    try{
        // Create today's usage record if it does not exist otherwise retrieve the existing spending amount
        const result = await pool.query(
            `INSERT INTO daily_api_usage (usage_date, spent_usd)
             VALUES (CURRENT_DATE, 0)
             ON CONFLICT (usage_date) DO UPDATE
             SET spent_usd = daily_api_usage.spent_usd
             RETURNING spent_usd`
        );

        // Convert the database spending value into a number
        const spent = Number(result.rows[0].spent_usd);

        // Check whether the estimated request cost exceeds the daily limit
        if(spent + MAX_REQUEST_RESERVATION > DAILY_LIMIT){
            return res.status(429).json({
                success : false,
                error : true,
                message : "Daily AI spending limit reached. Try again tomorrow."
            });
        }
        next();
    }
    catch(error){
        console.error("Daily spend check failed:", error.message);

        // Block the AI request if the budget cannot be verified
        return res.status(503).json({
            success: false,
            error : true,
            message : "Unable to verify AI usage budget."
        });
    }
};

module.exports = { checkDailySpendLimit };