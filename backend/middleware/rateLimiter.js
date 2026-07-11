const rateLimit = require("express-rate-limit");

const authLimiter = rateLimit({
  windowMs: 5 * 60 * 1000, // 1 minutes

  max: 5,

  message: {
    error:
      "Too many login attempts. Please try again after 15 minutes.",
  },

  standardHeaders: true,

  legacyHeaders: false,
});

module.exports = authLimiter;