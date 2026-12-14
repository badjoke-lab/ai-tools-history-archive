import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Custom AI lifecycle research and sponsorship',
  description: 'See what a scoped AI product lifecycle research brief can cover: dated events, source links, and gaps for a defined tool list or category.',
  alternates: { canonical: '/partners/' }
};

const contact = 'https://docs.google.com/forms/d/13T-FA-pcN8DtE9PaEbrESCOoub2xOpK-NZ6BAfUIYx0/viewform?utm_source=ai-tools-history-archive&utm_medium=website&utm_campaign=partnerships';

export default function PartnersPage() {
  return (
    <main className="section static-page">
      <div className="container narrow-container">
        <p className="kicker">Data access and partnerships</p>
        <h1>Research AI product changes across a defined tool list</h1>
        <p className="lede small">
          The public archive is free to browse. If you are writing a report or reviewing a market,
          ask about a research brief scoped to a list of tools, a category, or a time period.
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
          <h2>What a custom brief can cover</h2>
          <p>
            A brief can bring together dated shutdowns, acquisitions, rebrands, or model
            retirements, with links to the public evidence and notes on what could not
            be verified. The <a href="/records/openai-assistants-api/">Assistants API record</a> shows
            how the archive separates dated events from sources.
          </p>
          <p>Scope, availability, timing, and any price are discussed before any work is agreed.</p>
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
            For a research brief, include the tools or category, the date range, and the
            question you need to answer. Please do not share private documents or credentials.
            This is an inquiry, not an order or payment page.
          </p>
          <a className="button" href={contact} target="_blank" rel="noopener noreferrer">
            Ask about a custom brief or sponsorship
          </a>
        </section>
      </div>
    </main>
  );
}
