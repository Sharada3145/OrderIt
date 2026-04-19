const sendToken = (user, statusCode, res) => {
  const token = user.getJWTToken();

  const options = {
    expires: new Date(
      Date.now() + Number(process.env.COOKIE_EXPIRE || 7) * 24 * 60 * 60 * 1000
    ),
    httpOnly: true,
    sameSite: "lax"
  };

  if (process.env.NODE_ENV === "PRODUCTION") {
    options.secure = true;
    options.sameSite = "none";
  }

  res.status(statusCode).cookie("token", token, options).json({
    success: true,
    token,
    user
  });
};

export default sendToken;
