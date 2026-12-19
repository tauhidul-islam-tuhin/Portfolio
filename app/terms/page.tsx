import type { Metadata } from 'next';
import InfoPage from '@/components/InfoPage';

export const metadata: Metadata = {
  title: 'Terms and Conditions | tauhid.me',
  description:
    'Terms and Conditions for using tauhid.me, the website and blog of Md. Tauhidul Islam Tuhin — content use, intellectual property, advertising and liability.',
  alternates: { canonical: '/terms' },
  openGraph: {
    title: 'Terms and Conditions | tauhid.me',
    description: 'Terms for using tauhid.me and its blog content.',
    url: 'https://www.tauhid.me/terms',
    siteName: 'tauhid.me',
    type: 'website'
  }
};

export default function TermsPage() {
  return (
    <InfoPage
      eyebrow="Legal"
      title="Terms and Conditions"
      intro="By accessing tauhid.me, you agree to these Terms and Conditions. If you do not agree, please do not use this website."
      updated="December 19, 2026"
    >
      <h2>About this website</h2>
      <p>
        tauhid.me is the personal website and blog of <strong>Md. Tauhidul Islam Tuhin</strong>, a
        digital marketer based in Bangladesh. It publishes educational content about digital
        marketing and earning money online, and information about advertising services (Meta Ads,
        Google Ads and TikTok Ads).
      </p>

      <h2>Use of content</h2>
      <p>
        All articles, text, graphics and other content on this site are the property of Md.
        Tauhidul Islam Tuhin unless otherwise stated, and are protected by copyright. You may read
        and share links to articles freely. You may quote short excerpts with clear attribution
        and a link back to the original article. Republishing full articles, copying content to
        another website, or using content commercially requires prior written permission.
      </p>

      <h2>Educational purpose only</h2>
      <p>
        Blog content is provided for general educational and informational purposes. It is not
        financial, legal or professional advice for your specific situation. Marketing platforms,
        policies and prices change frequently; always verify current details with the platform
        before acting. See also our <a href="/disclaimer">Disclaimer</a>, including the earnings
        disclaimer — no income is guaranteed.
      </p>

      <h2>Services</h2>
      <p>
        Descriptions of services on this site are general information, not a binding offer. Any
        advertising or consulting engagement is agreed separately in writing, including scope,
        fees, timelines and responsibilities. Results from advertising depend on many factors
        outside our control, including your product, pricing, market and budget, and are never
        guaranteed.
      </p>

      <h2>Advertising and affiliate links</h2>
      <p>
        This site may display third-party advertising (for example, Google AdSense) and may
        contain affiliate links. If you click an affiliate link and make a purchase, we may earn a
        commission at no extra cost to you. Advertising and affiliate relationships never change
        the price you pay. See the <a href="/disclaimer">Disclaimer</a> for full disclosure.
      </p>

      <h2>External links</h2>
      <p>
        This site links to external websites for reference. We do not control and are not
        responsible for their content, products or privacy practices. Visiting external sites is
        at your own risk.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        The website and its content are provided &ldquo;as is&rdquo; without warranties of any
        kind. To the fullest extent permitted by law, Md. Tauhidul Islam Tuhin is not liable for
        any loss or damage arising from your use of, or reliance on, this website or its content.
      </p>

      <h2>Privacy</h2>
      <p>
        Your use of this site is also governed by our{' '}
        <a href="/privacy-policy">Privacy Policy</a>, including how cookies and advertising
        cookies are used.
      </p>

      <h2>Changes to these terms</h2>
      <p>
        We may update these Terms from time to time. The &ldquo;Last updated&rdquo; date above
        shows the latest version. Continued use of the site after changes means you accept the
        updated Terms.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about these Terms? Email{' '}
        <a href="mailto:tauhidadexpert@gmail.com">tauhidadexpert@gmail.com</a> or visit the{' '}
        <a href="/contact">contact page</a>.
      </p>
    </InfoPage>
  );
}
