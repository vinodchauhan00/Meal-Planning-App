import React, { useState, useEffect } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import CalorieCalculator from "./CalorieCalculator";
import CalorieTracker from "./CalorieTracker";

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("favorites");
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  const userId = localStorage.getItem("userId");

  // 🔹 Fetch Favorites on Mount
  useEffect(() => {
    if (!userId) return;

    const fetchFavorites = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/favorites/${userId}`
        );
        setFavorites(res.data.favorites || []);
      } catch (err) {
        console.error("Error fetching favorites:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchFavorites();
  }, [userId]);

  // ❌ Remove Favorite Function
  const removeFavorite = async (mealId) => {
    if (!userId) return alert("Please login first!");

    try {
      const res = await axios.post("http://localhost:5000/api/favorites/remove", {
        userId,
        mealId,
      });

      // ✅ Update the UI after removing
      setFavorites(res.data.favorites || []);
      alert("❌ Removed from favorites!");
    } catch (error) {
      console.error("Error removing favorite:", error);
      alert("Error removing favorite!");
    }
  };

  if (!userId) {
    return (
      <div className="text-center text-white pt-20 text-lg">
        Please log in first 🔐
      </div>
    );
  }

  return (
    <div className="min-h-[90vh] flex flex-col items-center pt-12 text-white px-4">
      <motion.h1
        className="text-4xl font-bold text-yellow-300 mb-8"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
      >
        🧭 Your Dashboard
      </motion.h1>

      {/* 🔹 Tabs Navigation */}
      <div className="flex gap-6 mb-8 text-lg font-semibold">
        <button
          onClick={() => setActiveTab("favorites")}
          className={`px-4 py-2 rounded-lg transition ${
            activeTab === "favorites"
              ? "bg-yellow-400 text-black"
              : "bg-white/10 hover:bg-white/20"
          }`}
        >
          ⭐ Favorites
        </button>
        <button
          onClick={() => setActiveTab("calculator")}
          className={`px-4 py-2 rounded-lg transition ${
            activeTab === "calculator"
              ? "bg-yellow-400 text-black"
              : "bg-white/10 hover:bg-white/20"
          }`}
        >
          🔥 Calorie Calculator
        </button>
        <button
          onClick={() => setActiveTab("tracker")}
          className={`px-4 py-2 rounded-lg transition ${
            activeTab === "tracker"
              ? "bg-yellow-400 text-black"
              : "bg-white/10 hover:bg-white/20"
          }`}
        >
          🍽️ Calorie Tracker
        </button>
      </div>

      {/* 🔹 Active Tab Content */}
      <div className="w-full max-w-6xl">
        {activeTab === "favorites" && (
          <>
            {loading ? (
              <p className="text-gray-300 text-center">Loading favorites...</p>
            ) : favorites.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {favorites.map((meal) => (
                  <motion.div
                    key={meal.idMeal}
                    className="bg-white/20 p-4 rounded-xl shadow-lg hover:scale-105 transition"
                    whileHover={{ scale: 1.05 }}
                  >
                    <img
                      src={meal.strMealThumb}
                      alt={meal.strMeal}
                      className="w-full h-48 object-cover rounded-lg mb-3"
                    />
                    <h3 className="text-xl font-semibold mb-1">{meal.strMeal}</h3>
                    <p className="text-sm text-gray-200 mb-2">{meal.strArea}</p>
                    <button
                      onClick={() => removeFavorite(meal.idMeal)}
                      className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg text-white"
                    >
                      💔 Remove
                    </button>
                  </motion.div>
                ))}
              </div>
            ) : (
              <p className="text-gray-300 text-center">
                You haven’t saved any meals yet 🍛
              </p>
            )}
          </>
        )}

        {activeTab === "calculator" && <CalorieCalculator />}
        {activeTab === "tracker" && <CalorieTracker />}
      </div>
    </div>
  );
};

export default Dashboard;
