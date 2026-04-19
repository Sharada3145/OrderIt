import mongoose from "mongoose";
import FoodItem from "./foodItemModel.js";

const orderSchema = new mongoose.Schema(
  {
    deliveryInfo: {
      address: { type: String, required: true },
      city: { type: String, required: true },
      phoneNo: { type: String, required: true },
      postalCode: { type: String, required: true },
      country: { type: String, required: true }
    },
    restaurant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Restaurant",
      required: true
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    orderItems: [
      {
        name: { type: String, required: true },
        quantity: { type: Number, required: true },
        image: { type: String, required: true },
        price: { type: Number, required: true },
        fooditem: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "FoodItem",
          required: true
        }
      }
    ],
    paymentInfo: {
      id: { type: String },
      status: { type: String }
    },
    itemsPrice: {
      type: Number,
      required: true,
      default: 0
    },
    taxPrice: {
      type: Number,
      required: true,
      default: 0
    },
    deliveryCharge: {
      type: Number,
      required: true,
      default: 0
    },
    finalTotal: {
      type: Number,
      required: true,
      default: 0
    },
    orderStatus: {
      type: String,
      required: true,
      default: "Processing"
    },
    paidAt: Date,
    deliveredAt: Date
  },
  { timestamps: true }
);

orderSchema.pre("save", async function (next) {
  if (!this.isNew) {
    return next();
  }

  for (const item of this.orderItems) {
    await FoodItem.findByIdAndUpdate(item.fooditem, {
      $inc: { stock: -item.quantity }
    });
  }

  next();
});

const Order = mongoose.model("Order", orderSchema);

export default Order;
