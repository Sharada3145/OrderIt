import Menu from "../models/menuModel.js";
import FoodItem from "../models/foodItemModel.js";
import Restaurant from "../models/restaurantModel.js";
import catchAsyncErrors from "../middleware/catchAsyncErrors.js";
import ErrorHandler from "../utils/errorhandler.js";

export const getStoreMenus = catchAsyncErrors(async (req, res, next) => {
  const menu = await Menu.findOne({ restaurant: req.params.storeId }).populate({
    path: "menu.items",
    model: "FoodItem"
  });

  if (!menu) {
    return next(new ErrorHandler("Menu not found", 404));
  }

  res.status(200).json({ success: true, menu });
});

export const createMenu = catchAsyncErrors(async (req, res, next) => {
  const restaurant = await Restaurant.findById(req.body.restaurant);
  if (!restaurant) {
    return next(new ErrorHandler("Restaurant not found", 404));
  }

  const menu = await Menu.create({
    restaurant: req.body.restaurant,
    menu: req.body.menu || []
  });

  res.status(201).json({ success: true, menu });
});

export const deleteMenu = catchAsyncErrors(async (req, res, next) => {
  const menu = await Menu.findById(req.params.menuId);
  if (!menu) {
    return next(new ErrorHandler("Menu not found", 404));
  }

  await FoodItem.deleteMany({ menu: menu._id });
  await menu.deleteOne();

  res.status(200).json({ success: true, message: "Menu deleted" });
});

export const addItemToMenu = catchAsyncErrors(async (req, res, next) => {
  const { category, item } = req.body;
  const menu = await Menu.findById(req.params.menuId);

  if (!menu) {
    return next(new ErrorHandler("Menu not found", 404));
  }

  const foodItem = await FoodItem.create({
    ...item,
    restaurant: menu.restaurant,
    menu: menu._id
  });

  const existingCategory = menu.menu.find((entry) => entry.category === category);

  if (existingCategory) {
    existingCategory.items.push(foodItem._id);
  } else {
    menu.menu.push({ category, items: [foodItem._id] });
  }

  await menu.save();

  res.status(200).json({ success: true, menu, foodItem });
});
