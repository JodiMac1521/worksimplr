const PRODUCTION_ORIGIN = 'https://worksimplr.com';
const ALLOWED_PATHNAMES = new Set(['/', '/pricing', '/about', '/case-studies']);

export function isAnalyticsPage(origin, pathname) {
  return origin === PRODUCTION_ORIGIN && ALLOWED_PATHNAMES.has(pathname);
}

export function filterAnalyticsEvent(event) {
  if (event?.type !== 'pageview' || typeof event.url !== 'string') return null;

  try {
    const url = new URL(event.url);
    if (url.username || url.password || !isAnalyticsPage(url.origin, url.pathname)) {
      return null;
    }
    url.search = '';
    url.hash = '';
    return { ...event, url: url.href };
  } catch {
    return null;
  }
}
