import './globals.css';

export const metadata = {
  metadataBase: new URL('https://worksimplr.com'),
  title: 'Work Simplr | Managed projects with paid student teams',
  description: 'Work Simplr runs market research, product testing, and data cleanup projects with paid, on-demand student teams. AI helps scope the work; we train and manage the team.',
  themeColor: '#0A2342',
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://worksimplr.com/#organization",
  "name": "Work Simplr",
  "url": "https://worksimplr.com",
  "logo": "https://worksimplr.com/logo.png",
  "description": "Work Simplr runs managed market research, product testing, and data cleanup projects with paid, on-demand student teams.",
  "foundingDate": "2021",
  "sameAs": [
    "https://www.linkedin.com/company/68873365/",
    "https://www.facebook.com/worksimplrUS/",
    "https://www.instagram.com/worksimplr/",
    "https://x.com/worksimplr"
  ],
  "contactPoint": {
    "@type": "ContactPoint",
    "contactType": "sales",
    "email": "jodi@worksimplr.com"
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300&display=swap"
          rel="stylesheet"
        />
        <script id="schema-organization" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema).replace(/</g, '\\u003c') }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
