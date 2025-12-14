import React from "react";

const About = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-green-50 px-6">
      <div className="bg-white shadow-lg rounded-2xl p-8 max-w-2xl text-center">
        <h2 className="text-3xl font-bold text-green-600 mb-4">About Meal Planner</h2>
        <p className="text-gray-700 leading-relaxed">
          🥗 <b>Meal Planner</b> is your smart companion for planning healthy and balanced meals.
          Our goal is to help students and professionals save time, reduce food waste, 
          and maintain a nutritious lifestyle with easy-to-follow recipes and daily meal ideas.
        </p>

        <p className="text-gray-700 mt-4 leading-relaxed">
          This website was created as a college project by <b>Vinod</b> to demonstrate
          full-stack development using <b>React</b>, <b>Tailwind CSS</b>, <b>Node.js</b>, 
          and <b>MongoDB</b>.
        </p>
      </div>
    </div>
  );
};

export default About;
