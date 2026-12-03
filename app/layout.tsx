import type { Metadata } from 'next';
import './globals.css';

const siteUrl = 'https://ai-tools-history-archive.pages.dev';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'AI Tools History Archive',
    template: '%s — AI Tools History Archive'
  },
  description:
    'A source-linked archive for AI tool shutdowns, acquisitions, rebrands, API deprecations, model retirements, feature removals, and major product changes.',
  alternates: {
    canonical: '/'
  },
  openGraph: {
    title: 'AI Tools History Archive',
    description:
      'Track AI tool shutdowns, acquisitions, rebrands, API deprecations, model retirements, feature removals, and major product changes.',
    url: '/',
    siteName: 'AI Tools History Archive',
    type: 'website'
  },
  twitter: {
    card: 'summary',
    title: 'AI Tools History Archive',
    description:
      'Source-linked lifecycle records for AI tools, services, products, APIs, models, and features.'
  }
};

const navItems = [
  ['Records', '/records/'],
  ['Events', '/events/'],
  ['Categories', '/categories/'],
  ['Compare', '/compare/'],
  ['Stats', '/stats/'],
  ['Methodology', '/methodology/'],
  ['Submit', '/submit/'],
  ['About', '/about/'],
  ['Partners', '/partners/']
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="header">
          <div className="container header-inner">
            <a className="brand" href="/">AI Tools History Archive</a>
            <nav className="nav" aria-label="Primary navigation">
              {navItems.map(([label, href]) => (
                <a href={href} key={href}>{label}</a>
              ))}
            </nav>
          </div>
        </header>
        {children}
        <footer className="footer">
          <div className="container">
            Source-linked AI lifecycle archive. Early seed stage.
          </div>
        </footer>
      </body>
    </html>
  );
}
