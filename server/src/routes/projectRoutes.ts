import { Router } from "express";
import { getProjects, createProject } from "../controllers/projectController";

const router = Router();

router.get("/", getProjects);
router.post("/", createProject); // Should be protected in production

export default router;
