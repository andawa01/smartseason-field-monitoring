import express from "express";
import db from "../config/db.js";
import { authMiddleware, isAdmin } from "../middleware/auth.js";

const UserRoutes = express.Router();

UserRoutes.get("/users", authMiddleware, isAdmin, async (req, res) => {
    const [users] = await db.query("SELECT id, name, role FROM users");
    res.json(users);
});

export default UserRoutes;