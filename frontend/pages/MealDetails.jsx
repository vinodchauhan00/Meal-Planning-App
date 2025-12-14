// src/pages/MealDetails.jsx

import React, { useState, useEffect, useRef } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";

// 🕒 Time ago helper
const timeAgo = (timestamp) => {
  const diff = Math.floor((Date.now() - new Date(timestamp)) / 1000);
  if (diff < 60) return `${diff}s ago`;
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
};

const MealDetails = () => {
  const { id } = useParams();
  const [meal, setMeal] = useState(null);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const userId = localStorage.getItem("userId");
  const userName = localStorage.getItem("userName");
  const commentEndRef = useRef(null);

  // 🔹 Fetch meal details (backend → API fallback)
  useEffect(() => {
    const fetchMeal = async () => {
      try {
        setLoading(true);
        setError("");

        // 1️⃣ Try backend first
        const backendRes = await axios.get(
          `http://localhost:5000/api/meals/${id}`
        );
        if (backendRes.data?.meal) {
          setMeal(backendRes.data.meal);
        } else {
          throw new Error("Meal not found in backend");
        }
      } catch (err) {
        console.warn("⚠️ Backend meal not found, fetching from API...");
        try {
          const apiRes = await fetch(
            `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
          );
          const data = await apiRes.json();

          if (data.meals && data.meals.length > 0) {
            const m = data.meals[0];
            const ingredients = [];

            for (let i = 1; i <= 20; i++) {
              const name = m[`strIngredient${i}`];
              const measure = m[`strMeasure${i}`];
              if (name) ingredients.push({ name, measure });
            }

            setMeal({
              idMeal: id,
              title: m.strMeal,
              thumbnail: m.strMealThumb,
              area: m.strArea,
              instructions: m.strInstructions,
              ingredients,
              comments: [],
            });
          } else {
            setError("⚠️ Meal not found in API");
          }
        } catch (apiErr) {
          console.error("API fetch failed:", apiErr);
          setError("⚠️ Failed to load meal details");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchMeal();
  }, [id]);

  // 💬 Add comment
  const handleComment = async (e) => {
    e.preventDefault();
    if (!comment.trim()) return alert("Please write a comment!");
    if (!userId || !userName) return alert("Please login first!");
    if (!meal) return alert("Meal not loaded yet!");

    try {
      // ✅ Ensure meal exists in backend
      let mealId = meal._id;
      if (!mealId) {
        const saveRes = await axios.post(
          "http://localhost:5000/api/meals/add",
          {
            userId,
            idMeal: meal.idMeal || id,
            title: meal.title,
            thumbnail: meal.thumbnail,
            area: meal.area,
            instructions: meal.instructions,
            ingredients: meal.ingredients,
          }
        );
        mealId = saveRes.data.meal._id;
      }

      // ✅ Add comment
      const res = await axios.post(
        `http://localhost:5000/api/meals/${mealId}/comment`,
        {
          authorId: userId,
          authorName: userName,
          text: comment,
        }
      );

      setMeal((prev) => ({
        ...prev,
        _id: mealId,
        comments: res.data.comments || prev.comments,
      }));

      setComment("");
      setTimeout(
        () =>
          commentEndRef.current?.scrollIntoView({
            behavior: "smooth",
          }),
        200
      );
    } catch (err) {
      console.error("❌ Error adding comment:", err);
      alert("Error posting comment!");
    }
  };

  if (loading)
    return <p className="text-center text-gray-300 mt-20">Loading meal...</p>;
  if (error)
    return <p className="text-center text-red-400 mt-20">{error}</p>;
  if (!meal)
    return <p className="text-center text-gray-300 mt-20">Meal not found!</p>;

  return (
    <div className="min-h-screen text-white flex flex-col items-center pt-20 px-4">
      <motion.div
        className="bg-white/20 p-6 rounded-2xl shadow-lg w-full max-w-3xl backdrop-blur-sm"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* 🍛 Meal Info */}
        <img
          src={meal.thumbnail}
          alt={meal.title}
          className="w-full h-72 object-cover rounded-xl mb-5"
        />
        <h1 className="text-3xl font-bold mb-2 text-yellow-300">
          {meal.title}
        </h1>
        <p className="text-gray-200 italic mb-3">{meal.area} Dish</p>

        <p className="text-gray-100 leading-relaxed mb-6 whitespace-pre-line">
          {meal.instructions?.trim() || "No instructions available."}
        </p>

        {/* 🧂 Ingredients */}
        <h2 className="text-2xl font-semibold text-yellow-300 mb-3">
          🧂 Ingredients
        </h2>
        <ul className="list-disc list-inside text-gray-200 mb-6">
          {meal.ingredients && meal.ingredients.length > 0 ? (
            meal.ingredients.map((ing, idx) => (
              <li key={idx}>
                {ing.name} - {ing.measure}
              </li>
            ))
          ) : (
            <li>No ingredients listed</li>
          )}
        </ul>

        {/* 💬 Comments */}
        <h2 className="text-2xl font-semibold text-yellow-300 mb-3">
          💭 Comments
        </h2>
        <div className="space-y-3 mb-5 max-h-64 overflow-y-auto pr-2">
          {meal.comments && meal.comments.length > 0 ? (
            meal.comments.map((c, i) => (
              <div
                key={i}
                className="bg-black/30 p-3 rounded-lg border border-white/10"
              >
                <div className="flex justify-between items-center mb-1">
                  <p className="text-yellow-200 font-semibold">
                    {c.authorName}
                  </p>
                  <p className="text-xs text-gray-400">
                    {c.createdAt ? timeAgo(c.createdAt) : "just now"}
                  </p>
                </div>
                <p className="text-gray-100">{c.text}</p>
              </div>
            ))
          ) : (
            <p className="text-gray-300">No comments yet.</p>
          )}
          <div ref={commentEndRef} />
        </div>

        {/* ✏️ Add Comment */}
        <form onSubmit={handleComment} className="flex gap-2">
          <input
            type="text"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Write a comment..."
            className="flex-1 px-4 py-2 rounded-lg text-black focus:outline-none"
          />
          <button
            type="submit"
            className="bg-yellow-400 hover:bg-yellow-500 text-black px-4 py-2 rounded-lg font-semibold"
          >
            Post
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default MealDetails;
