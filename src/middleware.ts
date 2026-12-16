import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

/* Security WAF commented out — website restored to GitHub HEAD behavior
const LEGITIMATE_CRAWLERS = /(googlebot|bingbot|slurp|duckduckbot|baiduspider|yandexbot|applebot)/i;

const RULES = [
    /(\bunion\b.*\bselect\b|\bselect\b.*\bfrom\b|\bdrop\s+table\b|\binsert\s+into\b)/i,
    /(<\s*script\b|javascript\s*:|onerror\s*=|onload\s*=)/i,
    /(\.\.\/|\.\.\\)/,
    /(\.env|\.git\/|wp-config\.php|\.htaccess|xmlrpc\.php)/i,
];
*/

export function middleware(_req: NextRequest) {
    return NextResponse.next();
}
