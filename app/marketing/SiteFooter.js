import { siteFooterMarkup } from './site-footer-markup';
import './home.css';

export default function SiteFooter() {
  return <div dangerouslySetInnerHTML={{ __html: siteFooterMarkup }} />;
}
