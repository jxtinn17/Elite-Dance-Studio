const express = require("express");
const router = express.Router();
const User = require("../models/User");
const { auth } = require("../middleware/auth.middleware");
const { calculateExpiry } = require("../utils/subscription");
const AppError = require("../utils/AppError");
const catchAsync = require("../utils/catchAsync");

router.post("/upgrade", auth, catchAsync(async (req, res, next) => {
  const { plan } = req.body;

  if (!["monthly", "yearly"].includes(plan)) {
    return next(new AppError("Invalid plan", 400));
  }

  const user = await User.findById(req.user.id);

  user.subscription = {
    isActive: true,
    plan,
    startDate: new Date(),
    expiresAt: calculateExpiry(plan),
    paymentProvider: "none",
    transactionId: "manual_upgrade"
  };

  await user.save();

  res.json({
    message: "Subscription upgraded",
    subscription: user.subscription
  });
}));

module.exports = router;