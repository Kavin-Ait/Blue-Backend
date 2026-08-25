const express = require("express");

const {
    createTask,
    getTasks
} = require("../controllers/taskController");

const authenticateToken = require("../middleware/authMiddleware");

const router = express.Router();


// CREATE TASK
router.post(
    "/tasks",
    authenticateToken,
    createTask
);


// GET TASKS
router.get(
    "/tasks",
    authenticateToken,
    getTasks
);


module.exports = router;