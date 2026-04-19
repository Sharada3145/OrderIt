import express from "express";
import {
  createNewOrder,
  myOrders,
  getSingleOrder,
  getAllOrdersAdmin
} from "../controllers/orderController.js";
import { authorizeRoles, protect } from "../middleware/auth.js";

const router = express.Router();

router.route("/new").post(protect, createNewOrder);
router.route("/me/myOrders").get(protect, myOrders);
router.route("/admin/orders").get(protect, authorizeRoles("admin"), getAllOrdersAdmin);
router.route("/:id").get(protect, getSingleOrder);

export default router;
