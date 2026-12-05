import { TOOLS } from '../lib/tools.ts';
import { PAGES } from '../lib/tool-pages.ts';

export function getStaticPaths() {
  return Object.keys(PAGES).map((slug) => ({ params: { slug } }));
}

export function GET({ params }: { params: { slug: string } }) {
  const { slug } = params;
  const tool = TOOLS.find((t) => t.slug === slug);
  const page = PAGES[slug];

  if (!tool || !page) {
    return new Response('Not found', { status: 404 });
  }

  const lines: string[] = [
    `# ${tool.name}`,
    '',
    `> ${page.value}`,
    '',
    `- Category: ${tool.category}`,
    `- Status: ${tool.lifecycle}`,
    `- Web page: https://lidless.dev/${slug}`,
    `- GitHub: ${tool.repo}`,
    `- License: ${tool.license ?? 'MIT'}`,
  ];

  if (tool.npm) {
    lines.push(`- npm: https://www.npmjs.com/package/${tool.npm} (\`${tool.npm}\`)`);
  }

  lines.push('', '## What it does', '', page.what);

  if (page.capabilities?.groups?.length) {
    lines.push('', `## Capabilities (${page.capabilities.title})`, '');
    for (const g of page.capabilities.groups) {
      const ct = g.count ? ` (${g.count})` : '';
      lines.push(`- **${g.name}**${ct}: ${g.desc}`);
    }
  }

  if (page.setup) {
    lines.push('', '## Setup', '');
    if (page.setup.install) {
      lines.push('```bash', page.setup.install, '```', '');
    }
    if (page.setup.env) {
      lines.push(page.setup.env, '');
    }
    if (page.setup.config) {
      lines.push(`### ${page.setup.configLabel ?? 'Client config'}`, '', '```json', page.setup.config, '```');
    }
  }

  if (page.safety) {
    lines.push('', '## Safety model', '', page.safety);
  }

  if (page.specs.length > 0) {
    lines.push('', '## Specs', '');
    for (const s of page.specs) {
      lines.push(`- ${s.l}: ${s.n}`);
    }
  }

  lines.push('', '---', '', 'Part of [Lidless Labs](https://lidless.dev) ([llms.txt](https://lidless.dev/llms.txt), [GitHub](https://github.com/lidless-labs)).', '');

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
}
