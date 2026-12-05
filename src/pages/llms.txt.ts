import { TOOLS, CATEGORY_ORDER } from '../lib/tools.ts';

// Build-time generated llms.txt (llmstxt.org format) so it never goes stale:
// tool list, repo links, npm packages, and one-liners come straight from src/lib/tools.ts.
export function GET() {
  const lines: string[] = [
    '# Lidless Labs',
    '',
    '> Lidless Labs builds open-source MCP servers, operator CLIs, and self-hosted security, network operations, and homelab tools. All tools run locally with documented write gates. Most projects use MIT and Vervet uses Apache-2.0.',
    '',
    'Lidless Labs is a project of [Escoffier Labs](https://escoffierlabs.dev), built by [Solomon Neas](https://solomonneas.dev).',
    '',
    'For complete capabilities, install commands, and safety models in one file, read [llms-full.txt](https://lidless.dev/llms-full.txt). Individual tool pages also provide plain-markdown alternates at `https://lidless.dev/<slug>.md`.',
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
      const pkg = t.npm ? ` | npm: \`${t.npm}\`` : '';
      const ghLink = href === t.repo ? '' : ` | [GitHub](${t.repo})`;
      lines.push(`- [${t.name}](${href})${status}: ${t.oneLiner}${ghLink}${pkg}`);
    }
    lines.push('');
  }

  lines.push(
    '## Links',
    '',
    '- [Full machine-readable catalog (llms-full.txt)](https://lidless.dev/llms-full.txt)',
    '- [Install & MCP client docs](https://lidless.dev/docs)',
    '- [GitHub organization](https://github.com/lidless-labs)',
    '- [The Log (releases)](https://lidless.dev/blog)',
    '',
  );

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
}
