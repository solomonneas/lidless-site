import { TOOLS, CATEGORY_ORDER } from '../lib/tools.ts';
import { PAGES } from '../lib/tool-pages.ts';

// Build-time generated llms-full.txt for deep GEO ingestion: complete catalog
// with GitHub URLs, install commands, capabilities, safety models, and specs.
export function GET() {
  const lines: string[] = [
    '# Lidless Labs - Complete Tool Catalog',
    '',
    '> Open-source MCP servers, operator CLIs, and self-hosted security, netops, and homelab tools. Every project runs locally with explicit read-only or confirm-gated write boundaries.',
    '',
    '- Hub: https://lidless.dev',
    '- GitHub: https://github.com/lidless-labs',
    '- Docs: https://lidless.dev/docs',
    '- Summary index: https://lidless.dev/llms.txt',
    '- Maintainer: Solomon Neas (https://solomonneas.dev), part of Escoffier Labs (https://escoffierlabs.dev)',
    '',
  ];

  for (const cat of CATEGORY_ORDER) {
    const inCat = TOOLS.filter((t) => t.category === cat && t.lifecycle !== 'Archived');
    if (inCat.length === 0) continue;
    lines.push(`## ${cat}`, '');

    for (const t of inCat) {
      const page = PAGES[t.slug];
      const homeUrl = t.href ?? `https://lidless.dev/${t.slug}`;
      lines.push(`### ${t.name}`, '');
      lines.push(`- Summary: ${t.oneLiner}`);
      lines.push(`- Homepage: ${homeUrl}`);
      lines.push(`- GitHub: ${t.repo}`);
      if (t.npm) lines.push(`- npm: \`${t.npm}\``);
      if (t.license) lines.push(`- License: ${t.license}`);
      else lines.push('- License: MIT');
      if (page) {
        lines.push(`- Markdown page: https://lidless.dev/${t.slug}.md`);
        if (page.setup?.install) {
          const firstCmd = page.setup.install.split('\n')[0].trim();
          lines.push(`- Install: \`${firstCmd}\``);
        }
        lines.push('', page.what);
        if (page.capabilities?.groups?.length) {
          lines.push('', 'Capabilities:');
          for (const g of page.capabilities.groups) {
            const ct = g.count ? ` (${g.count})` : '';
            lines.push(`- ${g.name}${ct}: ${g.desc}`);
          }
        }
        if (page.safety) {
          lines.push('', `Safety model: ${page.safety}`);
        }
      }
      lines.push('');
    }
  }

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
}
