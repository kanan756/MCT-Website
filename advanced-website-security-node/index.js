'use strict';

const defaults = require('./config/defaults');
const { createWafMiddleware } = require('./middleware/waf');
const { createLoginMiddleware, recordLoginAttempt } = require('./middleware/loginSecurity');
const { createApiRouter } = require('./routes/api');

function awsSecurity(options = {}) {
  const settings = Object.assign({}, defaults, options);
  const waf = createWafMiddleware(settings);
  const loginGuard = createLoginMiddleware();
  const api = createApiRouter(settings);

  return function awsSecurityMiddleware(req, res, next) {
    api(req, res, function (err) {
      if (err) return next(err);
      loginGuard(req, res, function (err2) {
        if (err2) return next(err2);
        return waf(req, res, next);
      });
    });
  };
}

awsSecurity.recordLoginAttempt = recordLoginAttempt;

module.exports = awsSecurity;
