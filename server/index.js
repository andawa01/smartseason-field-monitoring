import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
import fieldRoutes from "./routes/fieldRoutes.js";
import userRoutes from "./routes/userRouter.js";
import dotenv from "dotenv";

const app = express();
dotenv.config();

app.use(cors());
app.use(express.json());

app.use("/api", authRoutes);
app.use("/api/fields", fieldRoutes);
app.use("/api", userRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});