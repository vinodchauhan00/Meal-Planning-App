import express from "express";
import mongoose from "mongoose";
import MealPost from "../models/MealPost.js";
import User from "../models/User.js";

const router = express.Router();

/**
 * 🥗 Add a new meal (for logged-in users)
 */
router.post("/add", async (req, res) => {
  try {
    const {
      userId,
      idMeal,
      title,
      thumbnail,
      area,
      calories,
      instructions,
      ingredients,
    } = req.body;

    if (!userId || !title) {
      return res.status(400).json({ error: "User ID and title are required" });
    }

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ error: "User not found" });

    const newMeal = new MealPost({
      idMeal,
      title,
      thumbnail,
      area,
      calories,
      instructions,
      ingredients,
      author: { id: user._id, name: user.name },
    });

    await newMeal.save();
    res.json({ message: "✅ Meal added successfully!", meal: newMeal });
  } catch (err) {
    console.error("Add meal error:", err);
    res.status(500).json({ error: "Server error while adding meal" });
  }
});

/**
 * 🔍 Get all meals (backend + API fallback handled in frontend)
 */
router.get("/", async (req, res) => {
  try {
    const meals = await MealPost.find().sort({ createdAt: -1 });
    res.json({ meals });
  } catch (err) {
    console.error("Get meals error:", err);
    res.status(500).json({ error: "Server error while fetching meals" });
  }
});

/**
 * 🔍 Get a single meal (by MongoDB ID or API ID)
 */
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    let meal = null;

    if (mongoose.Types.ObjectId.isValid(id)) {
      meal = await MealPost.findById(id);
    }

    if (!meal) {
      meal = await MealPost.findOne({ idMeal: id });
    }

    if (!meal) {
      return res.status(404).json({ error: "Meal not found" });
    }

    res.json({ meal });
  } catch (err) {
    console.error("Get meal error:", err);
    res.status(500).json({ error: "Server error while fetching meal" });
  }
});

export default router;
