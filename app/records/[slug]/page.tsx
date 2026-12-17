import type { Metadata } from 'next';
import { ConfidenceBadge } from '@/components/ConfidenceBadge';
import { EventTimeline } from '@/components/EventTimeline';
import { EvidenceList } from '@/components/EvidenceList';
import { getStatusTone, StatusBadge } from '@/components/StatusBadge';
import { getAllRecords, getRecordBySlug } from '@/lib/records';

const siteUrl = 'https://ai-tools-history-archive.pages.dev';

const analysisPreviews: Record<string, { title: string; excerpt: string }> = {
  'openai-sora-web-app': {
    title: 'Replacing Sora for a storyboard deadline?',
    excerpt: 'For a sample workload of 18 five-second attempts, Runway Standard with Gen-4.5 fits the initial pilot, not the full workload. The free example compares another option and estimates staff effort. A second example shows how a 320-attempt workload changes the comparison.'
  },
  'amazon-codewhisperer': {
    title: 'Do your IDE instructions still work after the change?',
    excerpt: 'Product integration does not prove your team still has the same access. Pilot the successor on one supported workstation and test the sign-in path, inline suggestions, and the setup steps a new teammate would follow.'
  }
};

export function generateStaticParams() {
  return getAllRecords().map((record) => ({ slug: record.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const record = getRecordBySlug(slug);

  if (!record) {
    return {
      title: 'Record not found',
      robots: { index: false, follow: false }
    };
  }

  const title = `${record.name} history, status, and lifecycle events`;
  const description = `${record.summary} Current status: ${displayValue(record.status)}. Source-linked timeline and evidence.`;
  const canonicalPath = `/records/${record.slug}/`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalPath
    },
    openGraph: {
      title,
      description,
      url: canonicalPath,
      type: 'article',
      siteName: 'AI Tools History Archive'
    },
    twitter: {
      card: 'summary',
      title,
      description
    }
  };
}

function displayValue(value: string) {
  return value.replaceAll('_', ' ');
}

export default async function RecordDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const record = getRecordBySlug(slug);

  if (!record) {
    return (
      <main className="section">
        <div className="container">
          <a className="back-link" href="/records/">← Records</a>
          <h1>Record not found</h1>
          <p className="lede small">The requested record is not included in the current public seed dataset.</p>
        </div>
      </main>
    );
  }

  const preview = analysisPreviews[record.slug];
  const primaryEvidence = record.evidence[0];
  const relatedRecords = record.related_records
    .map((slug) => getRecordBySlug(slug))
    .filter(Boolean);
  const canonicalUrl = `${siteUrl}/records/${record.slug}/`;
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: `${record.name} lifecycle history`,
    description: record.summary,
    url: canonicalUrl,
    dateModified: record.last_reviewed_at,
    isPartOf: {
      '@type': 'WebSite',
      name: 'AI Tools History Archive',
      url: siteUrl
    },
    mainEntity: {
      '@type': 'Thing',
      name: record.name,
      alternateName: record.aliases,
      description: record.current_state,
      sameAs: record.last_known_url ? [record.last_known_url] : undefined
    },
    citation: record.evidence.map((item) => item.url)
  };

  return (
    <main className="section record-detail-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <div className="container detail-layout">
        <a className="back-link" href="/records/">← Records</a>

        <header className="detail-header evidence-detail-header">
          <div>
            <p className="kicker">{displayValue(record.entity_type)}</p>
            <h1>{record.name}</h1>
            <p className="lede small detail-lede">{record.summary}</p>
          </div>
          <div className="detail-status-stack">
            <StatusBadge label={record.status} tone={getStatusTone(record.status)} />
            <ConfidenceBadge confidence={record.confidence} />
            <span className="mini-label">Evidence {record.evidence.length}</span>
            <span className="mini-label">Reviewed {record.last_reviewed_at}</span>
          </div>
        </header>

        <section className="card detail-card current-state-card">
          <p className="kicker">Current state</p>
          <h2>{record.name}</h2>
          <p>{record.current_state}</p>
          {record.last_known_url ? (
            <p className="source-line">
              Last known URL: <a href={record.last_known_url}>{record.last_known_url}</a>
            </p>
          ) : null}
        </section>

        <section className="detail-two-column">
          <div className="card detail-card">
            <p className="kicker">Key facts</p>
            <dl className="fact-list compact-facts">
              <div><dt>Operator</dt><dd>{record.operator}</dd></div>
              <div><dt>Status</dt><dd>{displayValue(record.status)}</dd></div>
              <div><dt>Entity type</dt><dd>{displayValue(record.entity_type)}</dd></div>
              <div><dt>Country</dt><dd>{record.country ?? 'Unknown'}</dd></div>
              <div><dt>Launched</dt><dd>{record.launched_at ?? 'Unknown'}</dd></div>
              <div><dt>Ended / changed</dt><dd>{record.ended_at ?? 'Not confirmed'}</dd></div>
              <div><dt>URL status</dt><dd>{displayValue(record.current_url_status)}</dd></div>
              <div><dt>Last reviewed</dt><dd>{record.last_reviewed_at}</dd></div>
            </dl>
          </div>

          <div className="card detail-card evidence-summary-card">
            <p className="kicker">Primary evidence</p>
            {primaryEvidence ? (
              <>
                <h2>{primaryEvidence.title}</h2>
                <p>{primaryEvidence.publisher ?? 'Public source'} · {displayValue(primaryEvidence.source_type)} · {primaryEvidence.reliability} reliability</p>
                <a className="button secondary evidence-button" href={primaryEvidence.url}>Open source</a>
              </>
            ) : (
              <p>No evidence item is attached to this record.</p>
            )}
          </div>
        </section>

        <section className="card detail-card">
          <div className="section-heading-row compact-heading-row">
            <div>
              <p className="kicker">Timeline</p>
              <h2>Dated lifecycle events</h2>
            </div>
            <span className="mini-label">{record.events.length} events</span>
          </div>
          <EventTimeline events={record.events} />
        </section>

        <section className="card detail-card evidence-detail-card">
          <div className="section-heading-row compact-heading-row">
            <div>
              <p className="kicker">Evidence</p>
              <h2>Source links supporting this record</h2>
            </div>
            <span className="mini-label">{record.evidence.length} links</span>
          </div>
          <EvidenceList evidence={record.evidence} />
        </section>

        {record.known_unknowns && record.known_unknowns.length > 0 ? (
          <section className="card detail-card warning-card">
            <p className="kicker">Known unknowns</p>
            <ul className="simple-list">
              {record.known_unknowns.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ) : null}

        {relatedRecords.length > 0 ? (
          <section className="card detail-card">
            <p className="kicker">Related records</p>
            <div className="related-record-list">
              {relatedRecords.map((related) => related ? (
                <a href={`/records/${related.slug}/`} key={related.slug}>{related.name}</a>
              ) : null)}
            </div>
          </section>
        ) : null}

        {preview ? (
          <section className="card detail-card" aria-labelledby="analysis-preview-title">
            <p className="kicker">Free analysis excerpt · paid review prepared to order</p>
            <h2 id="analysis-preview-title">{preview.title}</h2>
            <p>{preview.excerpt}</p>
            <a className="button secondary" href={`/partners/transition-sample/?from=${encodeURIComponent(record.slug)}#${record.slug === 'openai-sora-web-app' ? 'storyboard-decision' : record.slug}`}>Read the related analysis and see pilot pricing</a>
            {record.slug === 'openai-sora-web-app' ? (
              <p><a href="/accepted-cut-calculator/">Estimate the cost per accepted clip</a> before choosing a replacement for a storyboard workflow. Inputs stay in this browser.</p>
            ) : null}
          </section>
        ) : null}

        <section className="card detail-card correction-card">
          <p className="kicker">Correction path</p>
          <h2>Found a better source or status change?</h2>
          <p>Use the submit page to report missing evidence, a changed status, a broken source link, or a correction for this record.</p>
          <a className="button secondary evidence-button" href="/submit/">Report correction</a>
        </section>
      </div>
    </main>
  );
}
