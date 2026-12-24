const model = require('../models/courses.model');

async function getAll(req, res) {
  const courses = await model.getAll(req.query.level);

  res.json({
    count: courses.length,
    data: courses
  });
}

async function getById(req, res) {
  const course = await model.getById(req.params.id);

  if (!course) {
    return res.status(404).json({
      error: { status: 404, message: 'Course not found' }
    });
  }

  res.json({ data: course });
}

async function create(req, res) {
  const course = await model.create(req.validatedData);

  res.set('Location', `/api/courses/${course.id}`);
  res.status(201).json({ data: course });
}

async function replace(req, res) {
  const course = await model.replace(
    req.params.id,
    req.validatedData
  );

  if (!course) {
    return res.status(404).json({
      error: { status: 404, message: 'Course not found' }
    });
  }

  res.json({ data: course });
}

async function update(req, res) {
  const course = await model.update(
    req.params.id,
    req.validatedData
  );

  if (!course) {
    return res.status(404).json({
      error: { status: 404, message: 'Course not found' }
    });
  }

  res.json({ data: course });
}

async function remove(req, res) {
  const deleted = await model.remove(req.params.id);

  if (!deleted) {
    return res.status(404).json({
      error: { status: 404, message: 'Course not found' }
    });
  }

  res.sendStatus(204);
}

module.exports = {
  getAll,
  getById,
  create,
  replace,
  update,
  remove
};