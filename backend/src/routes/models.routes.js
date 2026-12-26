const express = require("express");
const router = express.Router();

const modelCatalog = require("../services/modelCatalog");

// GET api models
router.get("/", (req,res) => {
    try{
        const models = modelCatalog.map((item) => ({
            provider: item.provider,
            model: item.model,
            tier: item.tier,
            qualityTier: item.qualityTier,
            taskType: item.taskTypes,
        }));

        res.status(200).json({
            success: true,
            error: false,
            count: models.length,
            models
        });
    }
    catch(error){
        res.status(500).json({
            success : false,
            error : true,
            message : "Unable to fetch models"
        });
    }
});

module.exports = router;