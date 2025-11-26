const express = require("express");
const dotenv = require("dotenv");
const morgan = require("morgan");
const cors = require("cors");
const path = require("path");
const connectDB = require("./config/db");

// Load env
dotenv.config();

// Connect MongoDB
connectDB();

// Init app
const app = express();

// Middlewares
app.use(express.json());
app.use(cors());
app.use(morgan("dev"));

// API Routes
app.use("/api/v1/test", require("./routes/testRoutes"));
app.use("/api/v1/auth", require("./routes/authRoutes"));
app.use("/api/v1/inventory", require("./routes/inventoryRoutes"));
app.use("/api/v1/analytics", require("./routes/analyticsRoutes"));
app.use("/api/v1/admin", require("./routes/adminRoutes"));

// ✅ Serve React Build Folder Correctly
const clientBuildPath = path.join(__dirname, "../Blood-Bank-Mern-Stack-Project/client/build");
app.use(express.static(clientBuildPath));

// ✅ SPA fallback (serve index.html)
app.get("*", (req, res) => {
  res.sendFile(path.join(clientBuildPath, "index.html"));
});

// Port
const PORT = process.env.PORT || 8080;

// Listen
app.listen(PORT, () => {
  console.log(
    `Server running in ${process.env.DEV_MODE || "development"} mode on port ${PORT}`
  );
});
