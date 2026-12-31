const { execFileSync } = require('node:child_process');

const types = [
  'build',
  'chore',
  'ci',
  'docs',
  'feat',
  'fix',
  'perf',
  'refactor',
  'revert',
  'style',
  'test',
];
const header = new RegExp(
  `^(${types.join('|')})(\\([a-z0-9-]+\\))?!?: (\\S.*)$`,
);
const base = process.env.COMMIT_BASE;

if (!base) {
  console.error('Set COMMIT_BASE to the commit before the range to check.');
  process.exit(1);
}

let log;

try {
  log = execFileSync(
    'git',
    ['log', '--no-merges', '--format=%h%x00%B%x01', `${base}..HEAD`],
    { encoding: 'utf8' },
  );
} catch (error) {
  console.error(`Unable to read commits after ${base}.`);
  process.exit(1);
}

const findings = [];

for (const entry of log.split('\x01')) {
  const [sha, message = ''] = entry.trimStart().split('\x00');

  if (!sha) {
    continue;
  }

  const [subject = '', ...body] = message.trimEnd().split('\n');
  const summary = header.exec(subject)?.[3];

  if (summary === undefined) {
    findings.push(`${sha}: use type(scope): summary; types: ${types.join(', ')}`);
    continue;
  }

  const isDependencyBump = /^build\(deps(?:-dev)?\): /.test(subject);
  const subjectLimit = isDependencyBump ? 72 : 50;

  if (subject.length > subjectLimit) {
    findings.push(
      `${sha}: subject is ${subject.length} characters; limit is ${subjectLimit}`,
    );
  }

  if (/^[A-Z]/.test(summary)) {
    findings.push(`${sha}: summary starts with a capital letter`);
  }

  if (summary.endsWith('.')) {
    findings.push(`${sha}: summary ends with a period`);
  }

  if (body.length > 0 && body[0] !== '') {
    findings.push(`${sha}: leave a blank line after the subject`);
  }

  body.forEach((line, index) => {
    if (line.length > 72 && /\s/.test(line.trim())) {
      findings.push(`${sha}: body line ${index + 2} is over 72 characters`);
    }
  });
}

if (findings.length > 0) {
  console.error(findings.join('\n'));
  process.exit(1);
}

console.log('Commit messages follow the project convention.');
