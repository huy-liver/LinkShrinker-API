const express = require('express');
const cors = require('cors');
const errorHandler = require('./middlewares/errorHandler');
const authRoutes = require('./routes/authRoutes');
const urlRoutes = require('./routes/urlRoutes');
const redirectRoute = require('./routes/redirectRoute');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes API
app.use('/api/auth', authRoutes);
app.use('/api', urlRoutes); // chứa /api/shorten và /api/urls...

// Route Redirect riêng
app.use('/', redirectRoute);

// Global Error Handler
app.use(errorHandler);

module.exports = app;
