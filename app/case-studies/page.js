import SiteFooter from '../marketing/SiteFooter';
import SiteHeader from '../marketing/SiteHeader';
import markup from '../marketing/cases-markup';
import '../marketing/cases.css';
export const metadata = { alternates: { canonical: '/case-studies' }, title: 'Case Studies | Work Simplr', description: 'See how Work Simplr teams deliver product testing, data work, research, and more.' };
const macmillanCase = /<article\s+id="product-testing">[\s\S]*?<\/article>/;
const originalMacmillan = markup.match(macmillanCase)?.[0];
if (!originalMacmillan?.includes('MacMillan Learning') || !originalMacmillan.includes(' and accelerating their beta launch by 3 months') || !originalMacmillan.includes('<div><dt>Faster</dt><dd>3mo</dd></div>')) {
  throw new Error('Expected Macmillan case text not found');
}
const correctedMacmillan = originalMacmillan
  .replaceAll('MacMillan Learning', 'Macmillan Learning')
  .replace(' and accelerating their beta launch by 3 months', '')
  .replace('<div><dt>Faster</dt><dd>3mo</dd></div>', '');
const caseMarkup = markup.replace(macmillanCase, () => correctedMacmillan).replace(/<footer\b[\s\S]*?<\/footer>/, "");

export default function CaseStudies() { return <><SiteHeader /><div className="ws-release-cases" dangerouslySetInnerHTML={{ __html: caseMarkup }} /><SiteFooter /></>; }
