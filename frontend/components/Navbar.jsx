// src/components/Navbar.jsx

import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [userName, setUserName] = useState("");
  const navigate = useNavigate();

  // ✅ Function to sync login state from localStorage
  const checkLoginStatus = () => {
    const storedUser = localStorage.getItem("userName");
    const adminStatus = localStorage.getItem("isAdmin");

    if (storedUser) {
      setIsLoggedIn(true);
      setUserName(storedUser);
      setIsAdmin(adminStatus === "true");
    } else {
      setIsLoggedIn(false);
      setUserName("");
      setIsAdmin(false);
    }
  };

  useEffect(() => {
    checkLoginStatus();

    // ✅ Listen for manual storage updates
    window.addEventListener("storage", checkLoginStatus);
    return () => window.removeEventListener("storage", checkLoginStatus);
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    window.dispatchEvent(new Event("storage"));
    navigate("/login");
  };

  return (
    <nav className="bg-black/60 backdrop-blur-md text-white px-10 py-4 flex justify-between items-center shadow-md border-b border-white/10">
      {/* 🍴 Logo */}
      <h1
        onClick={() => navigate("/")}
        className="text-2xl font-bold text-yellow-400 cursor-pointer hover:text-yellow-300 transition-all duration-300"
      >
        🍴 Meal Planner
      </h1>

      {/* 🔗 Links */}
      <div className="flex gap-8 items-center text-lg">
        <Link to="/" className="hover:text-yellow-400 transition-all">
          Home
        </Link>
        <Link to="/about" className="hover:text-yellow-400 transition-all">
          About
        </Link>
        <Link to="/contact" className="hover:text-yellow-400 transition-all">
          Contact
        </Link>

        {isLoggedIn && (
          <Link to="/dashboard" className="hover:text-yellow-400 transition-all">
            Dashboard
          </Link>
        )}

        {isAdmin && (
          <Link
            to="/admin/dashboard"
            className="text-yellow-300 font-semibold hover:text-yellow-400 transition-all"
          >
            Admin Panel
          </Link>
        )}
      </div>

      {/* 🔘 Auth Buttons */}
      <div className="flex items-center gap-4">
        {isLoggedIn ? (
          <>
            <span className="text-sm text-gray-300 italic">
              Hi,{" "}
              <span className="text-yellow-300 font-medium">
                {userName || "User"}
              </span>
            </span>
            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg shadow-md transition-all duration-300"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link
              to="/login"
              className="bg-yellow-400 hover:bg-yellow-500 text-black px-4 py-2 rounded-lg font-medium shadow-md transition-all duration-300"
            >
              Login
            </Link>
            <Link
              to="/signup"
              className="border border-yellow-400 text-yellow-300 hover:bg-yellow-400 hover:text-black px-4 py-2 rounded-lg font-medium transition-all duration-300"
            >
              Signup
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
