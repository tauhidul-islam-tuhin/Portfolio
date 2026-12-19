import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

interface InfoPageProps {
  eyebrow: string;
  title: string;
  intro: string;
  updated?: string;
  children: React.ReactNode;
}

/** Shared shell for About / Contact / Privacy / Terms / Disclaimer pages. */
export default function InfoPage({ eyebrow, title, intro, updated, children }: InfoPageProps) {
  return (
    <main className="min-h-screen bg-[#030712]">
      <Navbar />
      <section className="relative px-6 pt-36 pb-24">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-96 overflow-hidden">
          <div className="absolute -top-40 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-blue-600/15 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-3xl">
          <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
            <a href="/" className="hover:text-blue-300">Home</a>
            <span className="mx-2">/</span>
            <span className="text-slate-300">{title}</span>
          </nav>
          <span className="mt-8 inline-block rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-blue-300">
            {eyebrow}
          </span>
          <h1 className="mt-5 text-3xl md:text-5xl font-black tracking-tight text-white leading-[1.12]">{title}</h1>
          <p className="mt-5 text-lg text-slate-400 leading-relaxed">{intro}</p>
          {updated && <p className="mt-4 font-mono text-sm text-slate-500">Last updated: {updated}</p>}

          <div
            className="mt-10 text-slate-300 leading-relaxed
              [&_h2]:mt-10 [&_h2]:mb-3 [&_h2]:text-2xl [&_h2]:font-extrabold [&_h2]:text-white
              [&_h3]:mt-7 [&_h3]:mb-2 [&_h3]:text-lg [&_h3]:font-bold [&_h3]:text-white
              [&_p]:mt-4
              [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6
              [&_ol]:mt-4 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-6
              [&_a]:font-semibold [&_a]:text-blue-300 [&_a:hover]:text-blue-200
              [&_strong]:text-white"
          >
            {children}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
