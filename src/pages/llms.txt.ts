import { TOOLS, CATEGORY_ORDER } from '../lib/tools.ts';

// Build-time generated llms.txt (llmstxt.org format) so it never goes stale:
// tool list and one-liners come straight from the catalog in src/lib/tools.ts.
export function GET() {
  const lines: string[] = [
    '# Lidless',
    '',
    '> Lidless Labs builds open-source MCP servers, CLIs, and self-hosted apps for security, network operations, and homelabs. License and write controls are documented per project. Vervet is licensed under Apache-2.0.',
    '',
    'Lidless Labs is a project of [Escoffier Labs](https://escoffierlabs.dev).',
    '',
    'Built by [Solomon Neas](https://solomonneas.dev).',
    '',
    '## Tools',
    '',
  ];

  for (const cat of CATEGORY_ORDER) {
    const inCat = TOOLS.filter((t) => t.category === cat);
    if (inCat.length === 0) continue;
    lines.push(`### ${cat}`, '');
    for (const t of inCat) {
      const href = t.href ?? `https://lidless.dev/${t.slug}`;
      const status = t.lifecycle === 'Archived' ? ' (Archived)' : '';
      lines.push(`- [${t.name}](${href})${status}: ${t.oneLiner}`);
    }
    lines.push('');
  }

  lines.push(
    '## Links',
    '',
    '- [GitHub org](https://github.com/lidless-labs)',
    '- [The Log](https://lidless.dev/blog)',
    '',
  );

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
}
