module.exports = (req, res, next) => {
  res.sendResponse = (success, data = null, message = '', statusCode = 200) => {
    res.status(statusCode).json({
      success,
      data,
      message,
      app: 'Vue3 Blog Demo',
      version: '1.0.0'
    });
  };
  next();
};
