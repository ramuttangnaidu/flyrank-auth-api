const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const pool = require("./config/db");
const authRoutes = require("./routes/authRoutes");
dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.get("/", (req, res) => {
    res.send("FlyRank Auth API is running...");
});

const PORT = process.env.PORT || 3000;

pool.connect()
    .then(() => console.log("Connected to PostgreSQL"))
    .catch(err => console.error("Database connection failed:", err));

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});