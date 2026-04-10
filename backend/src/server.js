const dotenv = require("dotenv");
dotenv.config();
const app = require("./app");
const connectDb = require("./config/db");
const { startFollowUpCron } = require("./jobs/followup.cron");

const port = Number(process.env.PORT || 5000);

const boot = async () => {
  await connectDb();
  startFollowUpCron();
  app.listen(port, () => console.log(`Server running on ${port}`));
};

boot();
