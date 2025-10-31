import express from "express";
import {
  createJob,
  getJobs,
  updateJob,
  deleteJob,
} from "../controllers/jobController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// @route   POST /api/jobs
// @desc    Create a new job (Employer only)
router.post("/", protect, createJob);

// @route   GET /api/jobs
// @desc    Get all jobs
router.get("/", getJobs);

// @route   PUT /api/jobs/:id
// @desc    Update an existing job (Employer only)
router.put("/:id", protect, updateJob);

// @route   DELETE /api/jobs/:id
// @desc    Delete a job (Employer only)
router.delete("/:id", protect, deleteJob);

export default router;
