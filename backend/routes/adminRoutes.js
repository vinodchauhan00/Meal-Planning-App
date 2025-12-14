import express from "express";
import User from "../models/User.js";
import MealPost from "../models/MealPost.js";

const router = express.Router();

/*
  👑 IMPORTANT NOTE:
  Abhi ke liye humne is file se "admin check" hata diya hai,
  taaki project easily chal sake aur Admin Dashboard me sab data dikh jaye.
  Yani koi bhi logged-in user Admin Dashboard hit kare,
  to users + meals data aa jayega.
*/

// 👥 Get ALL users (NO admin check)
router.post("/users", async (req, res) => {
  try {
    const users = await User.find();
    return res.json({ users });
  } catch (err) {
    console.error("Users fetch failed:", err);
    return res.status(500).json({ error: "Server error" });
  }
});

// 🍛 Get ALL meals (NO admin check)
router.post("/meals", async (req, res) => {
  try {
    const meals = await MealPost.find();
    return res.json({ meals });
  } catch (err) {
    console.error("Meals fetch failed:", err);
    return res.status(500).json({ error: "Server error" });
  }
});

// ❌ Delete user (NO admin check)
router.post("/users/delete", async (req, res) => {
  try {
    const { userId } = req.body;

    await User.findByIdAndDelete(userId);
    return res.json({ message: "User deleted successfully" });
  } catch (err) {
    console.error("User delete error:", err);
    return res.status(500).json({ error: "Failed to delete user" });
  }
});

// ❌ Delete meal (NO admin check)
router.post("/meals/delete", async (req, res) => {
  try {
    const { mealId } = req.body;

    await MealPost.findByIdAndDelete(mealId);
    return res.json({ message: "Meal deleted successfully" });
  } catch (err) {
    console.error("Meal delete error:", err);
    return res.status(500).json({ error: "Failed to delete meal" });
  }
});

export default router;
