import { siteHeaderContents } from './site-header-markup';
import './site-header.css';
import './mobile-cleanup.css';

export default function SiteHeader() {
  return <header className="ws-site-header" dangerouslySetInnerHTML={{ __html: siteHeaderContents() }} />;
}
