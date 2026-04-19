import mongoose from "mongoose";
import dotenv from "dotenv";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

import Restaurant from "../models/restaurantModel.js";
import FoodItem from "../models/foodItemModel.js";
import Menu from "../models/menuModel.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, "..", "config", "config.env") });

const restaurantsSeed = JSON.parse(
  fs.readFileSync(path.join(__dirname, "..", "data", "restaurants.json"), "utf-8")
);
const foodItemsSeed = JSON.parse(
  fs.readFileSync(path.join(__dirname, "..", "data", "foodItems.json"), "utf-8")
);

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.DB_URI);

    await Promise.all([
      Restaurant.deleteMany(),
      FoodItem.deleteMany(),
      Menu.deleteMany()
    ]);

    const restaurants = await Restaurant.insertMany(restaurantsSeed);

    for (const restaurant of restaurants) {
      const restaurantItems = foodItemsSeed.filter(
        (entry) => entry.restaurantName === restaurant.name
      );

      const menu = await Menu.create({
        restaurant: restaurant._id,
        menu: []
      });

      for (const entry of restaurantItems) {
        const createdItem = await FoodItem.create({
          ...entry.item,
          menu: menu._id,
          restaurant: restaurant._id
        });

        const existingCategory = menu.menu.find((cat) => cat.category === entry.category);

        if (existingCategory) {
          existingCategory.items.push(createdItem._id);
        } else {
          menu.menu.push({ category: entry.category, items: [createdItem._id] });
        }
      }

      await menu.save();
    }

    console.log("Database seeded successfully");
    process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedDatabase();
