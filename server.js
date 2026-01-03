import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import Authrouter from "./src/routes/auth.route.js";
import connectDB from "./src/config/db.js";
import Transactionrouter from "./src/routes/transactions.route.js";

dotenv.config();
const app= express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;

app.use("/api/auth", Authrouter);
app.use("/api/transactions", Transactionrouter);

const startServer = async () => {
    try {
        await connectDB();
        app.listen(PORT, () => {
            console.log(`Server is running on http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error("Failed to start server:", error);
        process.exit(1);
    }
};

startServer();
