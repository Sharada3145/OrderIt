import express from "express";
import {
  signupUser,
  loginUser,
  logoutUser,
  forgotPassword,
  resetPassword,
  getUserDetails,
  updatePassword,
  updateProfile
} from "../controllers/userController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.route("/signup").post(signupUser);
router.route("/login").post(loginUser);
router.route("/logout").get(logoutUser);

router.route("/forgetPassword").post(forgotPassword);
router.route("/resetPassword/:token").patch(resetPassword);

router.route("/me").get(protect, getUserDetails);
router.route("/password/update").put(protect, updatePassword);
router.route("/me/update").put(protect, updateProfile);

export default router;
