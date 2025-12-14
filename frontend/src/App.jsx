import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import RecipePage from "../pages/RecipePage";
import Login from "../pages/Login";
import Signup from "../pages/Signup";
import About from "../pages/About";
import Contact from "../pages/Contact";
import Dashboard from "../pages/Dashboard";
import CalorieCalculator from "../pages/CalorieCalculator";
import MealDetails from "../pages/MealDetails";
import AdminDashboard from "../pages/AdminDashboard"; // ✅ Admin Dashboard added

function App() {
  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      {/* 🌿 Full Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center animate-fade-in"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1600&q=80')",
        }}
      ></div>

      {/* 🌑 Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* 🌟 Foreground */}
      <div className="relative z-10 flex flex-col min-h-screen">
        {/* 🧭 Navbar */}
        <Navbar />

        {/* 🧩 Routes */}
        <main className="flex-1 bg-white/20 backdrop-blur-[2px] p-4 sm:p-8">
          <Routes>
            <Route path="/" element={<RecipePage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/calories" element={<CalorieCalculator />} />
            <Route path="/meals/:id" element={<MealDetails />} />
            <Route path="/admin/dashboard" element={<AdminDashboard />} /> {/* 👑 Admin Dashboard */}
          </Routes>
        </main>

        {/* 🦶 Footer */}
        <Footer />
      </div>
    </div>
  );
}

export default App;
