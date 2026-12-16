'use strict';

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { readJson, writeJson } = require('./storage');
const { logEvent } = require('./logger');

const BACKUP_DIR = path.join(process.cwd(), '.aws-backups');

function createBackup(settings) {
  if (!fs.existsSync(BACKUP_DIR)) {
    fs.mkdirSync(BACKUP_DIR, { recursive: true });
  }
  const name = `aws-node-backup-${Date.now()}.json`;
  const fp = path.join(BACKUP_DIR, name);
  const payload = JSON.stringify({ createdAt: new Date().toISOString(), settings }, null, 2);
  fs.writeFileSync(fp, payload, 'utf8');
  const checksum = crypto.createHash('sha256').update(payload).digest('hex');

  const history = readJson('backups', []);
  history.unshift({ name, size: Buffer.byteLength(payload), checksum, createdAt: new Date().toISOString() });
  writeJson('backups', history.slice(0, 50));
  logEvent('backup_created', `Backup created: ${name}`, 'info');
  return history[0];
}

function getBackups() {
  return readJson('backups', []);
}

module.exports = { createBackup, getBackups };
