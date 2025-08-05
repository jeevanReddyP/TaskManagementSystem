const express = require("express");
const app = express();
require("dotenv").config();

const connectDB = require("./config/db");
const taskRoutes = require("./routes/task.routes");

connectDB();
app.use(express.json());
app.use("/tasks", taskRoutes);
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
