import Restaurant from "../models/restaurantModel.js";
import APIFeatures from "../utils/apiFeatures.js";
import catchAsyncErrors from "../middleware/catchAsyncErrors.js";
import ErrorHandler from "../utils/errorhandler.js";

export const getAllRestaurants = catchAsyncErrors(async (req, res) => {
  const resultPerPage = Number(req.query.limit) || 8;
  const restaurantsCount = await Restaurant.countDocuments();

  const apiFeature = new APIFeatures(Restaurant.find(), req.query)
    .search()
    .filter()
    .sort()
    .pagination(resultPerPage);

  const restaurants = await apiFeature.query;

  res.status(200).json({
    success: true,
    restaurants,
    restaurantsCount,
    resultPerPage
  });
});

export const createRestaurant = catchAsyncErrors(async (req, res) => {
  const restaurant = await Restaurant.create(req.body);
  res.status(201).json({ success: true, restaurant });
});

export const getRestaurantDetails = catchAsyncErrors(async (req, res, next) => {
  const restaurant = await Restaurant.findById(req.params.storeId);

  if (!restaurant) {
    return next(new ErrorHandler("Restaurant not found", 404));
  }

  res.status(200).json({ success: true, restaurant });
});

export const deleteRestaurant = catchAsyncErrors(async (req, res, next) => {
  const restaurant = await Restaurant.findById(req.params.storeId);

  if (!restaurant) {
    return next(new ErrorHandler("Restaurant not found", 404));
  }

  await restaurant.deleteOne();
  res.status(200).json({ success: true, message: "Restaurant deleted" });
});
