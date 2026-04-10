const express = require("express");
const { getUsers, getUserDetails, deleteUser, getAllApplications, deleteApplication } = require("../controllers/admin.controller");
const { protect } = require("../middleware/auth.middleware");
const { authorizeRoles } = require("../middleware/role.middleware");

const router = express.Router();
router.use(protect, authorizeRoles("admin"));
router.get("/users", getUsers);
router.get("/users/:id", getUserDetails);
router.delete("/users/:id", deleteUser);
router.get("/applications", getAllApplications);
router.delete("/applications/:id", deleteApplication);

module.exports = router;
