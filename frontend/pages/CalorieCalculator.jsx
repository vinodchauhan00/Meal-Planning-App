import React, { useState } from "react";
import { motion } from "framer-motion";

const CalorieCalculator = () => {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("male");
  const [activity, setActivity] = useState("1.2");
  const [goalCalories, setGoalCalories] = useState(null);

  const calculateCalories = (e) => {
    e.preventDefault();

    if (!weight || !height || !age) {
      alert("Please fill all fields!");
      return;
    }

    // 🧮 Calculate BMR (Basal Metabolic Rate)
    let bmr =
      gender === "male"
        ? 10 * weight + 6.25 * height - 5 * age + 5
        : 10 * weight + 6.25 * height - 5 * age - 161;

    // ⚡ Apply activity multiplier
    const calories = Math.round(bmr * parseFloat(activity));
    setGoalCalories(calories);

    // 💾 Save to localStorage (for Calorie Tracker use)
    localStorage.setItem("calorieGoal", calories);
  };

  return (
    <div className="min-h-[90vh] flex flex-col items-center pt-16 text-white px-4">
      <motion.h1
        className="text-4xl font-bold text-yellow-300 mb-8"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
      >
        🔥 Calorie Calculator
      </motion.h1>

      <motion.form
        onSubmit={calculateCalories}
        className="bg-white/20 backdrop-blur-md p-6 rounded-2xl w-full max-w-lg shadow-lg space-y-4"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex flex-col gap-2">
          <label className="font-semibold">Weight (kg)</label>
          <input
            type="number"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            className="p-2 rounded-lg text-black focus:outline-none"
            placeholder="Enter your weight"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="font-semibold">Height (cm)</label>
          <input
            type="number"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            className="p-2 rounded-lg text-black focus:outline-none"
            placeholder="Enter your height"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="font-semibold">Age (years)</label>
          <input
            type="number"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            className="p-2 rounded-lg text-black focus:outline-none"
            placeholder="Enter your age"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="font-semibold">Gender</label>
          <select
            value={gender}
            onChange={(e) => setGender(e.target.value)}
            className="p-2 rounded-lg text-black focus:outline-none"
          >
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </div>

        <div className="flex flex-col gap-2">
          <label className="font-semibold">Activity Level</label>
          <select
            value={activity}
            onChange={(e) => setActivity(e.target.value)}
            className="p-2 rounded-lg text-black focus:outline-none"
          >
            <option value="1.2">Sedentary (little or no exercise)</option>
            <option value="1.375">Lightly active (1–3 days/week)</option>
            <option value="1.55">Moderately active (3–5 days/week)</option>
            <option value="1.725">Very active (6–7 days/week)</option>
          </select>
        </div>

        <button
          type="submit"
          className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold w-full py-2 rounded-lg transition"
        >
          Calculate
        </button>
      </motion.form>

      {goalCalories && (
        <motion.div
          className="mt-8 bg-white/20 p-6 rounded-2xl shadow-lg text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <h2 className="text-2xl font-bold text-yellow-300">
            🎯 Your Daily Calorie Goal:
          </h2>
          <p className="text-3xl font-semibold mt-2">{goalCalories} kcal</p>
        </motion.div>
      )}
    </div>
  );
};

export default CalorieCalculator;
 