const express = require("express");
const { createJob, listJobs, getJob, updateJob, deleteJob } = require("../controllers/job.controller");
const { protect } = require("../middleware/auth.middleware");

const router = express.Router();
router.use(protect);
router.post("/", createJob);
router.get("/", listJobs);
router.get("/:id", getJob);
router.put("/:id", updateJob);
router.delete("/:id", deleteJob);

module.exports = router;
