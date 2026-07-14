import { Router } from "express";
import { usageController } from "../controllers/UsageController";

const router = Router();

router.post("/", usageController.recordUsage);

router.get("/", usageController.getUsage);

export default router;