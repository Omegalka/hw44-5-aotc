const express = require('express');

const indexRoutes = require('./routes/indexRoutes');
const usersRoutes = require('./routes/usersRoutes');
const articlesRoutes = require('./routes/articlesRoutes');

const logRequests = require('./middlewares/logger.middleware');
const errorHandler = require('./middlewares/error.middleware');

const app = express();

app.use(express.text());
app.use(express.json());

app.use(logRequests);

app.use('/', indexRoutes);
app.use('/users', usersRoutes);
app.use('/articles', articlesRoutes);

app.use(errorHandler);

module.exports = app;