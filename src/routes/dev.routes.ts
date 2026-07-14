import { Router } from "express";
import { devController } from "../controllers/DevController";

const router = Router();

router.post("/seed", devController.seed);

export default router;