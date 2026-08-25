const pool = require("../config/database");


// CREATE TASK
const createTask = async (req, res) => {
    try {
        const { title, description } = req.body;

        if (!title) {
            return res.status(400).json({
                message: "Task title is required"
            });
        }

        const userId = req.user.id;

        const result = await pool.query(
            `INSERT INTO tasks (user_id, title, description)
             VALUES ($1, $2, $3)
             RETURNING id, user_id, title, description, created_at`,
            [userId, title, description || null]
        );

        res.status(201).json({
            message: "Task created successfully",
            task: result.rows[0]
        });

    } catch (error) {
        console.error("Create task error:", error.message);

        res.status(500).json({
            message: "Internal server error"
        });
    }
};


// GET TASKS
const getTasks = async (req, res) => {
    try {
        const userId = req.user.id;

        const result = await pool.query(
            `SELECT id, user_id, title, description, created_at
             FROM tasks
             WHERE user_id = $1
             ORDER BY created_at DESC`,
            [userId]
        );

        res.status(200).json({
            message: "Tasks fetched successfully",
            tasks: result.rows
        });

    } catch (error) {
        console.error("Get tasks error:", error.message);

        res.status(500).json({
            message: "Internal server error"
        });
    }
};


module.exports = {
    createTask,
    getTasks
};