const { auth, authorize, optionalAuth } = require('./auth');
const validate = require('./validate');
const { errorHandler, notFound } = require('./errorHandler');

module.exports = {
  auth,
  authorize,
  optionalAuth,
  validate,
  errorHandler,
  notFound
};
