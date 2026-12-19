import type { Metadata } from 'next';
import InfoPage from '@/components/InfoPage';

export const metadata: Metadata = {
  title: 'Disclaimer — Earnings & Affiliate Disclosure | tauhid.me',
  description:
    'Disclaimer for tauhid.me: earnings disclaimer (no guaranteed income from online earning methods), affiliate disclosure, advertising disclosure and general content disclaimer.',
  alternates: { canonical: '/disclaimer' },
  openGraph: {
    title: 'Disclaimer | tauhid.me',
    description: 'Earnings disclaimer, affiliate disclosure and general disclaimer for tauhid.me.',
    url: 'https://www.tauhid.me/disclaimer',
    siteName: 'tauhid.me',
    type: 'website'
  }
};

export default function DisclaimerPage() {
  return (
    <InfoPage
      eyebrow="Legal"
      title="Disclaimer"
      intro="Please read this disclaimer carefully. It explains the limits of the information on tauhid.me, especially articles about earning money online."
      updated="December 19, 2026"
    >
      <h2>General disclaimer</h2>
      <p>
        All content on tauhid.me — including blog articles about digital marketing, freelancing
        and earning money online — is provided for general educational and informational purposes
        only. While we work to keep information accurate and up to date, we make no warranties
        about completeness, reliability or suitability for your particular situation. Any action
        you take based on this content is strictly at your own risk.
      </p>

      <h2>Earnings disclaimer — no guaranteed income</h2>
      <p>
        <strong>
          Nothing on this website is a promise or guarantee of income, profit or business results.
        </strong>{' '}
        Articles explaining how people earn money online — through freelancing, affiliate
        marketing, advertising, content creation or any other method — describe possibilities,
        not certainties.
      </p>
      <ul>
        <li>Your results depend on your skills, effort, experience, budget, market and timing.</li>
        <li>Many people who try online earning methods earn little or nothing, especially at the start.</li>
        <li>Any income figures, examples or case results mentioned are illustrative of what is possible, not typical or promised outcomes.</li>
        <li>Never spend money you cannot afford to lose on courses, tools or advertising based on any article here.</li>
      </ul>
      <p>
        If anyone guarantees you a fixed income from an online method, treat it as a warning sign
        of a scam. This website will never ask you to pay for a &ldquo;guaranteed income&rdquo;
        scheme.
      </p>

      <h2>Advertising results disclaimer</h2>
      <p>
        Examples of advertising performance (such as return on ad spend, cost per lead or
        conversion rates) reflect specific campaigns, budgets and markets. They do not guarantee
        that your campaigns will achieve the same results.
      </p>

      <h2>Affiliate disclosure</h2>
      <p>
        Some links on this website may be affiliate links. If you click such a link and buy a
        product or service, we may earn a commission at <strong>no extra cost to you</strong>.
        Affiliate commissions help cover the cost of running this blog. We only mention tools and
        services we believe are genuinely useful, and affiliate relationships do not influence the
        honesty of our content. Always do your own research before buying anything.
      </p>

      <h2>Advertising disclosure</h2>
      <p>
        This website may display third-party advertisements, including Google AdSense ads.
        Advertisements are served by third parties and their appearance here is not an endorsement
        of the advertised products or services. How advertising cookies work is explained in our{' '}
        <a href="/privacy-policy">Privacy Policy</a>.
      </p>

      <h2>External links disclaimer</h2>
      <p>
        This site may link to external websites. We have no control over their content or
        availability and accept no responsibility for them.
      </p>

      <h2>Professional advice</h2>
      <p>
        Content on this site is not financial, legal, tax or other professional advice. Consult a
        qualified professional for advice about your specific circumstances.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about this disclaimer? Email{' '}
        <a href="mailto:tauhidadexpert@gmail.com">tauhidadexpert@gmail.com</a> or visit the{' '}
        <a href="/contact">contact page</a>.
      </p>
    </InfoPage>
  );
}
