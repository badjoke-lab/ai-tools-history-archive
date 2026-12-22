import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AI tool transition brief: sample',
  description: 'AI tool migration brief examples: compare alternatives, estimate AI video cost per accepted clip, and check export, format, and workflow risks.',
  alternates: { canonical: '/partners/transition-sample/' }
};

const quoteLinks = {
  'openai-sora-web-app': 'https://docs.google.com/forms/d/e/1FAIpQLSfhYReFmg6-o6YUM6F8f_6z6UuVdcA1ZuAevmOn8gDHrUby7Q/viewform?usp=pp_url&entry.451968481=AI%20Tools%20History%20Archive&entry.1173713240=openai-sora-web-app',
  'amazon-codewhisperer': 'https://docs.google.com/forms/d/e/1FAIpQLSfhYReFmg6-o6YUM6F8f_6z6UuVdcA1ZuAevmOn8gDHrUby7Q/viewform?usp=pp_url&entry.451968481=AI%20Tools%20History%20Archive&entry.1173713240=amazon-codewhisperer'
} as const;
const directQuote = 'https://docs.google.com/forms/d/e/1FAIpQLSfhYReFmg6-o6YUM6F8f_6z6UuVdcA1ZuAevmOn8gDHrUby7Q/viewform?usp=pp_url&entry.451968481=AI%20Tools%20History%20Archive&entry.1173713240=ai-preview-direct';

