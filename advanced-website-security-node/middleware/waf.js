'use strict';

const { logEvent } = require('../services/logger');

const RULES = [
  { name: 'SQLi Union/Select', pattern: /(\bunion\b.*\bselect\b|\bselect\b.*\bfrom\b|\bdrop\s+table\b|\binsert\s+into\b)/i },
  { name: 'XSS Script Tag', pattern: /(<\s*script\b|javascript\s*:|onerror\s*=|onload\s*=)/i },
  { name: 'Directory Traversal', pattern: /(\.\.\/|\.\.\\)/ },
  { name: 'Sensitive File Probe', pattern: /(\.env|\.git\/|wp-config\.php|\.htaccess)/i },
];

function createWafMiddleware(settings) {
  return function awsWaf(req, res, next) {
    const ip = req.ip || req.connection?.remoteAddress || '';

    if (settings.emergencyLockdown && !req.path.startsWith(settings.adminPath)) {
      return res.status(503).send('Website is temporarily in Emergency Security Lockdown.');
    }

    if (!settings.firewallEnabled) {
      return next();
    }

    const ua = String(req.headers['user-agent'] || '');
    if (/(sqlmap|nikto|nessus|masscan|acunetix)/i.test(ua)) {
      logEvent('firewall_blocked', 'Malicious Scanner User-Agent blocked.', 'critical', ip);
      if (settings.firewallMode === 'protect') {
        return res.status(403).send('Request blocked by Advanced Website Security WAF.');
      }
    }

    const payload = decodeURIComponent(req.originalUrl || '') + ' ' + JSON.stringify(req.body || {});
    for (const rule of RULES) {
      if (rule.pattern.test(payload)) {
        const action = settings.firewallMode === 'protect' ? 'blocked' : 'monitored';
        logEvent('firewall_' + action, `Firewall rule "${rule.name}" triggered (${action}).`, action === 'blocked' ? 'critical' : 'warning', ip);
        if (action === 'blocked') {
          return res.status(403).send('Request blocked by Advanced Website Security WAF.');
        }
        break;
      }
    }

    return next();
  };
}

module.exports = { createWafMiddleware };
