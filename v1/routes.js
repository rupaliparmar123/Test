const express = require("express");

const router = express.Router();

router.get("/", (req, res) => {
    res.json({
        success: true,
        message: "API Version 1 Running"
    });
});

const authRoutes = require("./authentication/routes");

router.use("/auth", authRoutes);

module.exports = router;