import express from "express";
import {
  getStoreMenus,
  createMenu,
  deleteMenu,
  addItemToMenu
} from "../controllers/menuController.js";
import { authorizeRoles, protect } from "../middleware/auth.js";

const router = express.Router();

router.route("/:storeId/menus").get(getStoreMenus);
router.route("/").post(protect, authorizeRoles("admin"), createMenu);
router.route("/:menuId").delete(protect, authorizeRoles("admin"), deleteMenu);
router.route("/:menuId/addItem").patch(protect, authorizeRoles("admin"), addItemToMenu);

export default router;
