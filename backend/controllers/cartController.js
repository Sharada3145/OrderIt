import Cart from "../models/cartModel.js";
import FoodItem from "../models/foodItemModel.js";
import catchAsyncErrors from "../middleware/catchAsyncErrors.js";
import ErrorHandler from "../utils/errorhandler.js";

export const addToCart = catchAsyncErrors(async (req, res, next) => {
  const { foodItemId, quantity } = req.body;

  const foodItem = await FoodItem.findById(foodItemId);
  if (!foodItem) {
    return next(new ErrorHandler("Food item not found", 404));
  }

  let cart = await Cart.findOne({ user: req.user._id });

  if (!cart) {
    cart = await Cart.create({
      user: req.user._id,
      restaurant: foodItem.restaurant,
      items: [{ foodItem: foodItemId, quantity: quantity || 1 }]
    });
  } else {
    if (String(cart.restaurant) !== String(foodItem.restaurant)) {
      return next(
        new ErrorHandler("Cart can only contain items from one restaurant at a time", 400)
      );
    }

    const existingItem = cart.items.find(
      (item) => String(item.foodItem) === String(foodItemId)
    );

    if (existingItem) {
      existingItem.quantity += quantity || 1;
    } else {
      cart.items.push({ foodItem: foodItemId, quantity: quantity || 1 });
    }

    await cart.save();
  }

  const populatedCart = await Cart.findById(cart._id)
    .populate("restaurant")
    .populate("items.foodItem");

  res.status(200).json({ success: true, cart: populatedCart });
});

export const updateCartItem = catchAsyncErrors(async (req, res, next) => {
  const { foodItemId, quantity } = req.body;

  const cart = await Cart.findOne({ user: req.user._id });
  if (!cart) {
    return next(new ErrorHandler("Cart not found", 404));
  }

  const cartItem = cart.items.find((item) => String(item.foodItem) === String(foodItemId));
  if (!cartItem) {
    return next(new ErrorHandler("Cart item not found", 404));
  }

  cartItem.quantity = Math.max(1, Number(quantity));
  await cart.save();

  const populatedCart = await Cart.findById(cart._id)
    .populate("restaurant")
    .populate("items.foodItem");

  res.status(200).json({ success: true, cart: populatedCart });
});

export const deleteCartItem = catchAsyncErrors(async (req, res, next) => {
  const { foodItemId } = req.body;
  const cart = await Cart.findOne({ user: req.user._id });

  if (!cart) {
    return next(new ErrorHandler("Cart not found", 404));
  }

  cart.items = cart.items.filter((item) => String(item.foodItem) !== String(foodItemId));

  if (!cart.items.length) {
    await cart.deleteOne();
    return res.status(200).json({ success: true, cart: null });
  }

  await cart.save();

  const populatedCart = await Cart.findById(cart._id)
    .populate("restaurant")
    .populate("items.foodItem");

  res.status(200).json({ success: true, cart: populatedCart });
});

export const getCart = catchAsyncErrors(async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id })
    .populate("restaurant")
    .populate("items.foodItem");

  res.status(200).json({ success: true, cart });
});

export const clearCart = catchAsyncErrors(async (req, res, next) => {
  const cart = await Cart.findOne({ user: req.user._id });

  if (!cart) {
    return res.status(200).json({ success: true, cart: null });
  }

  await cart.deleteOne();
  res.status(200).json({ success: true, cart: null });
});
