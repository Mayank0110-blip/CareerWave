import express from "express";
import {
  applyJob,
  getMyApplications,
  getJobApplications,
} from "../controllers/applicationController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/apply", protect, applyJob); // Apply for a job
router.get("/my", protect, getMyApplications); // Get my job applications
router.get("/job/:jobId", protect, getJobApplications); // Employer view

export default router;
