import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Dataset licensing and sponsorship',
  description: 'Contact AI Tools History Archive about source-linked AI lifecycle datasets, research exports, and clearly labeled sponsorship opportunities.',
  alternates: { canonical: '/partners/' }
};

const contact = 'https://docs.google.com/forms/d/13T-FA-pcN8DtE9PaEbrESCOoub2xOpK-NZ6BAfUIYx0/viewform?utm_source=ai-tools-history-archive&utm_medium=website&utm_campaign=partnerships';

export default function PartnersPage() {
  return (
    <main className="section static-page">
      <div className="container narrow-container">
        <p className="kicker">Data access and partnerships</p>
        <h1>Structured AI lifecycle data and sponsorship inquiries</h1>
        <p className="lede small">
          Explore public records first. Organizations can inquire about custom exports,
          evidence-linked lifecycle research, or clearly identified sponsorship placements.
        </p>
        <section className="card static-card">
          <h2>Public information stays available</h2>
          <p>
            The source-linked records, event timelines, and available machine-readable
            exports are public. A commercial inquiry is not required to browse them.
          </p>
          <div className="actions">
            <a className="button secondary" href="/records/">Browse records</a>
            <a className="button secondary" href="/events/">Explore timeline</a>
          </div>
        </section>
        <section className="card static-card">
          <h2>Possible data services</h2>
          <p>
            Ask about scoped research exports, normalization of historical events,
            source verification, or organization-specific monitoring requirements.
            Availability, delivery terms, and any price are discussed individually;
            no paid feed or subscription is activated by visiting this page.
          </p>
        </section>
        <section className="card static-card">
          <h2>Sponsorship principles</h2>
          <p>
            Sponsorship opportunities, if offered, will be labeled and separated from
            editorial records. Sponsors cannot buy a status, confidence rating,
            evidence claim, or a change to the archive's factual history.
          </p>
        </section>
        <section className="card static-card">
          <h2>Contact</h2>
          <p>
            Describe the dataset scope, intended use, or placement you are interested in.
            This is an inquiry channel, not an order or payment page.
          </p>
          <a className="button" href={contact} target="_blank" rel="noopener noreferrer">
            Send a partnership inquiry
          </a>
        </section>
      </div>
    </main>
  );
}
