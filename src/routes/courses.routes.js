const express = require('express');
const controller = require('../controllers/courses.controller');
const validate = require('../middleware/validate');

const router = express.Router();

function methodNotAllowed(allowed) {
  return (req, res) => {
    res.set('Allow', allowed);

    res.status(405).json({
      error: {
        status: 405,
        message: 'Method not allowed'
      }
    });
  };
}

router.route('/')
  .get(controller.getAll)
  .post(validate(), controller.create)
  .head(methodNotAllowed('GET, POST'))
  .all(methodNotAllowed('GET, POST'));

router.route('/:id')
  .get(controller.getById)
  .put(validate(), controller.replace)
  .patch(validate(true), controller.update)
  .delete(controller.remove)
  .head(methodNotAllowed('GET, PUT, PATCH, DELETE'))
  .all(methodNotAllowed('GET, PUT, PATCH, DELETE'));

module.exports = router;