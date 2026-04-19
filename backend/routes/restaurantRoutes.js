import express from "express";
import {
  getAllRestaurants,
  createRestaurant,
  getRestaurantDetails,
  deleteRestaurant
} from "../controllers/restaurantController.js";
import { authorizeRoles, protect } from "../middleware/auth.js";

const router = express.Router();

router
  .route("/")
  .get(getAllRestaurants)
  .post(protect, authorizeRoles("admin"), createRestaurant);

router
  .route("/:storeId")
  .get(getRestaurantDetails)
  .delete(protect, authorizeRoles("admin"), deleteRestaurant);

export default router;
