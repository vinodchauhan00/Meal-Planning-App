import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [meals, setMeals] = useState([]);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const adminId = localStorage.getItem("userId");

  // 🧠 Load users and meals
  const fetchData = async () => {
    try {
      setError("");
      const userRes = await axios.post("http://localhost:5000/api/admin/users", { adminId });
      const mealRes = await axios.post("http://localhost:5000/api/admin/meals", { adminId });
      setUsers(userRes.data.users || []);
      setMeals(mealRes.data.meals || []);
    } catch (err) {
      console.error("Admin fetch error:", err);
      setError("❌ Failed to load data. Are you admin?");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // 🗑️ Delete user
  const deleteUser = async (userId) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;
    try {
      const res = await axios.post("http://localhost:5000/api/admin/users/delete", {
        adminId,
        userId,
      });
      setMessage(res.data.message);
      fetchData();
    } catch (err) {
      console.error("Delete user error:", err);
      setError("Failed to delete user");
    }
  };

  // 🗑️ Delete meal
  const deleteMeal = async (mealId) => {
    if (!window.confirm("Are you sure you want to delete this meal?")) return;
    try {
      const res = await axios.post("http://localhost:5000/api/admin/meals/delete", {
        adminId,
        mealId,
      });
      setMessage(res.data.message);
      fetchData();
    } catch (err) {
      console.error("Delete meal error:", err);
      setError("Failed to delete meal");
    }
  };

  return (
    <div className="min-h-screen text-white pt-20 px-4">
      <motion.h1
        className="text-4xl font-bold mb-6 text-center text-yellow-400"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
      >
        👑 Admin Dashboard
      </motion.h1>

      {error && <p className="text-red-400 text-center mb-4">{error}</p>}
      {message && <p className="text-green-400 text-center mb-4">{message}</p>}

      <div className="grid md:grid-cols-2 gap-8">
        {/* 👥 Users Section */}
        <div className="bg-white/20 p-5 rounded-xl backdrop-blur-md shadow-lg">
          <h2 className="text-2xl font-semibold mb-4 text-yellow-300">Users</h2>
          {users.length > 0 ? (
            <ul className="space-y-3">
              {users.map((u) => (
                <li
                  key={u._id}
                  className="flex justify-between items-center bg-black/30 px-4 py-2 rounded-lg"
                >
                  <div>
                    <p className="font-semibold">{u.name}</p>
                    <p className="text-sm text-gray-300">{u.email}</p>
                    {u.isAdmin && <span className="text-yellow-400 text-xs">Admin</span>}
                  </div>
                  {!u.isAdmin && (
                    <button
                      onClick={() => deleteUser(u._id)}
                      className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded-md text-sm font-semibold"
                    >
                      Delete
                    </button>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <p>No users found.</p>
          )}
        </div>

        {/* 🍛 Meals Section */}
        <div className="bg-white/20 p-5 rounded-xl backdrop-blur-md shadow-lg">
          <h2 className="text-2xl font-semibold mb-4 text-yellow-300">Meals</h2>
          {meals.length > 0 ? (
            <ul className="space-y-3">
              {meals.map((m) => (
                <li
                  key={m._id}
                  className="flex justify-between items-center bg-black/30 px-4 py-2 rounded-lg"
                >
                  <div>
                    <p className="font-semibold">{m.title}</p>
                    <p className="text-sm text-gray-300">{m.area}</p>
                  </div>
                  <button
                    onClick={() => deleteMeal(m._id)}
                    className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded-md text-sm font-semibold"
                  >
                    Delete
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p>No meals found.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
