const { validationResult } = require("express-validator");

const validationMiddleware = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      errors: errors.array().map((err) =>({
        path: err.path,
        mas: err.msg,
      })),
    });
  }

  next();
};

module.exports = validationMiddleware;