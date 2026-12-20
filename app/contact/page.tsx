import type { Metadata } from 'next';
import InfoPage from '@/components/InfoPage';

export const metadata: Metadata = {
  title: 'Contact | Md. Tauhidul Islam Tuhin — tauhid.me',
  description:
    'Contact Md. Tauhidul Islam Tuhin for Meta Ads, Google Ads and TikTok Ads services, or questions about the tauhid.me blog. Email tauhidadexpert@gmail.com or WhatsApp +880 1791-997966.',
  alternates: { canonical: '/contact' },
  openGraph: {
    title: 'Contact Md. Tauhidul Islam Tuhin',
    description: 'Email tauhidadexpert@gmail.com or WhatsApp +880 1791-997966.',
    url: 'https://www.tauhid.me/contact',
    siteName: 'tauhid.me',
    type: 'website',
    images: [{ url: '/images/tuhin-portrait-office-dark.jpg', alt: 'Md. Tauhidul Islam Tuhin' }]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact Md. Tauhidul Islam Tuhin',
    description: 'Email tauhidadexpert@gmail.com or WhatsApp +880 1791-997966.',
    images: ['/images/tuhin-portrait-office-dark.jpg']
  }
};

export default function ContactPage() {
  const contactLd = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Contact Md. Tauhidul Islam Tuhin',
    url: 'https://www.tauhid.me/contact',
    mainEntity: {
      '@type': 'Person',
      name: 'Md. Tauhidul Islam Tuhin',
      email: 'tauhidadexpert@gmail.com',
      telephone: '+8801791997966',
      address: { '@type': 'PostalAddress', addressCountry: 'BD' },
      sameAs: ['https://www.facebook.com/mdtauhidulislamtuhinn', 'https://www.linkedin.com/in/mdtauhidulislamtuhin/', 'https://maps.app.goo.gl/zSZntDwCBsDPUmBFA']
    }
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(contactLd) }} />
      <InfoPage
        eyebrow="Contact"
        title="Contact Me"
        intro="Questions about Meta Ads, Google Ads or TikTok Ads for your business — or about an article on this blog? Reach me directly using any option below. I read every message myself."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <a
            href="mailto:tauhidadexpert@gmail.com"
            className="block rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-blue-500/40"
          >
            <p className="text-sm font-bold uppercase tracking-widest text-blue-300">Email</p>
            <p className="mt-2 font-bold text-white">tauhidadexpert@gmail.com</p>
            <p className="mt-1 text-sm text-slate-400">Best for project details and documents.</p>
          </a>
          <a
            href="https://wa.me/8801791997966"
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-blue-500/40"
          >
            <p className="text-sm font-bold uppercase tracking-widest text-blue-300">WhatsApp</p>
            <p className="mt-2 font-bold text-white">+880 1791-997966</p>
            <p className="mt-1 text-sm text-slate-400">Fastest way to reach me for a quick question.</p>
          </a>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <a href="https://www.facebook.com/mdtauhidulislamtuhinn" target="_blank" rel="me noopener noreferrer" className="block rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-blue-500/40">
            <p className="text-sm font-bold uppercase tracking-widest text-blue-300">Facebook</p>
            <p className="mt-2 font-bold text-white">Md. Tauhidul Islam Tuhin</p>
          </a>
          <a href="https://www.linkedin.com/in/mdtauhidulislamtuhin/" target="_blank" rel="me noopener noreferrer" className="block rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-blue-500/40">
            <p className="text-sm font-bold uppercase tracking-widest text-blue-300">LinkedIn</p>
            <p className="mt-2 font-bold text-white">Md. Tauhidul Islam Tuhin</p>
          </a>
          <a href="https://maps.app.goo.gl/zSZntDwCBsDPUmBFA" target="_blank" rel="noopener noreferrer" className="block rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-blue-500/40">
            <p className="text-sm font-bold uppercase tracking-widest text-blue-300">Google Maps</p>
            <p className="mt-2 font-bold text-white">Find me on Google Maps</p>
          </a>
        </div>

        <h2>Send a message</h2>
        <p>
          Prefer a form? Use the <a href="/#contact">contact form on the homepage</a> and tell me
          about your business, your goal, and which service you are interested in —{' '}
          <a href="/services/meta-ads-campaigns">Meta Ads</a>,{' '}
          <a href="/services/google-ads-management">Google Ads</a>, TikTok Ads or{' '}
          <a href="/services/tracking-analytics">tracking &amp; analytics</a>.
        </p>

        <h2>Before you write</h2>
        <ul>
          <li>For advertising work, include your website or page link and your approximate monthly budget — it helps me reply with a realistic plan.</li>
          <li>For blog questions, include the article link so I can answer in context.</li>
          <li>I do not sell guaranteed-income schemes. If you are looking for honest guidance on earning money online, start with the <a href="/blog">blog</a> and read the <a href="/disclaimer">disclaimer</a>.</li>
        </ul>

        <p>
          Based in Bangladesh, working with clients online. Your details are handled as described
          in the <a href="/privacy-policy">Privacy Policy</a>.
        </p>
      </InfoPage>
    </>
  );
}
