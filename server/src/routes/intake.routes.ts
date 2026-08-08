import { Router } from "express";
import { processIntake, getIntakes } from "../controllers/intake.controller";

const router = Router();

// POST /api/intake — Process website form inquiry through Gemini, Save DB, Notify Telegram
router.post("/intake", processIntake);

// GET /api/intake — List recent qualified intakes for dashboard sync
router.get("/intake", getIntakes);

export default router;
