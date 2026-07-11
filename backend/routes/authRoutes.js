const express = require('express');
const router = express.Router();
const {
  loginOrRegister,
  googleLogin,
} = require("../controllers/authController");
const authLimiter = require('../middleware/rateLimiter');
const { validateAuth } = require("../validators/authValidator");
const validationMiddleware = require("../middleware/validationMiddleware");



// @route   POST /api/auth/login-or-register
// @desc    Handles secure account creation or cryptographically verified login
router.post("/login-or-register", authLimiter, validateAuth, validationMiddleware, loginOrRegister);


// @route   POST /api/auth/google-login
// @desc    Verifies Google frontend token and logs user in/registers them automatically
router.post("/google-login", authLimiter, googleLogin);


module.exports = router;