import jwt from "jsonwebtoken";
import User from "../models/userModel.js";
import catchAsyncErrors from "./catchAsyncErrors.js";
import ErrorHandler from "../utils/errorhandler.js";

export const protect = catchAsyncErrors(async (req, res, next) => {
  let token;

  if (req.cookies.token) {
    token = req.cookies.token;
  } else if (req.headers.authorization?.startsWith("Bearer ")) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) {
    return next(new ErrorHandler("Please login to access this resource", 401));
  }

  const decodedData = jwt.verify(token, process.env.JWT_SECRET);
  const user = await User.findById(decodedData.id);

  if (!user) {
    return next(new ErrorHandler("User no longer exists", 401));
  }

  if (user.changedPasswordAfter(decodedData.iat)) {
    return next(new ErrorHandler("Password was changed recently. Please login again", 401));
  }

  req.user = user;
  next();
});

export const authorizeRoles = (...roles) => (req, res, next) => {
  if (!roles.includes(req.user.role)) {
    return next(new ErrorHandler(`Role: ${req.user.role} is not allowed`, 403));
  }
  next();
};
