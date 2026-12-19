function sanitizeMessage(message) {
  if (!message) {
    return 'An unexpected server error occurred.';
  }
  return String(message).replace(/mongodb(\+srv)?:\/\/[^\s"']+/gi, '[REDACTED_URI]');
}

function notFoundHandler(req, res) {
  res.status(404).json({
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
}

function errorHandler(err, req, res, next) {
  if (res.headersSent) {
    return next(err);
  }

  // Invalid JSON request body
  if (err.type === 'entity.parse.failed' || err instanceof SyntaxError) {
    return res.status(400).json({ message: 'Invalid JSON request body.' });
  }

  // Mongoose validation error
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors || {}).map((item) => item.message);
    return res.status(400).json({
      message: messages.join(' ') || 'Validation failed.',
    });
  }

  // Mongoose bad ObjectId cast error
  if (err.name === 'CastError') {
    return res.status(400).json({ message: 'Invalid donation ID.' });
  }

  console.error(`Server error (${err.name || 'Error'}): ${sanitizeMessage(err.message)}`);
  return res.status(500).json({
    message: 'Internal server error.',
  });
}

module.exports = {
  notFoundHandler,
  errorHandler,
};
