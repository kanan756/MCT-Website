'use strict';

const { logEvent } = require('../services/logger');

const failedAttempts = new Map();
const blockedIps = new Map();
const whitelistedIps = new Set();

function isIpBlocked(ip) {
  if (whitelistedIps.has(ip)) return false;
  const entry = blockedIps.get(ip);
  if (!entry) return false;
  if (entry.expiresAt && Date.now() > entry.expiresAt) {
    blockedIps.delete(ip);
    return false;
  }
  return true;
}

function recordLoginAttempt(username, ip, success, settings) {
  if (success) {
    failedAttempts.delete(ip);
    logEvent('login_success', `Successful login for ${username}`, 'info', ip);
    return { blocked: false };
  }

  logEvent('login_failed', `Failed login attempt for ${username}`, 'warning', ip);
  const count = (failedAttempts.get(ip) || 0) + 1;
  failedAttempts.set(ip, count);

  const maxAttempts = settings.loginMaxAttempts || 5;
  const hours = settings.loginLockoutHours || 24;
  if (count >= maxAttempts) {
    blockedIps.set(ip, {
      reason: 'Exceeded maximum failed login attempts',
      expiresAt: Date.now() + hours * 3600 * 1000,
    });
    logEvent('ip_blocked', `IP ${ip} blocked for ${hours}h due to failed logins.`, 'critical', ip);
    return { blocked: true };
  }

  return { blocked: false };
}

function createLoginMiddleware() {
  return function awsLoginGuard(req, res, next) {
    const ip = req.ip || req.connection?.remoteAddress || '';
    if (isIpBlocked(ip)) {
      return res.status(403).send('Your IP address is temporarily blocked due to failed login attempts.');
    }
    return next();
  };
}

module.exports = { createLoginMiddleware, recordLoginAttempt, isIpBlocked, blockedIps, whitelistedIps };
