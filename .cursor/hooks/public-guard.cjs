#!/usr/bin/env node
// Never print a rejected value, path, command or Git diagnostic.
const { execFileSync } = require('node:child_process');
const { readFileSync } = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '../..');
const blockedPath = /(?:^|\/)(?:\.env(?:\..*)?|\.envrc|\.?secrets?|private|internal|docs-internal|customers|dumps|backups|exports|credentials[^/]*\.json|service-account[^/]*\.json|otai(?:-config)?\.ya?ml|\.(?:npmrc|netrc|pypirc)|[^/]+\.(?:env|secret|pem|key|p12|pfx|jks|log|db|sqlite\d*|sql|bak|zip|tar|gz))(?:\/|$)/i;
const sensitive = [
  /-----BEGIN [A-Z0-9 ]*PRIVATE KEY-----/,
  /\b(?:gh[pousr]_[\w]{20,}|github_pat_[\w]{20,}|AKIA[A-Z0-9]{16}|AIza[\w-]{30,}|sk-[\w-]{20,}|xox[baprs]-[\w-]{12,})/,
  /\b(?:password|passwd|api[_-]?key|(?:access[_-]?|auth[_-]?)token|(?:client[_-]?)?secret)\b["']?\s*[:=]\s*["']?(?!\$\{)[\w+./=-]{6,}/i,
  /\bBearer\s+[\w+./=-]{12,}|:\/\/[^/\s:@]+:[^/\s@]+@/i,
  /\b(?:internal\s+only|company\s+confidential|strictly\s+confidential|nur\s+intern|streng\s+vertraulich)\b/i,
  /\b[\w.+-]+@(?!users\.noreply\.github\.com\b|example\.(?:com|org|net)\b)[\w.-]+\.[a-z]{2,}\b/i,
  /(?:linear\.app\/|docs\.google\.com\/|drive\.google\.com\/|[a-z0-9.-]+\.internal\b|[A-Z]:[\\/]Users[\\/]|\/Users\/|\/home\/[^/\s]+\/)/i,
];

function check(text) {
  if (text.includes('\0') || sensitive.some(pattern => pattern.test(text))) {
    throw new Error('Potentially sensitive or binary content');
  }
}

function git(...args) {
  const data = execFileSync('git', args, { cwd: root, stdio: ['ignore', 'pipe', 'pipe'] });
  return new TextDecoder('utf-8', { fatal: true }).decode(data);
}

const checked = new Set();
function scanTree(tree) {
  for (const entry of git('ls-tree', '-rz', tree).split('\0').filter(Boolean)) {
    const [mode, type, oid] = entry.slice(0, entry.indexOf('\t')).split(' ');
    const file = entry.slice(entry.indexOf('\t') + 1);
    if (type !== 'blob' || !mode.startsWith('100') || blockedPath.test(file)) {
      throw new Error('Unsafe file type or path');
    }
    check(file);
    if (!checked.has(oid)) {
      check(git('cat-file', 'blob', oid));
      checked.add(oid);
    }
  }
}

function scanPush(input) {
  for (const line of input.trim().split(/\r?\n/).filter(Boolean)) {
    const [, tip, target, base] = line.split(' ');
    if (/^0+$/.test(tip)) continue;
    if (!target.startsWith('refs/heads/')) throw new Error('Only branch pushes are supported');
    check(target);
    const range = /^0+$/.test(base) ? tip : `${base}..${tip}`;
    for (const commit of git('rev-list', range).split('\n').filter(Boolean)) {
      check(git('show', '-s', '--format=%an %ae %cn %ce %B', commit));
      scanTree(commit);
    }
  }
}

function checkCursor(event) {
  const tool = event.tool_input ?? event;
  const command = tool.command ?? '';
  if (/--no-verify\b|core\.hooksPath\s*=|\bgit\s+(?:commit|push)\s+.*(?:--all|--mirror)\b/i.test(command)) {
    throw new Error('Unsafe Git operation');
  }
  const file = tool.file_path ?? tool.path;
  if (file && blockedPath.test(file.replaceAll('\\', '/'))) throw new Error('Unsafe path');
  for (const value of [command, tool.content, tool.new_string, tool.patch, tool.input]) {
    if (typeof value === 'string') check(value);
  }
  if (/\bgit\b.*\b(?:commit|push)\b/i.test(command)) {
    if (git('config', '--get', 'core.hooksPath').trim() !== '.githooks') {
      throw new Error('Git hooks not installed');
    }
    scanTree(git('write-tree').trim());
  }
}

const mode = process.argv[2];
try {
  if (mode === 'commit') scanTree(git('write-tree').trim());
  else if (mode === 'push') scanPush(readFileSync(0, 'utf8'));
  else if (mode === 'cursor') {
    checkCursor(JSON.parse(readFileSync(0, 'utf8')));
    console.log(JSON.stringify({ permission: 'allow' }));
  } else throw new Error('Expected commit, push or cursor');
} catch {
  const message = 'Public guard: check for private material, credentials, binary files or unavailable checks.';
  if (mode === 'cursor') console.log(JSON.stringify({ permission: 'deny', user_message: message }));
  else console.error(message);
  process.exitCode = 2;
}
