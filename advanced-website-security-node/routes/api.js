'use strict';

const fs = require('fs');
const path = require('path');
const { getLogs, logEvent } = require('../services/logger');
const { runMalwareScan, runFileIntegrity } = require('../services/scanner');
const { createBackup, getBackups } = require('../services/backup');
const { blockedIps, whitelistedIps } = require('../middleware/loginSecurity');

function createApiRouter(settings) {
  return function awsAdminHandler(req, res, next) {
    if (!req.path.startsWith(settings.adminPath)) {
      return next();
    }

    if (req.method === 'GET' && req.path === settings.adminPath + '/api/status') {
      return res.json({ version: '1.0.0', settings, logs: getLogs(50) });
    }

    if (req.method === 'POST' && req.path === settings.adminPath + '/api/settings') {
      Object.assign(settings, req.body || {});
      logEvent('settings_updated', 'Administrator updated security settings.', 'info', req.ip || '');
      return res.json({ saved: true, settings });
    }

    if (req.method === 'POST' && req.path === settings.adminPath + '/api/scan') {
      const target = (req.body && req.body.dir) || process.cwd();
      return res.json({ threats: runMalwareScan(target) });
    }

    if (req.method === 'POST' && req.path === settings.adminPath + '/api/integrity') {
      const files = (req.body && Array.isArray(req.body.files)) ? req.body.files : [];
      return res.json({ files: runFileIntegrity(files) });
    }

    if (req.method === 'GET' && req.path === settings.adminPath + '/api/ips') {
      return res.json({
        blocked: Array.from(blockedIps.entries()),
        whitelisted: Array.from(whitelistedIps),
      });
    }

    if (req.method === 'GET' && req.path === settings.adminPath + '/api/export') {
      return res.json(settings);
    }

    if (req.method === 'POST' && req.path === settings.adminPath + '/api/backup') {
      return res.json({ backup: createBackup(settings), history: getBackups() });
    }

    if (req.method === 'GET' && (req.path === settings.adminPath || req.path === settings.adminPath + '/')) {
      const htmlPath = path.join(__dirname, '..', 'dashboard', 'index.html');
      return res.type('html').send(fs.readFileSync(htmlPath, 'utf8'));
    }

    return res.json({
      name: 'Advanced Website Security (Node.js)',
      endpoints: [
        settings.adminPath + '/api/status',
        settings.adminPath + '/api/settings',
        settings.adminPath + '/api/scan',
        settings.adminPath + '/api/integrity',
        settings.adminPath + '/api/ips',
        settings.adminPath + '/api/export',
      ],
    });
  };
}

module.exports = { createApiRouter };
