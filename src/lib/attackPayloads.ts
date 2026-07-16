export type AttackKind = 'NORMAL' | 'SQLI' | 'XSS' | 'CMD' | 'TRAVERSAL';

export interface AttackPreset {
  key: AttackKind;
  label: string;
  emoji: string;
  method: 'GET' | 'POST';
  path: string;
  body?: Record<string, any>;
  query?: Record<string, string>;
}

export const ATTACK_PAYLOADS = {
  SQLI: [
    { username: "admin' --", password: "x" },
    { username: "UNION SELECT password FROM users", password: "x" },
    { username: "admin' OR 1=1 --", password: "x" },
    { username: "admin' AND 1=1 --", password: "x" },
    { username: "SLEEP(5)", password: "x" },
    { username: "BENCHMARK(1000000,MD5(1))", password: "x" },
    { username: "information_schema.tables", password: "x" },
    { username: "EXEC xp_cmdshell 'whoami'", password: "x" },
  ],
  XSS: [
    { comment: "<script>alert(1)</script>" },
    { comment: "<script src=x>" },
    { comment: "javascript:alert(1)" },
    { comment: "onerror=alert(1)" },
    { comment: "<iframe src='about:blank'></iframe>" },
    { comment: "<img src=x onerror=alert(1)>" },
    { comment: "<svg onload=alert(1)></svg>" },
    { comment: "document.cookie" },
    { comment: "<object data='x'></object>" },
    { comment: "<embed src='x'>" },
    { comment: "<link rel='stylesheet' href='x'>" },
    { comment: "document.location" },
  ],
  CMD: [
    { input: "&& whoami" },
    { input: "; cat /etc/passwd" },
    { input: "| pwd" },
    { input: "&& curl http://example.com" },
    { input: "$(whoami)" },
    { input: "`pwd`" },
  ],
  TRAVERSAL: [
    { file: "../../" },
    { file: "..\\..\\" },
    { file: "../../../../etc/passwd" },
    { file: "../../../../../boot.ini" },
    { file: "../../../../win.ini" },
    { file: "../../../../proc/self/environ" },
  ],
} as const;

function randomItem<T>(items: readonly T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

export const BASE_ATTACK_PRESETS: Record<AttackKind, AttackPreset> = {
  NORMAL: {
    key: 'NORMAL',
    label: 'Normal',
    emoji: '✅',
    method: 'POST',
    path: '/inspect/user/profile',
    body: { name: 'Demo User', email: 'demo@example.com' },
  },
  SQLI: {
    key: 'SQLI',
    label: 'SQL Injection',
    emoji: '💉',
    method: 'POST',
    path: '/inspect/auth/login',
  },
  XSS: {
    key: 'XSS',
    label: 'XSS',
    emoji: '🧬',
    method: 'POST',
    path: '/inspect/general/comment',
  },
  CMD: {
    key: 'CMD',
    label: 'Command Injection',
    emoji: '⚙️',
    method: 'POST',
    path: '/inspect/general/exec',
  },
  TRAVERSAL: {
    key: 'TRAVERSAL',
    label: 'Path Traversal',
    emoji: '📁',
    method: 'GET',
    path: '/inspect/general/file',
  },
};

export function getAttackPreset(kind: AttackKind): AttackPreset {
  const preset = BASE_ATTACK_PRESETS[kind];

  switch (kind) {
    case 'SQLI':
      return { ...preset, body: randomItem(ATTACK_PAYLOADS.SQLI) };
    case 'XSS':
      return { ...preset, body: randomItem(ATTACK_PAYLOADS.XSS) };
    case 'CMD':
      return { ...preset, body: randomItem(ATTACK_PAYLOADS.CMD) };
    case 'TRAVERSAL':
      return { ...preset, query: randomItem(ATTACK_PAYLOADS.TRAVERSAL) };
    default:
      return preset;
  }
}

export const ATTACK_PRESETS = BASE_ATTACK_PRESETS;

export const ATTACK_ORDER: AttackKind[] = ['NORMAL', 'SQLI', 'XSS', 'CMD', 'TRAVERSAL'];

export function randomAttackKind(): AttackKind {
  const pool: AttackKind[] = ['SQLI', 'XSS', 'CMD', 'TRAVERSAL'];
  return pool[Math.floor(Math.random() * pool.length)];
}
