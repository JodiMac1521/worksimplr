import homepageMarkup from './home-markup';

const homepageFooter = homepageMarkup.match(/<footer>[\s\S]*?<\/footer>/)?.[0];
if (!homepageFooter) throw new Error('Expected Work Simplr homepage footer');
export const siteFooterMarkup = '<div class="ws-release-home">' + homepageFooter + '</div>';
