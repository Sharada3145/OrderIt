import Stripe from "stripe";
import Cart from "../models/cartModel.js";
import Order from "../models/orderModel.js";
import catchAsyncErrors from "../middleware/catchAsyncErrors.js";
import ErrorHandler from "../utils/errorhandler.js";

const getStripe = () => {
  if (!process.env.STRIPE_SECRET_KEY) {
    throw new ErrorHandler("Stripe secret key is not configured", 500);
  }
  return new Stripe(process.env.STRIPE_SECRET_KEY);
};

export const createNewOrder = catchAsyncErrors(async (req, res, next) => {
  const stripe = getStripe();
  const { sessionId, deliveryInfo } = req.body;

  const session = await stripe.checkout.sessions.retrieve(sessionId);

  if (!session || session.payment_status !== "paid") {
    return next(new ErrorHandler("Payment is not completed", 400));
  }

  const cart = await Cart.findOne({ user: req.user._id }).populate("items.foodItem");

  if (!cart || !cart.items.length) {
    return next(new ErrorHandler("Cart is empty", 400));
  }

  const itemsPrice = cart.items.reduce(
    (sum, item) => sum + item.foodItem.price * item.quantity,
    0
  );
  const taxPrice = Number((itemsPrice * 0.05).toFixed(2));
  const deliveryCharge = itemsPrice > 30 ? 0 : 5;
  const finalTotal = Number((itemsPrice + taxPrice + deliveryCharge).toFixed(2));

  const orderItems = cart.items.map((item) => ({
    name: item.foodItem.name,
    quantity: item.quantity,
    image: item.foodItem.images?.[0]?.url || "",
    price: item.foodItem.price,
    fooditem: item.foodItem._id
  }));

  const order = await Order.create({
    deliveryInfo,
    restaurant: cart.restaurant,
    user: req.user._id,
    orderItems,
    paymentInfo: {
      id: session.payment_intent,
      status: session.payment_status
    },
    paidAt: Date.now(),
    itemsPrice,
    taxPrice,
    deliveryCharge,
    finalTotal
  });

  await cart.deleteOne();

  res.status(201).json({ success: true, order });
});

export const myOrders = catchAsyncErrors(async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort("-createdAt");
  res.status(200).json({ success: true, orders });
});

export const getSingleOrder = catchAsyncErrors(async (req, res, next) => {
  const order = await Order.findById(req.params.id)
    .populate("user", "name email")
    .populate("restaurant", "name address");

  if (!order) {
    return next(new ErrorHandler("Order not found", 404));
  }

  if (String(order.user._id) !== String(req.user._id) && req.user.role !== "admin") {
    return next(new ErrorHandler("Not authorized to access this order", 403));
  }

  res.status(200).json({ success: true, order });
});

export const getAllOrdersAdmin = catchAsyncErrors(async (req, res) => {
  const orders = await Order.find().sort("-createdAt");

  const totalAmount = orders.reduce((acc, order) => acc + order.finalTotal, 0);

  res.status(200).json({ success: true, orders, totalAmount });
});
