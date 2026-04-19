import mongoose from "mongoose";

const menuCategorySchema = new mongoose.Schema(
  {
    category: {
      type: String,
      required: true
    },
    items: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "FoodItem"
      }
    ]
  },
  { _id: false }
);

const menuSchema = new mongoose.Schema(
  {
    menu: [menuCategorySchema],
    restaurant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Restaurant",
      required: true,
      unique: true
    }
  },
  { timestamps: true }
);

const Menu = mongoose.model("Menu", menuSchema);

export default Menu;
