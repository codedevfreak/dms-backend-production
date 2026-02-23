const express = require('express');
const cors = require('cors');

require('./config/db');

const authRoutes = require('./modules/auth/auth.routes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/v1/auth', authRoutes);

app.use((err, req, res, next) => {
  res.status(400).json({
    status: "error",
    message: err.message
  });
});

module.exports = app;
