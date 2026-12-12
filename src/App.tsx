import { ArrowRight, BookOpen, Brain, CalendarClock, CreditCard, Download, FileText, ShieldCheck, Sparkles } from 'lucide-react';

const DOWNLOAD_URL =
  import.meta.env.VITE_DOWNLOAD_URL ||
  'https://expo.dev/accounts/brion312/projects/studyflow/builds/df87f239-9b9c-4d19-9451-bd02bed82a46';
const VERSION = import.meta.env.VITE_VERSION || '1.0.5';
const DISCORD = 'https://discord.gg/MwjpYSA5jg';
const SITE = 'https://port.itsazstudio.xyz';

const features = [
  {
    icon: FileText,
    title: 'Import your documents',
    desc: 'Upload PDF, PPTX, or DOCX files and turn them into study material you can actually use.',
  },
  {
    icon: BookOpen,
    title: 'Study guides',
    desc: 'Get a clear guide from your document so you can review the important points faster.',
  },
  {
    icon: Brain,
    title: 'Flashcards & quizzes',
    desc: 'Practice with generated flashcards and quizzes built from the content you uploaded.',
  },
  {
    icon: CalendarClock,
    title: 'Planner & reminders',
    desc: 'Track deadlines and keep your study routine organized in one place.',
  },
  {
    icon: CreditCard,
    title: 'Simple credits',
    desc: 'Free daily credits to start, with plan and credit-pack options when you need more.',
  },
  {
    icon: ShieldCheck,
    title: 'Your account, your progress',
    desc: 'Sign in to keep your study packs, profile, and balance synced to your account.',
  },
];

