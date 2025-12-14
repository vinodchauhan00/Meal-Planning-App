import express from "express";
import User from "../models/User.js";

const router = express.Router();

/**
 * ✅ Add a meal to user's favorites
 */
router.post("/add", async (req, res) => {
  try {
    const { userId, meal } = req.body;

    if (!userId || !meal) {
      return res.status(400).json({ error: "User ID and meal are required" });
    }

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ error: "User not found" });

    // Check if already in favorites
    const exists = user.favorites.find((fav) => fav.idMeal === meal.idMeal);
    if (exists) return res.status(400).json({ error: "Meal already in favorites" });

    user.favorites.push(meal);
    await user.save();

    res.json({ message: "Meal added to favorites", favorites: user.favorites });
  } catch (err) {
    console.error("Add favorite error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

/**
 * ❌ Remove a meal from favorites
 */
router.post("/remove", async (req, res) => {
  try {
    const { userId, mealId } = req.body;

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ error: "User not found" });

    user.favorites = user.favorites.filter((fav) => fav.idMeal !== mealId);
    await user.save();

    res.json({ message: "Meal removed from favorites", favorites: user.favorites });
  } catch (err) {
    console.error("Remove favorite error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

/**
 * 📦 Get all favorite meals of a user
 */
router.get("/:userId", async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);
    if (!user) return res.status(404).json({ error: "User not found" });

    res.json({ favorites: user.favorites });
  } catch (err) {
    console.error("Get favorites error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

export default router;
