import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const RecipePage = () => {
  const [query, setQuery] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("All");
  const [trending, setTrending] = useState([]); // 🌟 new state
  const navigate = useNavigate();

  const userId = localStorage.getItem("userId");

  // 🔹 Load favorites
  useEffect(() => {
    if (!userId) return;
    axios
      .get(`http://localhost:5000/api/favorites/${userId}`)
      .then((res) => setFavorites(res.data.favorites || []))
      .catch(() => console.log("⚠️ Could not load favorites"));
  }, [userId]);

  // 🌟 Load Trending Meals (North + South mix)
  useEffect(() => {
    const fetchTrending = async () => {
      try {
        const trendingItems = [
          "biryani",
          "butter chicken",
          "paneer tikka",
          "idli",
          "masala dosa",
          "pav bhaji",
          "samosa",
          "fish curry",
          "veg pulao",
          "uttapam",
        ];
        let allMeals = [];

        for (const name of trendingItems) {
          const res = await fetch(
            `https://www.themealdb.com/api/json/v1/1/search.php?s=${name}`
          );
          const data = await res.json();
          if (data.meals) allMeals = [...allMeals, ...data.meals];
        }

        setTrending(allMeals.slice(0, 8)); // top 8 for better view
      } catch (err) {
        console.error("Trending load error:", err);
      }
    };

    fetchTrending();
  }, []);

  // 🍛 Auto-load meals by category
  useEffect(() => {
    const fetchMeals = async () => {
      try {
        setLoading(true);
        let categoryList = [];

        switch (activeCategory) {
          case "Veg":
            categoryList = ["paneer", "dal", "vegetarian", "palak", "sabzi", "chole"];
            break;
          case "Non-Veg":
            categoryList = ["chicken", "mutton", "fish", "egg", "biryani"];
            break;
          case "Dessert":
            categoryList = ["gulab jamun", "kheer", "halwa", "jalebi", "rasgulla"];
            break;
          case "Snacks":
            categoryList = ["samosa", "pakora", "roll", "cutlet", "kachori"];
            break;
          case "South Indian":
            categoryList = [
              "idli",
              "masala dosa",
              "uttapam",
              "pongal",
              "vada",
              "sambar",
              "lemon rice",
            ];
            break;
          case "All":
          default:
            categoryList = [
              "biryani",
              "chicken",
              "paneer",
              "dal",
              "idli",
              "samosa",
              "kheer",
              "dosa",
            ];
            break;
        }

        let allMeals = [];
        for (const category of categoryList) {
          const res = await fetch(
            `https://www.themealdb.com/api/json/v1/1/search.php?s=${category}`
          );
          const data = await res.json();
          if (data.meals) allMeals = [...allMeals, ...data.meals];
        }

        // Filter for Indian or Asian dishes
        const filteredMeals = allMeals.filter(
          (meal) =>
            meal.strArea === "Indian" ||
            meal.strArea === "Asian" ||
            meal.strCategory === "Vegetarian"
        );

        // Remove duplicates
        const uniqueMeals = Array.from(new Map(filteredMeals.map((m) => [m.idMeal, m])).values());
        setRecipes(uniqueMeals.slice(0, 12));
      } catch (err) {
        console.error("Meal fetch error:", err);
        setError("⚠️ Failed to load meals");
      } finally {
        setLoading(false);
      }
    };

    fetchMeals();
  }, [activeCategory]);

  // 🔍 Search Meals
  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    try {
      setError("");
      setMessage("");
      setLoading(true);
      const res = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`
      );
      const data = await res.json();
      setRecipes(data.meals || []);
      if (!data.meals) setError("⚠️ No meals found. Try another search.");
    } catch (err) {
      console.error(err);
      setError("API Error — Try again later!");
    } finally {
      setLoading(false);
    }
  };

  // ❤️ Add Favorite
  const addFavorite = async (meal) => {
    if (!userId) return alert("Please login first!");
    try {
      const res = await axios.post("http://localhost:5000/api/favorites/add", {
        userId,
        meal: {
          idMeal: meal.idMeal,
          strMeal: meal.strMeal,
          strMealThumb: meal.strMealThumb,
          strArea: meal.strArea,
        },
      });
      setFavorites(res.data.favorites || []);
      setMessage("✅ Added to favorites!");
    } catch (err) {
      console.error("Error adding favorite:", err);
      alert(err.response?.data?.error || "Error adding favorite!");
    }
  };

  // 💔 Remove Favorite
  const removeFavorite = async (mealId) => {
    if (!userId) return alert("Please login first!");
    try {
      const res = await axios.post("http://localhost:5000/api/favorites/remove", {
        userId,
        mealId,
      });
      setFavorites(res.data.favorites || []);
      setMessage("❌ Removed from favorites!");
    } catch (err) {
      console.error("Error removing favorite:", err);
      alert(err.response?.data?.error || "Error removing favorite!");
    }
  };

  // 🍽️ Open meal details
  const handleOpenMeal = (mealId) => {
    navigate(`/meals/${mealId}`);
  };

  return (
    <div className="flex flex-col justify-start items-center min-h-[90vh] text-white text-center px-4 pt-16">
      <motion.h1
        className="text-4xl font-bold mb-4 text-yellow-300 drop-shadow-md"
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Explore  Meals 🍛
      </motion.h1>

      

      {/* 🟢 Category Filters */}
      <div className="flex flex-wrap justify-center gap-3 mb-6">
        {["All", "Veg", "Non-Veg", "Dessert", "Snacks", "South Indian"].map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-5 py-2 rounded-full text-sm font-semibold transition ${
              activeCategory === cat
                ? "bg-yellow-400 text-black"
                : "bg-white/20 hover:bg-white/30 text-white"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* 🔍 Search Bar */}
      <motion.form
        onSubmit={handleSearch}
        className="flex flex-col sm:flex-row gap-4 justify-center mb-6"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <input
          type="text"
          placeholder="Search meal (e.g., dosa, biryani, paneer)..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full sm:w-64 px-4 py-2 rounded-lg text-black focus:outline-none shadow-md"
        />
        <button
          type="submit"
          className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-6 py-2 rounded-lg shadow-md transition"
        >
          Search
        </button>
      </motion.form>

      {message && <p className="text-green-300 mb-3">{message}</p>}
      {error && <p className="text-red-300 mb-3">{error}</p>}
      {loading && <p className="text-gray-200 mb-3">Loading delicious meals...</p>}

      {/* 🍽️ Meals Grid */}
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 w-full max-w-6xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        {recipes.length > 0 ? (
          recipes.map((meal) => {
            const isFav = favorites.some((f) => f.idMeal === meal.idMeal);
            return (
              <motion.div
                key={meal.idMeal}
                className="bg-white/20 text-white rounded-xl p-4 shadow-lg hover:scale-105 transition"
                whileHover={{ scale: 1.05 }}
              >
                <div onClick={() => handleOpenMeal(meal.idMeal)} className="cursor-pointer">
                  <img
                    src={meal.strMealThumb}
                    alt={meal.strMeal}
                    className="w-full h-48 object-cover rounded-lg mb-3"
                  />
                  <h3 className="text-xl font-semibold mb-2">{meal.strMeal}</h3>
                  <p className="text-sm text-gray-200">{meal.strArea} Dish</p>
                </div>

                {isFav ? (
                  <button
                    onClick={() => removeFavorite(meal.idMeal)}
                    className="mt-3 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
                  >
                    💔 Remove Favorite
                  </button>
                ) : (
                  <button
                    onClick={() => addFavorite(meal)}
                    className="mt-3 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition"
                  >
                    ❤️ Add to Favorite
                  </button>
                )}
              </motion.div>
            );
          })
        ) : (
          !loading && <p className="text-gray-200 text-lg">No meals found 🍴</p>
        )}
      </motion.div>
    </div>
  );
};

export default RecipePage;
