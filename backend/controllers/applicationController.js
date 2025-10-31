// controllers/applicationController.js
import Application from "../models/Application.js";
import Job from "../models/Job.js";

// 🧩 Apply for a Job
export const applyJob = async (req, res) => {
  try {
    const { jobId, resume, coverLetter } = req.body;

    const existingApplication = await Application.findOne({
      job: jobId,
      applicant: req.user.id,
    });

    if (existingApplication)
      return res.status(400).json({ message: "Already applied to this job" });

    const application = await Application.create({
      job: jobId,
      applicant: req.user.id,
      resume,
      coverLetter,
    });

    res.status(201).json({ success: true, application });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 📋 Get all applications of logged-in user
export const getMyApplications = async (req, res) => {
  try {
    const applications = await Application.find({ applicant: req.user.id }).populate("job");
    res.status(200).json({ success: true, applications });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 🏢 Get all applications for a specific job (for employer)
export const getJobApplications = async (req, res) => {
  try {
    const applications = await Application.find({ job: req.params.jobId }).populate("applicant", "name email");
    res.status(200).json({ success: true, applications });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
