const { validateCourse } = require('../models/courses.model');

function validate(partial = false) {
  return (req, res, next) => {
    const { errors, data } = validateCourse(req.body, partial);

    if (errors.length > 0) {
      return res.status(400).json({
        error: {
          status: 400,
          message: 'Validation failed',
          details: errors
        }
      });
    }

    req.validatedData = data;
    next();
  };
}

module.exports = validate;