'use strict';

const https = require('https');
const http = require('http');

function sendWebhookAlert(webhookUrl, alertType, message) {
  if (!webhookUrl) return;
  try {
    const parsed = new URL(webhookUrl);
    const client = parsed.protocol === 'https:' ? https : http;
    const body = JSON.stringify({ text: `[${alertType}] ${message}` });
    const req = client.request(
      parsed,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Content-Length': Buffer.byteLength(body),
        },
      }
    );
    req.on('error', () => {});
    req.write(body);
    req.end();
  } catch (_) {}
}

module.exports = { sendWebhookAlert };
