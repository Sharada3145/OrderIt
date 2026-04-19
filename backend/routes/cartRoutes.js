import express from "express";
import {
  addToCart,
  updateCartItem,
  deleteCartItem,
  getCart,
  clearCart
} from "../controllers/cartController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.route("/add-to-cart").post(protect, addToCart);
router.route("/update-cart-item").post(protect, updateCartItem);
router.route("/delete-cart-item").delete(protect, deleteCartItem);
router.route("/get-cart").get(protect, getCart);
router.route("/clear-cart").delete(protect, clearCart);

export default router;
