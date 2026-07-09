const { body } = require("express-validator");

exports.validateSubject = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Subject name is required.")
    .isLength({ max: 100 })
    .withMessage("Subject name is too long."),

  body("attended")
    .optional()
    .isInt({ min: 0 })
    .withMessage("Attended must be a non-negative integer."),

  body("total")
    .optional()
    .isInt({ min: 0 })
    .withMessage("Total must be a non-negative integer."),

  body("days")
    .optional()
    .isArray()
    .withMessage("Days must be an array."),
];