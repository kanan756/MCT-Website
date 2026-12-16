'use strict';

const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(process.cwd(), '.aws-data');

function ensureDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function readJson(name, fallback) {
  ensureDir();
  const fp = path.join(DATA_DIR, name + '.json');
  if (!fs.existsSync(fp)) return fallback;
  try {
    return JSON.parse(fs.readFileSync(fp, 'utf8'));
  } catch (_) {
    return fallback;
  }
}

function writeJson(name, data) {
  ensureDir();
  const fp = path.join(DATA_DIR, name + '.json');
  fs.writeFileSync(fp, JSON.stringify(data, null, 2), 'utf8');
}

module.exports = { readJson, writeJson };
