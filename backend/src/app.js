const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const path = require("path");
const { notFound, errorHandler } = require("./middleware/error.middleware");

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

app.get("/api/health", (req, res) => res.json({ ok: true }));
app.use("/api/auth", require("./routes/auth.routes"));
app.use("/api/profile", require("./routes/profile.routes"));
app.use("/api/jobs", require("./routes/job.routes"));
app.use("/api/admin", require("./routes/admin.routes"));
app.use("/api/dashboard", require("./routes/dashboard.routes"));

app.use(notFound);
app.use(errorHandler);

module.exports = app;
