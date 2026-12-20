import type { Metadata } from 'next';
import InfoPage from '@/components/InfoPage';

export const metadata: Metadata = {
  title: 'About Md. Tauhidul Islam Tuhin | Digital Marketer, Bangladesh',
  description:
    'About Md. Tauhidul Islam Tuhin — a digital marketer from Bangladesh specialising in Meta Ads, Google Ads and TikTok Ads, and author of the tauhid.me blog on marketing and earning money online.',
  alternates: { canonical: '/about' },
  openGraph: {
    title: 'About Md. Tauhidul Islam Tuhin',
    description:
      'Digital marketer from Bangladesh specialising in Meta Ads, Google Ads and TikTok Ads, and author of the tauhid.me blog.',
    url: 'https://www.tauhid.me/about',
    siteName: 'tauhid.me',
    type: 'profile',
    images: [{ url: '/images/tuhin-portrait-office-dark.jpg', alt: 'Md. Tauhidul Islam Tuhin' }]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Md. Tauhidul Islam Tuhin',
    description: 'Digital marketer from Bangladesh specialising in Meta Ads, Google Ads and TikTok Ads.',
    images: ['/images/tuhin-portrait-office-dark.jpg']
  }
};

export default function AboutPage() {
  const personLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Md. Tauhidul Islam Tuhin',
    url: 'https://www.tauhid.me/about',
    image: 'https://www.tauhid.me/images/tuhin-portrait-office-dark.jpg',
    jobTitle: 'Digital Marketer',
    description:
      'Digital marketer from Bangladesh specialising in Meta Ads, Google Ads and TikTok Ads.',
    email: 'tauhidadexpert@gmail.com',
    telephone: '+8801791997966',
    address: { '@type': 'PostalAddress', addressCountry: 'BD' },
    sameAs: ['https://www.facebook.com/mdtauhidulislamtuhinn', 'https://www.linkedin.com/in/mdtauhidulislamtuhin/', 'https://maps.app.goo.gl/zSZntDwCBsDPUmBFA'],
    knowsAbout: ['Meta Ads', 'Google Ads', 'TikTok Ads', 'Digital Marketing', 'Marketing Automation']
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />
      <InfoPage
        eyebrow="About"
        title="About Md. Tauhidul Islam Tuhin"
        intro="I am Md. Tauhidul Islam Tuhin, a digital marketer from Bangladesh. I help businesses grow with paid advertising — Meta Ads, Google Ads and TikTok Ads — backed by practical tracking, testing and clear reporting."
      >
        <div className="flex flex-wrap items-center gap-5 rounded-3xl border border-white/10 bg-white/[0.03] p-6">
          <img
            src="/images/tuhin-portrait-office-dark.jpg"
            alt="Md. Tauhidul Islam Tuhin"
            className="h-24 w-24 rounded-2xl object-cover ring-2 ring-blue-500/40"
          />
          <div>
            <p className="text-xl font-extrabold text-white">Md. Tauhidul Islam Tuhin</p>
            <p className="mt-1 text-slate-400">Digital Marketer — Meta Ads · Google Ads · TikTok Ads</p>
            <p className="mt-1 text-slate-400">Bangladesh</p>
          </div>
        </div>

        <h2>What I do</h2>
        <p>
          My day-to-day work is planning, launching and improving paid advertising campaigns for
          businesses that want measurable results: leads, sales and customers — not vanity metrics.
          That includes audience and keyword research, ad creative testing, landing page feedback,
          conversion tracking and weekly optimisation based on real numbers.
        </p>
        <ul>
          <li><a href="/services/meta-ads-campaigns">Meta Ads campaigns</a> — Facebook and Instagram advertising</li>
          <li><a href="/services/google-ads-management">Google Ads management</a> — search, display and YouTube advertising</li>
          <li>TikTok Ads — short-form video advertising for brands and e-commerce</li>
          <li><a href="/services/tracking-analytics">Tracking &amp; analytics</a> — so every result can be measured honestly</li>
        </ul>

        <h2>Why I write this blog</h2>
        <p>
          The <a href="/blog">tauhid.me blog</a> is where I publish practical, step-by-step guides
          on digital marketing and earning money online — the same methods I use in real client
          work, explained in simple language. Many readers ask how to start earning online, how
          freelancing works, and how paid ads actually make money for a business. My articles
          answer those questions honestly: what works, what it costs, how long it takes, and what
          to avoid. There are no shortcuts and no guaranteed-income promises here — see my{' '}
          <a href="/disclaimer">earnings disclaimer</a>.
        </p>

        <h2>How I work</h2>
        <p>
          I believe in testing small, reading the data, and scaling only what is proven. Every
          recommendation on this site comes from that approach: clear structure, honest numbers,
          and steady improvement instead of hype.
        </p>

        <h2>Get in touch</h2>
        <p>
          Want help with your advertising, or have a question about an article? Email me at{' '}
          <a href="mailto:tauhidadexpert@gmail.com">tauhidadexpert@gmail.com</a>, message me on{' '}
          <a href="https://wa.me/8801791997966" target="_blank" rel="noopener noreferrer">
            WhatsApp (+880 1791-997966)
          </a>
          , or use the <a href="/contact">contact page</a>. You can also find me on 
          <a href="https://www.facebook.com/mdtauhidulislamtuhinn" target="_blank" rel="me noopener noreferrer">Facebook</a>, 
          <a href="https://www.linkedin.com/in/mdtauhidulislamtuhin/" target="_blank" rel="me noopener noreferrer">LinkedIn</a>, and 
          <a href="https://maps.app.goo.gl/zSZntDwCBsDPUmBFA" target="_blank" rel="noopener noreferrer">Google Maps</a>.
        </p>
      </InfoPage>
    </>
  );
}
