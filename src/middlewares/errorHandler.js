module.exports = (err, req, res, next) => {
  // Log error ke console (bisa diganti dengan logger file seperti Winston)
  console.error(err.stack);

  // Tentukan status code (default 500)
  const statusCode = err.status || 500;

  res.status(statusCode).json({
    status: "error",
    message: err.message || "Internal Server Error",
    // Tampilkan stack trace hanya jika di mode development
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
  });
};