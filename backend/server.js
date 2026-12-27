const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
dotenv.config();

const { apiLimiter } = require("./src/middleware/rateLimiter");
const { connectDB } = require("./src/config/db");
const reportRoutes = require("./src/routes/reports.routes");
const workloadRoutes = require("./src/routes/workload.routes");
const leadsRoutes = require("./src/routes/leads.routes");
const modelRoutes = require("./src/routes/models.routes");

const app = express();
app.set("trust proxy", 1);

// Middlewares

// configure CORS for frontend access
app.use(cors({
        origin: process.env.FRONTEND_URL,
        credentials: true 
    })
);
app.use(express.json());
app.use(apiLimiter);

//API Routes
app.use("/api/models", modelRoutes);
app.use("/api/reports", reportRoutes);
app.use("/api/workloads", workloadRoutes);
app.use("/api/leads", leadsRoutes);

// Server
const PORT = process.env.PORT || 5000;

connectDB()
.then(() => {
    app.listen(PORT, () => {
        console.log(`TokenWise server running on port ${PORT}`);
    });
})
.catch((error) => {
    console.error("Database connection failed:", error.message);
    process.exit(1);
});