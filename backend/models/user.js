// backend/models/User.js

import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },

  favorites: [
    {
      idMeal: String,
      strMeal: String,
      strMealThumb: String,
      strArea: String,
    },
  ],

  isAdmin: { type: Boolean, default: false },
});

const User = mongoose.model("User", userSchema);
export default User;
