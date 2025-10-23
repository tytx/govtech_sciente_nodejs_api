// Global error handler
const errorHandler = (err, req, res, next) => {
  console.error('Error:', err);

  // Default error
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Internal server error';

  // Handle specific error types
  if (err.code === 'ERR_DUP_ENTRY') {
    statusCode = 409;
    message = 'Duplicate entry detected';
  }

  if (err.code === 'ERR_NO_REFERENCED_ROW_2') {
    statusCode = 404;
    message = 'Referenced resource not found';
  }

  res.status(statusCode).json({ message });
};

// 404 handler
const notFoundHandler = (req, res) => {
  res.status(404).json({ message: 'Route not found' });
};

module.exports = { errorHandler, notFoundHandler };
