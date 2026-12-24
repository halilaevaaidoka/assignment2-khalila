const fs = require('node:fs/promises');
const path = require('node:path');
const { randomUUID } = require('node:crypto');

const dataFile = path.join(__dirname, '../../data/courses.json');

async function readAll() {
  const data = await fs.readFile(dataFile, 'utf8');
  return JSON.parse(data);
}

async function writeAll(courses) {
  await fs.writeFile(
    dataFile,
    JSON.stringify(courses, null, 2),
    'utf8'
  );
}

async function getAll(level) {
  const courses = await readAll();

  if (typeof level === 'string') {
    return courses.filter(course =>
      course.level.toLowerCase() === level.toLowerCase()
    );
  }

  return courses;
}

async function getById(id) {
  const courses = await readAll();
  return courses.find(course => course.id === id);
}

async function create(data) {
  const courses = await readAll();
  const now = new Date().toISOString();

  const course = {
    id: randomUUID(),
    ...data,
    createdAt: now,
    updatedAt: now
  };

  courses.push(course);
  await writeAll(courses);

  return course;
}

async function replace(id, data) {
  const courses = await readAll();
  const index = courses.findIndex(course => course.id === id);

  if (index === -1) return null;

  courses[index] = {
    id,
    ...data,
    createdAt: courses[index].createdAt,
    updatedAt: new Date().toISOString()
  };

  await writeAll(courses);
  return courses[index];
}

async function update(id, data) {
  const courses = await readAll();
  const index = courses.findIndex(course => course.id === id);

  if (index === -1) return null;

  courses[index] = {
    ...courses[index],
    ...data,
    updatedAt: new Date().toISOString()
  };

  await writeAll(courses);
  return courses[index];
}

async function remove(id) {
  const courses = await readAll();
  const index = courses.findIndex(course => course.id === id);

  if (index === -1) return false;

  courses.splice(index, 1);
  await writeAll(courses);

  return true;
}

function validateCourse(body, partial = false) {
  const errors = [];
  const data = {};
  const levels = ['beginner', 'intermediate', 'advanced'];

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { errors: ['Body must be a JSON object'], data };
  }

  for (const field of ['title', 'instructor']) {
    if (!partial || field in body) {
      if (typeof body[field] !== 'string' || !body[field].trim()) {
        errors.push(field + ' must be a non-empty string');
      } else {
        data[field] = body[field].trim();
      }
    }
  }

  if (!partial || 'level' in body) {
    if (!levels.includes(body.level)) {
      errors.push('Invalid level');
    } else {
      data.level = body.level;
    }
  }

  if ('credits' in body) {
    if (!Number.isInteger(body.credits) ||
        body.credits < 1 || body.credits > 10) {
      errors.push('Credits must be an integer from 1 to 10');
    } else {
      data.credits = body.credits;
    }
  }

  return { errors, data };
}

module.exports = {
  getAll,
  getById,
  create,
  replace,
  update,
  remove,
  validateCourse
};