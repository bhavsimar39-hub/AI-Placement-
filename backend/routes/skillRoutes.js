import express from "express";
import { getSkillGap } from "../controllers/skillController.js";

const router = express.Router();

router.post("/gap", getSkillGap);

export default router;
