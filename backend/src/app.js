const express = require('express');
const morgan = require('morgan');
const cors = require('cors');

const routes = require('./routes');
const { notFound, errorHandler } = require('./middleware/errorHandler');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

const clientOrigin = process.env.CLIENT_ORIGIN || 'http://localhost:19006';
app.use(
  cors({
    origin: clientOrigin,
    credentials: true,
  })
);

app.get('/', (req, res) => {
  res.json({ message: 'Urbanvendor API is running' });
});

app.use('/api', routes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
