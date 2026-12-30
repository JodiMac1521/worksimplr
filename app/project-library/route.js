import { siteFooterMarkup } from '../marketing/site-footer-markup';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { siteHeaderContents } from '../marketing/site-header-markup';

export const dynamic = 'force-static';

export function GET() {
  const html = readFileSync(path.join(process.cwd(), 'public', 'project-library.html'), 'utf8');
  const css = readFileSync(path.join(process.cwd(), 'app', 'marketing', 'site-header.css'), 'utf8');
  const footerCss = readFileSync(path.join(process.cwd(), 'app', 'marketing', 'home.css'), 'utf8');
  const output = html
    .replace('</head>', `<style>${footerCss}
.ws-release-home footer{padding-block:0}.ws-release-home .release-footer{justify-content:flex-start}
${css}\n${readFileSync(path.join(process.cwd(), 'app', 'marketing', 'mobile-cleanup.css'), 'utf8')}
/* V2 typography: preserve technical monospace, script and existing sizes and layout. */
:root{--display:'DM Serif Display',Georgia,serif;--body:'DM Sans',system-ui,sans-serif}
h1,h2{font-family:var(--display);font-weight:400}
h3{font-family:var(--body);font-weight:700}
.eyebrow,.card .deliv span,.cat-head .count,.drawer h4{font-family:var(--body)}
</style></head>`)
    .replace(/<footer\b[\s\S]*?<\/footer>/, () => siteFooterMarkup)
    .replace('<body>', `<body><header class="ws-site-header">${siteHeaderContents({ isLibrary: true })}</header>`);
  return new Response(output, {
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Content-Security-Policy': "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; font-src 'self'; img-src 'self' data:; base-uri 'none'; frame-ancestors 'self'; form-action 'none'",
      'X-Content-Type-Options': 'nosniff',
    },
  });
}
