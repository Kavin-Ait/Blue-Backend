const express = require("express");
const cors = require("cors");
const pool = require("./config/database");

const authRoutes = require("./routes/authRoutes");
const taskRoutes = require("./routes/taskRoutes");

const app = express();


// MIDDLEWARE
app.use(cors());
app.use(express.json());


// AUTH ROUTES
app.use("/api/auth", authRoutes);


// TASK ROUTES
app.use("/api", taskRoutes);


// HEALTH CHECK
app.get("/health", async (req, res) => {
    try {
        await pool.query("SELECT 1");

        res.status(200).json({
            status: "OK",
            message: "Backend and PostgreSQL are connected"
        });

    } catch (error) {
        console.error(
            "Database connection error:",
            error.message
        );

        res.status(500).json({
            status: "ERROR",
            message: "Database connection failed"
        });
    }
});


// SERVER
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Backend server running on port ${PORT}`);
});