import type { Metadata } from 'next';
import InfoPage from '@/components/InfoPage';

export const metadata: Metadata = {
  title: 'Privacy Policy | tauhid.me',
  description:
    'Privacy Policy for tauhid.me — what information is collected, how cookies and Google AdSense advertising cookies are used, and how to contact Md. Tauhidul Islam Tuhin about your data.',
  alternates: { canonical: '/privacy-policy' },
  openGraph: {
    title: 'Privacy Policy | tauhid.me',
    description: 'How tauhid.me collects, uses and protects visitor information, including cookies and Google AdSense.',
    url: 'https://www.tauhid.me/privacy-policy',
    siteName: 'tauhid.me',
    type: 'website'
  }
};

export default function PrivacyPolicyPage() {
  return (
    <InfoPage
      eyebrow="Legal"
      title="Privacy Policy"
      intro="This Privacy Policy explains what information tauhid.me collects, how it is used, and the choices you have. By using this website, you agree to the practices described here."
      updated="December 19, 2026"
    >
      <h2>Who we are</h2>
      <p>
        tauhid.me is the personal website and blog of <strong>Md. Tauhidul Islam Tuhin</strong>, a
        digital marketer based in Bangladesh. For any privacy question, contact{' '}
        <a href="mailto:tauhidadexpert@gmail.com">tauhidadexpert@gmail.com</a>.
      </p>

      <h2>Information we collect</h2>
      <ul>
        <li>
          <strong>Information you provide:</strong> when you use the contact form or email us, we
          receive the details you send — typically your name, email address and message.
        </li>
        <li>
          <strong>Log data:</strong> like most websites, our hosting provider may automatically
          record your IP address, browser type, device information, referring pages and the time
          of your visit, for security and basic statistics.
        </li>
        <li>
          <strong>Cookies:</strong> small text files stored on your device, described in the next
          section.
        </li>
      </ul>
      <p>We do not sell your personal information.</p>

      <h2>Cookies and advertising (Google AdSense)</h2>
      <p>
        This website may display advertising served by <strong>Google AdSense</strong>. Google and
        its partners use cookies — including the <strong>DoubleClick (DART) cookie</strong> — to
        serve ads based on your visits to this and other websites, to measure ad performance, and
        to limit how often you see the same ad.
      </p>
      <ul>
        <li>
          Third-party vendors, including Google, use cookies to serve ads based on a user&apos;s
          prior visits to this website or other websites.
        </li>
        <li>
          Google&apos;s use of advertising cookies enables it and its partners to serve ads to you
          based on your visit to this site and/or other sites on the Internet.
        </li>
        <li>
          You may opt out of personalised advertising by visiting{' '}
          <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">
            Google Ads Settings
          </a>
          . You can also opt out of some third-party vendors&apos; use of cookies for personalised
          advertising at{' '}
          <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer">
            aboutads.info/choices
          </a>
          .
        </li>
        <li>
          You can disable cookies in your browser settings at any time. Some parts of the site
          may not work as intended without cookies.
        </li>
      </ul>
      <p>
        For more information on how Google uses data from sites that use its services, see{' '}
        <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">
          How Google uses information from sites or apps that use our services
        </a>
        .
      </p>

      <h2>Analytics</h2>
      <p>
        We may use analytics tools such as Google Analytics to understand, in aggregate, which
        articles visitors read and how they find the site. Analytics data is used to improve
        content and is not used to identify you personally.
      </p>

      <h2>How we use your information</h2>
      <ul>
        <li>To reply to your messages and enquiries.</li>
        <li>To operate, secure and improve the website and its content.</li>
        <li>To display advertising and measure its performance, as described above.</li>
      </ul>

      <h2>Third-party links</h2>
      <p>
        Articles may link to external websites (for example, tools or platforms we mention). We
        are not responsible for the privacy practices or content of those websites. Please review
        their privacy policies.
      </p>

      <h2>Data retention and your rights</h2>
      <p>
        Contact messages are kept only as long as needed to handle your enquiry and maintain
        business records. You may request access to, correction of, or deletion of your personal
        information by emailing{' '}
        <a href="mailto:tauhidadexpert@gmail.com">tauhidadexpert@gmail.com</a>.
      </p>

      <h2>Children&apos;s privacy</h2>
      <p>
        This website is intended for a general audience and is not directed at children under 13.
        We do not knowingly collect personal information from children.
      </p>

      <h2>Changes to this policy</h2>
      <p>
        We may update this Privacy Policy from time to time. The &ldquo;Last updated&rdquo; date
        at the top of this page shows the latest version. Continued use of the site after changes
        means you accept the updated policy.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about this Privacy Policy? Email{' '}
        <a href="mailto:tauhidadexpert@gmail.com">tauhidadexpert@gmail.com</a> or visit the{' '}
        <a href="/contact">contact page</a>.
      </p>
    </InfoPage>
  );
}