function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-line/80 bg-ink/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5">
        <a href="/" className="flex items-center gap-3 rounded-lg">
          <img src="/icon.png" alt="" width={36} height={36} className="h-9 w-9 rounded-xl" />
          <span className="font-display text-[17px] font-semibold tracking-[-0.01em]">
            Study<span className="text-muted">Flow</span>
          </span>
        </a>
        <nav aria-label="Main" className="flex items-center gap-1">
          <a href="#features" className="hidden rounded-lg px-3 py-2 text-sm text-muted transition-colors hover:bg-panel hover:text-text sm:inline-flex">Features</a>
          <a href={DISCORD} target="_blank" rel="noopener noreferrer" className="hidden rounded-lg px-3 py-2 text-sm text-muted transition-colors hover:bg-panel hover:text-text sm:inline-flex">Support</a>
          <a
            href={DOWNLOAD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-1 inline-flex items-center gap-2 rounded-lg border border-gold/45 px-4 py-2 text-sm font-medium text-gold transition-colors hover:bg-gold hover:text-gold-ink"
          >
            <Download size={16} aria-hidden="true" />
            <span>Download</span>
          </a>
        </nav>
      </div>
    </header>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-ink text-text">
      <Header />

      <main>
        <section className="hero border-b border-line">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-[1.1fr_0.9fr] md:items-center md:py-28">
            <div className="animate-fade-up">
              <div className="inline-flex items-center gap-2 rounded-full border border-line bg-panel px-3 py-1.5 text-xs text-muted">
                <Sparkles size={14} aria-hidden="true" className="text-gold" />
                <span>Android preview • v{VERSION}</span>
              </div>
              <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-6xl">
                Study smarter.
                <span className="block text-muted">Flow through it.</span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-7 text-muted sm:text-lg">
                StudyFlow turns your documents into study guides, flashcards, and quizzes — so you spend less time organizing and more time learning.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={DOWNLOAD_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-gold px-6 py-3.5 text-sm font-semibold text-gold-ink transition-opacity hover:opacity-90"
                >
                  <Download size={18} aria-hidden="true" />
                  Download for Android
                </a>
                <a
                  href="#features"
                  className="inline-flex items-center gap-2 rounded-xl border border-line bg-panel px-6 py-3.5 text-sm font-medium text-text transition-colors hover:border-white/30"
                >
                  See features
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
              </div>

              <p className="mt-4 text-xs text-muted">
                Version {VERSION} • Android APK install link • Free daily credits included
              </p>
            </div>

            <div className="animate-fade-up delay-2">
              <div className="rounded-3xl border border-line bg-panel p-6 sm:p-8">
                <div className="flex items-center gap-4">
                  <img src="/icon.png" alt="StudyFlow app icon" width={72} height={72} className="h-[72px] w-[72px] rounded-2xl border border-line" />
                  <div>
                    <p className="font-display text-2xl font-semibold tracking-[-0.02em]">StudyFlow</p>
                    <p className="mt-1 text-sm text-muted">by ItsAzStudio</p>
                  </div>
                </div>

                <div className="mt-8 space-y-4">
                  {[
                    'Upload a document',
                    'Get a guide, flashcards, and a quiz',
                    'Track your study plan',
                  ].map((step, i) => (
                    <div key={step} className="flex items-start gap-3">
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line bg-panel2 font-mono text-xs text-muted">
                        {i + 1}
                      </div>
                      <p className="pt-0.5 text-sm text-muted">{step}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 rounded-2xl border border-line bg-ink px-4 py-4">
                  <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted">Latest release</p>
                  <div className="mt-2 flex items-end justify-between gap-4">
                    <div>
                      <p className="font-display text-3xl font-semibold">v{VERSION}</p>
                      <p className="mt-1 text-sm text-muted">Manual GCash plans & credit packs</p>
                    </div>
                    <a href={DOWNLOAD_URL} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-gold hover:text-gold-deep">
                      Get update →
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="border-b border-line">
          <div className="mx-auto max-w-6xl px-5 py-20">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">Features</p>
              <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.02em] sm:text-4xl">
                Built for real study sessions.
              </h2>
              <p className="mt-4 text-base leading-7 text-muted">
                Everything you need to go from raw notes to something you can actually review.
              </p>
            </div>

            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((f) => {
                const Icon = f.icon;
                return (
                  <article key={f.title} className="card-interactive rounded-2xl border border-line bg-panel p-6">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-panel2 text-gold">
                      <Icon size={18} aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 font-display text-xl font-semibold tracking-[-0.01em]">{f.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted">{f.desc}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="border-b border-line">
          <div className="mx-auto grid max-w-6xl gap-6 px-5 py-20 md:grid-cols-2">
            <div className="rounded-2xl border border-line bg-panel p-6 sm:p-8">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">Install</p>
              <h2 className="mt-4 font-display text-2xl font-semibold tracking-[-0.02em]">How to install</h2>
              <ol className="mt-6 space-y-4 text-sm text-muted">
                <li className="flex gap-3"><span className="font-mono text-gold">1.</span><span>Download the Android build using the button below.</span></li>
                <li className="flex gap-3"><span className="font-mono text-gold">2.</span><span>Open the downloaded file on your Android device.</span></li>
                <li className="flex gap-3"><span className="font-mono text-gold">3.</span><span>If asked, allow install from your browser/file manager, then install.</span></li>
                <li className="flex gap-3"><span className="font-mono text-gold">4.</span><span>Open StudyFlow and sign in to start studying.</span></li>
              </ol>
            </div>

            <div className="rounded-2xl border border-line bg-panel p-6 sm:p-8">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">Download</p>
              <h2 className="mt-4 font-display text-2xl font-semibold tracking-[-0.02em]">Get the latest update</h2>
              <p className="mt-4 text-sm leading-6 text-muted">
                Download the current StudyFlow Android build. When a new version is released, this page will point to the latest update.
              </p>
              <div className="mt-6 rounded-xl border border-line bg-ink px-4 py-4">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium">StudyFlow for Android</p>
                    <p className="mt-1 text-xs text-muted">Version {VERSION} • Preview build</p>
                  </div>
                  <span className="rounded-full border border-line px-2.5 py-1 font-mono text-[11px] text-muted">APK</span>
                </div>
              </div>
              <a
                href={DOWNLOAD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gold px-6 py-3.5 text-sm font-semibold text-gold-ink transition-opacity hover:opacity-90"
              >
                <Download size={18} aria-hidden="true" />
                Download StudyFlow v{VERSION}
              </a>
              <p className="mt-3 text-center text-xs text-muted">
                Need help? <a href={DISCORD} target="_blank" rel="noopener noreferrer" className="text-text underline decoration-line underline-offset-4 hover:decoration-gold">Join Discord</a>
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <img src="/icon.png" alt="" width={28} height={28} className="h-7 w-7 rounded-lg" />
            <p className="text-sm text-muted">© {new Date().getFullYear()} ItsAzStudio. StudyFlow.</p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-sm text-muted">
            <a href={SITE} target="_blank" rel="noopener noreferrer" className="hover:text-text">Portfolio</a>
            <a href={DISCORD} target="_blank" rel="noopener noreferrer" className="hover:text-text">Discord</a>
            <a href={DOWNLOAD_URL} target="_blank" rel="noopener noreferrer" className="hover:text-text">Download</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
