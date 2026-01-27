import express from "express";
import { calculateReadiness } from "../controllers/readinessController.js";

const router = express.Router();

router.post("/score", calculateReadiness);

export default router;