const examples = [
  {
    title: 'OpenAI Sora web and app',
    workflow: 'An editorial team needs copies of clips it previously created.',
    finding: 'Consumer web and app discontinued April 26, 2026. The separate developer API ended September 24, 2026, according to OpenAI. Neither is a replacement for the other.',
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
          <section className="card static-card" key={item.record} id={item.record}>
            <h2>{item.title}</h2>
            <p><strong>Example workflow:</strong> {item.workflow}</p>
            <p><strong>Verified change:</strong> {item.finding}</p>
            <p><strong>Next step:</strong> {item.action}</p>
            {item.record === 'amazon-codewhisperer' ? (
              <p><strong>Release gate:</strong> before changing onboarding for every developer, ask one new user to install the supported tooling, sign in through the team’s approved path, and reproduce the inline-suggestion workflow on a non-sensitive project. Track installation, identity and feature failures separately. No account behavior is verified by this sample.</p>
            ) : null}
            <p><a href={`/records/${item.record}/`}>Archive record</a> · <a href={item.source}>Provider evidence</a></p>
            <p><a href="#pilot-summary">See the pilot scope and price</a> · <a href={quoteLinks[item.record]} target="_blank" rel="noopener noreferrer">Request a private quote</a></p>
          </section>
        ))}
        <section className="card static-card">
          <h2 id="storyboard-decision">Example decision: replace one storyboard workflow</h2>
          <p>Illustrative brief, not a customer case. A studio needs six five-second storyboard clips, budgeting three attempts per clip (18 attempts). It has local exports and edits outside the generation tool.</p>
          <ul>
            <li><strong>Adobe Firefly Standard:</strong> <a href="https://www.adobe.com/products/firefly/plans.html?loc=en_US">US list price US$9.99 per month</a> and 2,000 monthly credits. For native Firefly Video at 720p and 24fps, the published rate is 250 credits per five seconds, so eight whole attempts fit. Verify the chosen model, billing commitment, region, and rights. First pilot if the workflow already uses Adobe.</li>
            <li><strong>Runway Standard with Gen-4.5:</strong> <a href="https://runway.com/pricing">US$15 on monthly billing and 625 monthly credits</a>; <a href="https://help.runwayml.com/hc/en-us/articles/15124877443219-How-do-credits-work">60 credits per five seconds</a>. Ten whole attempts fit; 18 would need 1,080 credits before other usage. Suitable for a small pilot, not the full workload on that allocation.</li>
            <li><strong>Keep the existing editorial workflow:</strong> use local exports or storyboard stills as the deadline fallback. No new generation subscription is needed for this option; motion may not meet the original brief.</li>
          </ul>
          <p><strong>Migration effort:</strong> allow 3.5–7 staff hours for asset inventory, prompt recreation, clip checks and handoff. At an assumed US$60 per hour that is US$210–420 in labor, before tool fees, overages and taxes. This is an illustrative estimate, not measured customer work or the price of the brief.</p>
          <p><a href="#pilot-summary">See the pilot scope and price</a></p>
          <p><strong>Business impact &amp; decision gate:</strong> the producer preserves the existing cut while the editor tests two replacement clips for matching aspect ratio and frame rate, import, and brand consistency. If either fails, use the editorial fallback for the next review rather than delaying it. Confirm commercial-use terms before client delivery.</p>
        </section>
        <section className="card static-card" id="production-volume-example">
          <h2>Free comparison excerpt: budget by accepted clip</h2>
          <p>One US creator needs 80 accepted five-second clips per month. At four attempts per accepted clip, both alternatives must be evaluated against 320 attempts. This is a planning example, not a generation benchmark or a vendor quote.</p>
          <table>
            <caption>Same workload; verify contract and model before comparing prices</caption>
            <thead><tr><th scope="col">Option</th><th scope="col">What changes the effective cost</th></tr></thead>
            <tbody>
              <tr><th scope="row">Runway Max (web)</th><td><a href="https://help.runwayml.com/hc/en-us/articles/46974685288467-Creating-with-Gen-4-5">Gen-4.5 uses 12 credits per second</a>: a five-second attempt uses 60 credits, so 320 attempts require 19,200 credits. The <a href="https://help.runwayml.com/hc/en-us/articles/52068047744019-Unlimited-plan-is-switching-to-Max">Max monthly allowance of 9,500 credits</a> covers 158 whole attempts, leaving a nominal gap of 9,700 credits before rollover, extra credits, or other usage. The migration notice does not carry forward the legacy Explore entitlement; verify any account-specific model promotions separately.</td></tr>
              <tr><th scope="row">Adobe Firefly</th><td>Check whether the selected video model is covered by the <a href="https://www.adobe.com/products/firefly/plans.html?country=US">plan</a> or metered; do not treat a partner model as the native Firefly Video Model.</td></tr>
            </tbody>
          </table>
          <p>The <a href="https://help.runwayml.com/hc/en-us/articles/18053095835795-Unlimited-plan-details-Legacy">legacy Unlimited subscription</a> is moving to Max in stages from December 1, 2026. Runway describes the slower, no-credit legacy option as Unlimited Mode and also uses Explore Mode in its instructions and FAQ. Do not count them as two allowances: check what the specific account and tool display. The legacy plan includes 2,250 credits for credit-priced work; Credits Mode is faster and has higher limits. Veo 3 and 3.1 require credits. The figures above are only for credit-priced five-second Gen-4.5 jobs on Max web, not the API, enterprise terms, longer clips or other models.</p>
          <h3>Calculate AI video cost per usable clip before switching</h3>
          <p><a href="/accepted-cut-calculator/">Use the free browser-local accepted clip cost calculator</a> or <a href="/runway-max-production-budget/">compare a recurring budget and migration checklist</a>.</p>
          <ol>
            <li>Pick one repeatable shot type and write down duration, aspect ratio, codec and the checks an editor must pass. A generated preview is not yet an accepted cut.</li>
            <li>Count accepted outputs, rejected outputs, failed jobs and policy blocks separately. Check which attempts were billed, and include the time spent preparing prompts, sorting takes and reworking failed shots.</li>
            <li>Divide the sum of verified charges and labor by accepted cuts. List one-off migration costs separately. If no cut passes or a material rate is unknown, leave the all-in number unknown.</li>
          </ol>
          <p><strong>Worked example (illustrative):</strong> 24 attempts yield six accepted cuts. If 18 attempts cost US$0.50 each and handling took 45 minutes at US$60 per hour, usage and labor total US$54, or US$9 per accepted cut before subscriptions, taxes or switching costs. The 50-cent assumption is not a vendor rate.</p>
          <p>When replacing a video generator, compare the same delivery specification first. <a href="https://docs.dev.runwayml.com/guides/pricing/">Runway developer API pricing</a> is separate from its web subscription; <a href="https://helpx.adobe.com/creative-cloud/apps/generative-ai/generative-credits-faq.html">Adobe's model and format credit table</a> lists consumption, not a customer’s dollar cost. If your preferred tool fails a required import or usage-rights check, keep locally exported material or stills as a deadline fallback.</p>
          <p><a href="#pilot-summary">See the review scope and pilot price</a></p>
        </section>
        <section className="card static-card" id="pilot-summary">
          <h2>One-time review: US$99 indicative price</h2>
          <p>Up to three public AI products or surfaces, with a tailored comparison, migration costs and evidence. The preview is ready to read; the customer-specific report is prepared to order. The private form requests a quote only and does not take payment. Share only public product names and non-sensitive requirements. If you are expecting a reply, check your spam folder.</p>
          <h2>What this does not verify</h2>
          <p>Actual account access, export success, contract rights, supported internal configurations, and the suitability of another vendor for your data are outside this sample.</p>
          <div className="actions"><a className="button secondary" href="/transition-evidence-sample.csv" download>Download evidence sample (CSV)</a><a className="button" href="/partners/#pilot-scope">See scope and US$99 pilot pricing</a><a className="button" href={directQuote} target="_blank" rel="noopener noreferrer">Request a private quote</a></div>
        </section>
      </div>
    </main>
  );
}
