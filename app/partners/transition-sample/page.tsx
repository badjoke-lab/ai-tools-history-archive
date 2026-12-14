import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AI tool transition brief: sample',
  description: 'An example of the evidence and workflow decisions in a scoped AI tool transition brief.',
  alternates: { canonical: '/partners/transition-sample/' }
};

const examples = [
  {
    title: 'OpenAI Sora web and app',
    workflow: 'An editorial team needs copies of clips it previously created.',
    finding: 'Consumer web and app discontinued April 26, 2026. The developer API had a separate timeline and is not part of this finding.',
    action: 'Inventory existing local exports and review the provider’s remaining export instructions. If a clip is not already backed up, verify that the owning account can still export it; do not promise recovery or a fixed export window.',
    record: 'openai-sora-web-app',
    source: 'https://help.openai.com/en/articles/20001152-what-to-know-about-the-sora-discontinuation'
  },
  {
    title: 'Amazon CodeWhisperer',
    workflow: 'Engineering uses inline suggestions and needs to update workstation and onboarding instructions.',
    finding: 'CodeWhisperer became part of Amazon Q Developer on April 30, 2024. The brand transition was not the end of inline code suggestions.',
    action: 'Pilot the Amazon Q Developer setup on one supported IDE. Verify organization access and the specific features used before replacing internal setup instructions.',
    record: 'amazon-codewhisperer',
    source: 'https://docs.aws.amazon.com/amazonq/latest/qdeveloper-ug/doc-history.html'
  }
] as const;

export default function TransitionSamplePage() {
  return (
    <main className="section static-page">
      <div className="container narrow-container">
        <p className="kicker">Sample deliverable · public evidence, illustrative workflows</p>
        <h1>AI tool transition brief: sample</h1>
        <p className="lede small">A shutdown and a product integration call for different decisions. This sample shows how a review turns public lifecycle evidence into a workflow handoff, without claiming access to a customer’s accounts.</p>
        {examples.map((item) => (
          <section className="card static-card" key={item.record}>
            <h2>{item.title}</h2>
            <p><strong>Example workflow:</strong> {item.workflow}</p>
            <p><strong>Verified change:</strong> {item.finding}</p>
            <p><strong>Next step:</strong> {item.action}</p>
            <p><a href={`/records/${item.record}/`}>Archive record</a> · <a href={item.source}>Provider evidence</a></p>
          </section>
        ))}
        <section className="card static-card">
          <h2>What this does not verify</h2>
          <p>Actual account access, export success, contract rights, supported internal configurations, and the suitability of another vendor for your data are outside this sample.</p>
          <div className="actions"><a className="button secondary" href="/transition-evidence-sample.csv" download>Download evidence sample (CSV)</a><a className="button" href="/partners/#contact">See scope and ask about availability</a></div>
        </section>
      </div>
    </main>
  );
}
