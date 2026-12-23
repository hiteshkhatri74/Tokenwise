const { Pool } = require("pg");
require("dotenv").config();

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: {
        rejectUnauthorized: false
    }
});

const connectDB = async () => {
    try{
        const result = await pool.query("SELECT NOW()");
        console.log("Neon PostgreSQL connected successfully!");
        console.log("Database time:", result.rows[0].now);
    }
    catch(error){
        console.error("Database connection failed:", error.message);
    }
}

module.exports = { pool, connectDB };