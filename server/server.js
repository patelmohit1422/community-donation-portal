const dotenv = require('dotenv');
dotenv.config();

const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const donationRoutes = require('./routes/donationRoutes');
const { notFoundHandler, errorHandler } = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 5000;

const allowedOrigins = process.env.CLIENT_URL
  ? process.env.CLIENT_URL.split(',').map((origin) => origin.trim()).filter(Boolean)
  : null;

app.use(cors(allowedOrigins ? { origin: allowedOrigins } : undefined));
app.use(express.json());

app.get('/api/health', (req, res) => {
  const readyState = mongoose.connection.readyState;
  res.status(200).json({
    status: 'ok',
    message: 'Community Donation Management Portal API is running',
    database: readyState === 1 ? 'connected' : 'disconnected',
    readyState,
    timestamp: new Date().toISOString(),
  });
});

app.use('/api/donations', donationRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

function sanitizeErrorMessage(message) {
  if (!message) {
    return 'Unknown connection error';
  }
  return String(message).replace(/mongodb(\+srv)?:\/\/[^\s"']+/gi, '[REDACTED_URI]');
}

async function startServer() {
  try {
    await connectDB();
  } catch (error) {
    console.error(
      `MongoDB Atlas unavailable (${error.name || 'Error'}): ${sanitizeErrorMessage(error.message)}`
    );
    if (error.code) {
      console.error(`Error code: ${error.code}`);
    }
    if (error.syscall) {
      console.error(`Syscall: ${error.syscall}`);
    }
    console.warn(
      'Starting Express server in degraded mode (database disconnected). /api/health will report disconnected and /api/donations will return HTTP 503.'
    );
  }

  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

if (require.main === module) {
  startServer();
}

module.exports = app;
