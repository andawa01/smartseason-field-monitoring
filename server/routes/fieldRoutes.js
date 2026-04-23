import express from "express";
import { authMiddleware, isAdmin } from "../middleware/auth.js";
import { createField, getFields, updateField } from "../controllers/fieldController.js";

const router = express.Router();

router.get("/", authMiddleware, getFields);
router.post("/", authMiddleware, isAdmin, createField);
router.put("/:id", authMiddleware, updateField);

export default router;