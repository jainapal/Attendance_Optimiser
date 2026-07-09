const { body } = require("express-validator");

exports.validateAuth = [
  body("email")
    .trim()
    .isEmail()
    .withMessage("Please enter a valid email."),

  body("password")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters."),

  body("name")
    .optional()
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage("Name must be between 2 and 50 characters."),
];