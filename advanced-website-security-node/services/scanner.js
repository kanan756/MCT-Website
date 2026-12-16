'use strict';

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { logEvent } = require('./logger');

const SIGNATURES = [
  { name: 'Obfuscated Eval', pattern: /eval\s*\(\s*Buffer\.from\s*\(/i },
  { name: 'Child Process Exec', pattern: /child_process\s*\.\s*(exec|spawn)\s*\(/i },
  { name: 'PHP Eval Payload', pattern: /eval\s*\(\s*base64_decode\s*\(/i },
];

function runMalwareScan(targetDir) {
  const results = [];
  if (!fs.existsSync(targetDir)) return results;

  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.name === 'node_modules' || entry.name.startsWith('.')) continue;
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(full);
      } else if (/\.(js|ts|php|html)$/i.test(entry.name)) {
        const content = fs.readFileSync(full, 'utf8');
        for (const sig of SIGNATURES) {
          if (sig.pattern.test(content)) {
            results.push({ file: full, threat: sig.name, severity: 'high' });
            break;
          }
        }
      }
    }
  }

  walk(targetDir);
  logEvent('malware_scan', `Malware scan completed. Threats detected: ${results.length}`, results.length ? 'warning' : 'info');
  return results;
}

const baselineHashes = new Map();

function runFileIntegrity(filePaths) {
  const report = [];
  for (const fp of filePaths) {
    if (!fs.existsSync(fp)) continue;
    const hash = crypto.createHash('sha256').update(fs.readFileSync(fp)).digest('hex');
    const prev = baselineHashes.get(fp);
    let status = 'unchanged';
    if (!prev) {
      baselineHashes.set(fp, hash);
    } else if (prev !== hash) {
      status = 'modified';
    }
    report.push({ file: fp, hash, status });
  }
  const modified = report.filter((r) => r.status === 'modified').length;
  logEvent('file_integrity_check', `File integrity check completed. Modified: ${modified}`, modified ? 'warning' : 'info');
  return report;
}

module.exports = { runMalwareScan, runFileIntegrity };
