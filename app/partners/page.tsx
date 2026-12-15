import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Custom AI lifecycle research and sponsorship',
  description: 'See what a scoped AI product lifecycle research brief can cover: dated events, source links, and gaps for a defined tool list or category.',
  alternates: { canonical: '/partners/' }
};

const contact = 'https://github.com/badjoke-lab/ai-tools-history-archive/issues/new?title=Transition%20brief%20availability';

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
          <h2 id="pilot-scope">One-time AI tool transition brief</h2>
          <p><strong>Indicative pilot price: US$99 for up to three public AI tools or product surfaces.</strong> Receive an HTML decision brief and evidence CSV: compare alternatives against your workflow, see estimated migration effort and operating costs with stated assumptions, and identify affected deliverables, owners, and go/no-go checks. We distinguish provider facts from estimates and account-level unknowns.</p>
          <p>This is research prepared to order, not an existing report for instant purchase. The source-linked archive stays free. Final scope and delivery date are confirmed before an order. No monitoring, implementation, account access, data recovery, or compliance certification is included. Vendor costs are separate from the review price.</p>
          <div className="actions"><a className="button secondary" href="/partners/transition-sample/">Read the sample transition brief</a></div>
        </section>
        <section className="card static-card">
          <h2>Sponsorship principles</h2>
          <p>
            Sponsorship opportunities, if offered, will be labeled and separated from
            editorial records. Sponsors cannot buy a status, confidence rating,
            evidence claim, or a change to the archive's factual history.
          </p>
        </section>
        <section className="card static-card" id="contact">
          <h2>Contact</h2>
          <p>
            Private quote requests are temporarily unavailable. You can ask about availability in a public GitHub issue. Do not include a client tool list, contact details, private documents, or credentials.
          </p>
          <a className="button" href={contact} target="_blank" rel="noopener noreferrer">
            Ask on GitHub (public)
          </a>
        </section>
      </div>
    </main>
  );
}
