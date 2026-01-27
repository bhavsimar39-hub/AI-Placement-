import express from "express";
import { jobMatchController } from "../controllers/matchController.js";

const router = express.Router();

router.post("/match", jobMatchController);

export default router;
