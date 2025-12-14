import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

const CalorieTracker = () => {
  const [goal, setGoal] = useState(0);
  const [meals, setMeals] = useState([]);
  const [mealName, setMealName] = useState("");
  const [mealCalories, setMealCalories] = useState("");
  const [remaining, setRemaining] = useState(0);

  useEffect(() => {
    const savedGoal = parseInt(localStorage.getItem("calorieGoal")) || 0;
    setGoal(savedGoal);
  }, []);

  useEffect(() => {
    const totalConsumed = meals.reduce((sum, m) => sum + m.calories, 0);
    setRemaining(goal - totalConsumed);
  }, [meals, goal]);

  const addMeal = (e) => {
    e.preventDefault();
    if (!mealName || !mealCalories) return alert("Enter meal name and calories!");
    const newMeal = { id: Date.now(), name: mealName, calories: parseInt(mealCalories) };
    setMeals([...meals, newMeal]);
    setMealName("");
    setMealCalories("");
  };

  const removeMeal = (id) => setMeals(meals.filter((m) => m.id !== id));

  return (
    <div className="min-h-[90vh] flex flex-col items-center pt-16 text-white px-4">
      <motion.h1
        className="text-4xl font-bold text-yellow-300 mb-6"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
      >
        🍽️ Calorie Tracker
      </motion.h1>

      {goal ? (
        <motion.div
          className="bg-white/20 backdrop-blur-md p-6 rounded-2xl shadow-lg w-full max-w-2xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-xl font-semibold text-yellow-200">Daily Goal</h2>
              <p className="text-2xl font-bold">{goal} kcal</p>
            </div>
            <div>
              <h2 className="text-xl font-semibold text-yellow-200">Remaining</h2>
              <p className={`text-2xl font-bold ${remaining < 0 ? "text-red-400" : "text-green-400"}`}>
                {remaining} kcal
              </p>
            </div>
          </div>

          {/* Meal Input */}
          <form onSubmit={addMeal} className="flex flex-col sm:flex-row gap-3 mb-6">
            <input
              type="text"
              value={mealName}
              onChange={(e) => setMealName(e.target.value)}
              placeholder="Meal name (e.g., Breakfast)"
              className="flex-1 p-2 rounded-lg text-black focus:outline-none"
            />
            <input
              type="number"
              value={mealCalories}
              onChange={(e) => setMealCalories(e.target.value)}
              placeholder="Calories"
              className="w-32 p-2 rounded-lg text-black focus:outline-none"
            />
            <button
              type="submit"
              className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg font-semibold text-white transition"
            >
              Add
            </button>
          </form>

          {/* Meal List */}
          {meals.length > 0 ? (
            <div className="space-y-3">
              {meals.map((m) => (
                <div
                  key={m.id}
                  className="flex justify-between items-center bg-white/10 rounded-lg px-4 py-3 shadow"
                >
                  <div>
                    <p className="text-lg font-medium">{m.name}</p>
                    <p className="text-sm text-gray-300">{m.calories} kcal</p>
                  </div>
                  <button
                    onClick={() => removeMeal(m.id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg transition"
                  >
                    ✖
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-300 text-center">No meals logged yet 🍳</p>
          )}
        </motion.div>
      ) : (
        <div className="text-center text-gray-300 mt-10">
          ⚠️ Please set your daily calories first in the{" "}
          <span className="text-yellow-300 font-semibold">Calorie Calculator</span>.
        </div>
      )}
    </div>
  );
};

export default CalorieTracker;
