'use strict';

const logs = [];

function logEvent(eventType, message, severity = 'info', ip = '') {
  logs.unshift({
    id: logs.length + 1,
    eventType,
    severity,
    ip,
    message,
    createdAt: new Date().toISOString(),
  });
  if (logs.length > 500) {
    logs.pop();
  }
}

function getLogs(limit = 50) {
  return logs.slice(0, limit);
}

module.exports = { logEvent, getLogs };
