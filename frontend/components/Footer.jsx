import React from "react";

const Footer = () => {
  return (
    <footer className="bg-green-700 text-white py-4 text-center">
      <p>© {new Date().getFullYear()} Meal Planner. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
