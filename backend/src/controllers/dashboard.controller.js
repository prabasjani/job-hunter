const JobApplication = require("../models/JobApplication");

const getDashboardStats = async (req, res) => {
  const query = req.user.role === "admin" ? {} : { userId: req.user._id };
  const [total, noResponse, interview, offer, rejected] = await Promise.all([
    JobApplication.countDocuments(query),
    JobApplication.countDocuments({ ...query, applicationStatus: "No Response" }),
    JobApplication.countDocuments({ ...query, applicationStatus: "Interview" }),
    JobApplication.countDocuments({ ...query, applicationStatus: "Offer" }),
    JobApplication.countDocuments({ ...query, applicationStatus: "Rejected" }),
  ]);
  res.json({ total, noResponse, interview, offer, rejected });
};

module.exports = { getDashboardStats };
