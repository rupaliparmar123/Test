const express = require("express");

const router = express.Router();

router.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Welcome to JWT Authentication API"
    });
});

const v1Routes = require("./v1/routes");

router.use("/v1", v1Routes);

module.exports = router;