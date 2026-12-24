const express = require('express');

const requestId = require('./middleware/requestId');
const logger = require('./middleware/logger');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');
const courseRoutes = require('./routes/courses.routes');

const app = express();

app.use(requestId);
app.use(logger);
app.use(express.json());

function rootMethodNotAllowed(req, res) {
  res.set('Allow', 'GET');
  res.status(405).json({
    error: {
      status: 405,
      message: 'Method not allowed'
    }
  });
}

app.route('/')
  .get((req, res) => {
    res.json({
      name: 'Khalila Aida Narzullakyzy',
      group: 'SE-2531',
      variant: 6,
      resource: 'Courses',
      endpoints: [
        'GET /',
        'GET /api/courses',
        'GET /api/courses/:id',
        'POST /api/courses',
        'PUT /api/courses/:id',
        'PATCH /api/courses/:id',
        'DELETE /api/courses/:id'
      ]
    });
  })
  .head(rootMethodNotAllowed)
  .all(rootMethodNotAllowed);

app.use('/api/courses', courseRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;