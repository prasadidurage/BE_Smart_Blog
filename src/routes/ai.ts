import { Router } from "express";
import { authenticate } from "../middleware/auth";
import { requireRole } from "../middleware/role";
import { genarateContent } from "../controllers/ai.controller";

const router = Router();

// Expose POST /api/v1/ai/generate (index.ts mounts this router at /api/v1/ai)
router.post("/generate", genarateContent);

export default router;