const notFound = (req, res, next) => {
    const error = new Error(`Not Found - ${req.originalUrl}`);
    res.status(404);
    next(error);
  };
  
  const errorHandler = (err, req, res, next) => {
    console.error(err.stack);
    if (res.headersSent) {
      return next(err);
    }
    res.status(500).json({
      message: err.message,
      stack: process.env.NODE_ENV === 'development' ? err.stack : {},
    });
  };
  
module.exports = {notFound, errorHandler};
  