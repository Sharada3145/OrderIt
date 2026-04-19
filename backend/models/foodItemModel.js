import mongoose from "mongoose";

const foodItemReviewSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    },
    name: {
      type: String,
      required: true
    },
    rating: {
      type: Number,
      required: true
    },
    comment: {
      type: String,
      required: true
    }
  },
  { _id: false }
);

const foodItemSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Please enter food item name"],
      trim: true
    },
    price: {
      type: Number,
      required: [true, "Please provide price"]
    },
    description: {
      type: String,
      required: [true, "Please provide description"]
    },
    isVeg: {
      type: Boolean,
      default: false
    },
    ratings: {
      type: Number,
      default: 0
    },
    images: [
      {
        public_id: { type: String, required: true },
        url: { type: String, required: true }
      }
    ],
    menu: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Menu"
    },
    stock: {
      type: Number,
      required: [true, "Please provide stock"],
      default: 1
    },
    restaurant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Restaurant",
      required: true
    },
    numOfReviews: {
      type: Number,
      default: 0
    },
    reviews: [foodItemReviewSchema]
  },
  { timestamps: true }
);

const FoodItem = mongoose.model("FoodItem", foodItemSchema);

export default FoodItem;
