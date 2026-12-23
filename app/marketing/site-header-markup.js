const nav = [
  ['How it works', '/#how'],
  ['Project Library', '/project-library'],
  ['Case Studies', '/case-studies'],
  ['Pricing', '/pricing'],
  ['Log in', '/login'],
];
const booking = 'https://calendar.app.google/9bunhtmcgdNbGzwr8';

export function siteHeaderContents({ isLibrary = false } = {}) {
  const links = nav.filter(([, href]) => !isLibrary || href !== '/pricing')
    .map(([label, href]) => `<a href="${href}"${isLibrary && href === '/project-library' ? ' aria-current="page"' : ''}>${label}</a>`).join('');
  return `<div class="ws-header-inner">
    <a class="ws-header-brand" href="/"><img src="/logo.png" width="36" height="35" alt=""><span>Work Simplr</span></a>
    <nav class="ws-header-links" aria-label="Main navigation">${links}</nav>
    <a class="ws-header-book" href="${booking}" target="_blank" rel="noopener noreferrer"><span class="ws-header-book-full">Book 15 minutes. Clear your plate.</span><span class="ws-header-book-short">Book 15 min</span></a>
    <details class="ws-header-menu"><summary>Menu</summary><nav aria-label="Mobile navigation">${links}</nav></details>
  </div>`;
}
