import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const MealList = () => {
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMeals = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/meals");
        setMeals(res.data.meals || []);
      } catch (err) {
        console.error("Error fetching meals:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchMeals();
  }, []);

  return (
    <div className="min-h-[90vh] text-white px-4 pt-16">
      <motion.h1
        className="text-4xl font-bold text-yellow-300 text-center mb-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        🥗 Community Meal Posts
      </motion.h1>

      {loading ? (
        <p className="text-center text-gray-300">Loading meals...</p>
      ) : meals.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {meals.map((meal) => (
            <motion.div
              key={meal._id}
              className="bg-white/20 p-4 rounded-xl shadow-lg hover:scale-105 transition cursor-pointer"
              whileHover={{ scale: 1.05 }}
              onClick={() => navigate(`/meals/${meal._id}`)} // navigate to single meal page
            >
              <img
                src={meal.thumbnail}
                alt={meal.title}
                className="w-full h-48 object-cover rounded-lg mb-3"
              />
              <h3 className="text-xl font-semibold mb-1">{meal.title}</h3>
              <p className="text-sm text-gray-200">{meal.area}</p>
              <p className="text-yellow-300 font-semibold mt-1">
                🔥 {meal.calories || "N/A"} kcal
              </p>
            </motion.div>
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-300">No meal posts yet 😢</p>
      )}
    </div>
  );
};

export default MealList;
