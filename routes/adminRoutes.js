const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

router.get("/dashboard", auth, authorizeRoles("admin"), (req, res) => {
    res.json({
        message: "Welcome to Admin Dashboard!"
    });
});

module.exports = router;