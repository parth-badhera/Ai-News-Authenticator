import express from "express";
import { analyzeNews } from "../controllers/analyze.controller.js";

const router = express.Router();
router.post("/", analyzeNews);

export default router;
