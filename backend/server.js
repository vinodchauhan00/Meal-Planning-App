// backend/server.js
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

// ✅ Import all routes
import authRoutes from "./routes/authRoutes.js";
import favoriteRoutes from "./routes/favoriteRoutes.js";
import mealRoutes from "./routes/mealRoutes.js";
import adminRoutes from "./routes/adminRoutes.js"; // 👑 Admin route

dotenv.config();

const app = express();

// 🔹 Middlewares
app.use(cors());
app.use(express.json());

// 🔹 API Routes
app.use("/api/auth", authRoutes);          // 🧑‍💻 User login & signup
app.use("/api/favorites", favoriteRoutes); // ❤️ Favorites
app.use("/api/meals", mealRoutes);         // 🍛 Meals & comments
app.use("/api/admin", adminRoutes);        // 👑 Admin panel

// 🔹 MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB Connected Successfully"))
  .catch((err) => console.log("❌ MongoDB Connection Error:", err));

// 🔹 Default Route
app.get("/", (req, res) => {
  res.send("🥗 Meal Planning Backend API is running successfully with Admin Panel!");
});

// 🔹 Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
