import Stripe from "stripe";
import catchAsyncErrors from "../middleware/catchAsyncErrors.js";
import ErrorHandler from "../utils/errorhandler.js";
import Cart from "../models/cartModel.js";

const getStripe = () => {
  if (!process.env.STRIPE_SECRET_KEY) {
    throw new ErrorHandler("Stripe secret key is not configured", 500);
  }
  return new Stripe(process.env.STRIPE_SECRET_KEY);
};

export const processPayment = catchAsyncErrors(async (req, res, next) => {
  const stripe = getStripe();
  const cart = await Cart.findOne({ user: req.user._id }).populate("items.foodItem");

  if (!cart || !cart.items.length) {
    return next(new ErrorHandler("Cart is empty", 400));
  }

  const line_items = cart.items.map((item) => ({
    price_data: {
      currency: "usd",
      product_data: {
        name: item.foodItem.name,
        images: [item.foodItem.images?.[0]?.url || "https://placehold.co/400x400"]
      },
      unit_amount: Math.round(item.foodItem.price * 100)
    },
    quantity: item.quantity
  }));

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    line_items,
    mode: "payment",
    success_url: `${process.env.FRONTEND_URL}/order/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.FRONTEND_URL}/cart`
  });

  res.status(200).json({ success: true, url: session.url, id: session.id });
});

export const sendStripeApiKey = catchAsyncErrors(async (req, res) => {
  res.status(200).json({ stripeApiKey: process.env.STRIPE_API_KEY });
});
