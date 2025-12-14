import mongoose from "mongoose";
import dotenv from "dotenv";
import MealPost from "./models/MealPost.js";

dotenv.config();
await mongoose.connect(process.env.MONGO_URI);
console.log("✅ Connected to MongoDB");

// ✅ Vegetarian meals with required fields
const vegMeals = [
  {
    idMeal: "VEG001",
    title: "Paneer Butter Masala",
    area: "Indian",
    thumbnail: "https://www.themealdb.com/images/media/meals/uwxusv1487344500.jpg",
    instructions: "Cook paneer in butter with tomato gravy.",
    ingredients: [
      { name: "Paneer", measure: "200g" },
      { name: "Butter", measure: "2 tbsp" },
      { name: "Tomato", measure: "3 pcs" },
    ],
    author: { name: "Admin", id: null },
  },
  {
    idMeal: "VEG002",
    title: "Chole Masala",
    area: "Indian",
    thumbnail: "https://www.themealdb.com/images/media/meals/qtuwxu1468233098.jpg",
    instructions: "Cook chickpeas with onion-tomato gravy and spices.",
    ingredients: [
      { name: "Chickpeas", measure: "250g" },
      { name: "Onion", measure: "2 pcs" },
      { name: "Tomato", measure: "2 pcs" },
    ],
    author: { name: "Admin", id: null },
  },
  {
    idMeal: "VEG003",
    title: "Veg Pulao",
    area: "Indian",
    thumbnail: "https://www.themealdb.com/images/media/meals/1529444830.jpg",
    instructions: "Cook rice with vegetables and mild spices.",
    ingredients: [
      { name: "Rice", measure: "1 cup" },
      { name: "Mixed Vegetables", measure: "1 cup" },
    ],
    author: { name: "Admin", id: null },
  },
  {
    idMeal: "VEG004",
    title: "Aloo Gobi",
    area: "Indian",
    thumbnail: "https://www.themealdb.com/images/media/meals/ykwqta1487344829.jpg",
    instructions: "Cook potatoes and cauliflower with turmeric and masala.",
    ingredients: [
      { name: "Potato", measure: "2 pcs" },
      { name: "Cauliflower", measure: "1 cup" },
    ],
    author: { name: "Admin", id: null },
  },
  {
    idMeal: "VEG005",
    title: "Dal Tadka",
    area: "Indian",
    thumbnail: "https://www.themealdb.com/images/media/meals/xxtsvx1511814083.jpg",
    instructions: "Cook yellow lentils with spices and ghee tempering.",
    ingredients: [
      { name: "Toor Dal", measure: "1 cup" },
      { name: "Ghee", measure: "1 tbsp" },
    ],
    author: { name: "Admin", id: null },
  },
  {
    idMeal: "VEG006",
    title: "Vegetable Biryani",
    area: "Indian",
    thumbnail: "https://www.themealdb.com/images/media/meals/xvsurr1511719182.jpg",
    instructions: "Cook rice with mixed vegetables and biryani spices.",
    ingredients: [
      { name: "Rice", measure: "1 cup" },
      { name: "Mixed Vegetables", measure: "1 cup" },
    ],
    author: { name: "Admin", id: null },
  },
  {
    idMeal: "VEG007",
    title: "Palak Paneer",
    area: "Indian",
    thumbnail: "https://www.themealdb.com/images/media/meals/ssvwuv1511555915.jpg",
    instructions: "Paneer cubes cooked in spinach puree and mild spices.",
    ingredients: [
      { name: "Spinach", measure: "2 cups" },
      { name: "Paneer", measure: "200g" },
    ],
    author: { name: "Admin", id: null },
  },
  {
    idMeal: "VEG008",
    title: "Rajma Curry",
    area: "Indian",
    thumbnail: "https://www.themealdb.com/images/media/meals/vvpxwy1439907208.jpg",
    instructions: "Red kidney beans cooked in spicy onion-tomato curry.",
    ingredients: [
      { name: "Rajma", measure: "1 cup" },
      { name: "Onion", measure: "2 pcs" },
    ],
    author: { name: "Admin", id: null },
  },
  {
    idMeal: "VEG009",
    title: "Mix Veg Curry",
    area: "Indian",
    thumbnail: "https://www.themealdb.com/images/media/meals/urzj1d1587670726.jpg",
    instructions: "Cook assorted vegetables in rich curry sauce.",
    ingredients: [
      { name: "Mixed Vegetables", measure: "1.5 cups" },
      { name: "Cream", measure: "1/4 cup" },
    ],
    author: { name: "Admin", id: null },
  },
  {
    idMeal: "VEG010",
    title: "Kadai Paneer",
    area: "Indian",
    thumbnail: "https://www.themealdb.com/images/media/meals/wuxrtu1483564410.jpg",
    instructions: "Paneer cooked with capsicum and onion in kadai masala.",
    ingredients: [
      { name: "Paneer", measure: "200g" },
      { name: "Capsicum", measure: "1 pc" },
    ],
    author: { name: "Admin", id: null },
  },
];

await MealPost.insertMany(vegMeals);
console.log("✅ 10 Vegetarian Dishes Added Successfully!");
mongoose.connection.close();
