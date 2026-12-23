const BASE = 'https://worksimplr.com';
const PATHS = ['', '/pricing', '/about', '/project-library', '/case-studies', '/students'];

export default function sitemap() {
  return PATHS.map((path) => ({ url: `${BASE}${path}` }));
}
