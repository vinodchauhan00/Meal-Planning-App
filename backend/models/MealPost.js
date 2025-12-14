import mongoose from "mongoose";

// 💬 Comment sub-schema
const commentSchema = new mongoose.Schema({
  authorId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  authorName: { type: String, required: true },
  text: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

// 🥗 Meal post main schema
const mealPostSchema = new mongoose.Schema({
  idMeal: { type: String }, // ✅ now optional for local meals
  title: { type: String, required: true },
  thumbnail: { type: String, default: "" },
  area: { type: String, default: "" },
  calories: { type: Number, default: null },
  instructions: { type: String, default: "" },
  ingredients: [
    {
      name: { type: String },
      measure: { type: String },
    },
  ],

  // 👤 Author (user who posted this meal)
  author: {
    id: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    name: { type: String, default: "Admin" },
  },

  // 💬 Comments
  comments: [commentSchema],

  // ❤️ Likes system
  likes: { type: Number, default: 0 },

  // ⏰ Created timestamp
  createdAt: { type: Date, default: Date.now },
});

const MealPost = mongoose.model("MealPost", mealPostSchema);
export default MealPost;
