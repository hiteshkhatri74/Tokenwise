const rateLimit = require("express-rate-limit");

// General API rate limit: 100 requests per IP every 15 minutes
const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: {
        success: false,
        error: true,
        message: "Too many requests. Please try again later."
    }
});

// AI API rate limit: 10 requests per IP every hour
const aiLimiter = rateLimit({
    windowMs: 60 * 60 * 1000,
    limit: 10,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: {
        success: false,
        error: true,
        message: "AI request limit reached. Please try again later."
    }
});

// Export rate limiters for use in API routes
module.exports = { apiLimiter, aiLimiter };