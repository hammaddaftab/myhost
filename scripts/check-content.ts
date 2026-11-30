import { clientContent } from '../src/content/clientContent.ts';

const TODO_PATTERN = /^TODO\b/i;

function findIncompleteFields(value: unknown, path = ''): string[] {
  const issues: string[] = [];

  if (value === null || value === undefined) {
    issues.push(`${path || 'root'}: value is ${String(value)}`);
    return issues;
  }

  if (typeof value === 'string') {
    const trimmed = value.trim();
    if (!trimmed) {
      issues.push(`${path}: empty string`);
    } else if (TODO_PATTERN.test(trimmed)) {
      issues.push(`${path}: ${trimmed}`);
    }
    return issues;
  }

  if (Array.isArray(value)) {
    if (value.length === 0) {
      issues.push(`${path}: empty list`);
      return issues;
    }
    value.forEach((item, index) => {
      issues.push(...findIncompleteFields(item, `${path}[${index}]`));
    });
    return issues;
  }

  if (typeof value === 'object') {
    for (const [key, nested] of Object.entries(value)) {
      if (nested === undefined) continue;
      const nextPath = path ? `${path}.${key}` : key;
      issues.push(...findIncompleteFields(nested, nextPath));
    }
  }

  return issues;
}

const issues = findIncompleteFields(clientContent);

if (issues.length > 0) {
  console.error(
    `\n[check:content] Build halted: src/content/clientContent.ts has ${issues.length} incomplete field(s):\n` +
      issues.map((issue) => `  - ${issue}`).join('\n') +
      '\n\nFill in clientContent.ts before building for production, or run `npm run build:preview` to build with mock content.\n'
  );
  process.exit(1);
}

console.log('[check:content] All clientContent fields are populated.');
