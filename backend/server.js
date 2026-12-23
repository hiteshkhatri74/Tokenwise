const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const { connectDB } = require("./src/config/db");

dotenv.config();

const app = express();

// Middlewares
app.use(
    cors({
        origin: "http://localhost:3000",
    })
);
app.use(express.json());

// Home route
app.get("/", (req,res) => {
    res.status(200).json({
        success : true,
        error : false,
        message : "Tokenwise Backend is running!"
    });
});

// Health check route
app.get("/api/health", (req,res) => {
    res.status(200).json({
        success : true,
        error : false,
        message : "Server is healthy",
        timestamp : new Date().toISOString()
    });
})

// Server
const PORT = process.env.PORT || 5000;

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`TokenWise server running on port ${PORT}`);
    });
});