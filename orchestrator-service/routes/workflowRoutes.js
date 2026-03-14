const express = require("express");
const router = express.Router();
const controller = require("../controllers/workflowController");

// POST method
router.post("/start", controller.startWorkflow);

module.exports = router;