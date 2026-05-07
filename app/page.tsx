// TODO: replace these with the real values
const LINKEDIN_URL = "https://www.linkedin.com/school/mlr-institute-of-technology/";
const YOUTUBE_VIDEO_ID = "dQw4w9WgXcQ";

const WEBSITE_URL = "https://mlrit.ac.in";
const BROCHURE_PATH = "/brochure.pdf";

export default function Home() {
  return (
    <main className="flex flex-1 w-full flex-col items-center px-5 pt-12 pb-10 sm:pt-16">
      <div className="w-full max-w-md flex flex-col items-center">
        <Header />

        <section className="mt-10 w-full flex flex-col gap-3" aria-label="Quick links">
          <LinkCard
            href={BROCHURE_PATH}
            label="Download Brochure"
            sublabel="PDF · Programs & campus info"
            icon={<DownloadIcon />}
            download
          />

          <LinkCard
            href={WEBSITE_URL}
            label="Visit Website"
            sublabel="mlrit.ac.in"
            icon={<GlobeIcon />}
            external
          />

          <LinkCard
            href={LINKEDIN_URL}
            label="LinkedIn"
            sublabel="Follow our college page"
            icon={<LinkedInIcon />}
            external
          />

          <VideoCard videoId={YOUTUBE_VIDEO_ID} />
        </section>

        <footer className="mt-10 text-xs text-[color:var(--foreground-muted)] tracking-wide">
          © {new Date().getFullYear()} MLR Institute of Technology
        </footer>
      </div>
    </main>
  );
}

function Header() {
  return (
    <div className="flex flex-col items-center text-center">
      <div
        aria-hidden
        className="h-16 w-16 rounded-full bg-[color:var(--accent-soft)] flex items-center justify-center ring-1 ring-[color:var(--accent)]/20"
      >
        <span className="font-[family-name:var(--font-display)] text-[color:var(--accent)] text-2xl font-bold tracking-tight">
          M
        </span>
      </div>

      <h1 className="mt-5 font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-[color:var(--foreground)]">
        MLRIT
      </h1>
      <p className="mt-1.5 text-sm text-[color:var(--foreground-muted)] leading-relaxed max-w-[18rem]">
        MLR Institute of Technology
      </p>
    </div>
  );
}

type LinkCardProps = {
  href: string;
  label: string;
  sublabel?: string;
  icon: React.ReactNode;
  external?: boolean;
  download?: boolean;
};

function LinkCard({ href, label, sublabel, icon, external, download }: LinkCardProps) {
  const externalProps = external
    ? { target: "_blank" as const, rel: "noopener noreferrer" }
    : {};
  const downloadProps = download ? { download: "" } : {};

  return (
    <a
      href={href}
      {...externalProps}
      {...downloadProps}
      className="group flex items-center gap-4 min-h-[64px] w-full rounded-2xl bg-[color:var(--surface)] border border-[color:var(--border-strong)] px-4 py-3.5 transition-all duration-200 hover:border-[color:var(--accent)] hover:-translate-y-0.5 hover:shadow-[0_4px_20px_-4px_rgba(0,143,49,0.18)] active:translate-y-0 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--background)]"
    >
      <span
        aria-hidden
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[color:var(--accent-soft)] text-[color:var(--accent)] transition-colors duration-200 group-hover:bg-[color:var(--accent)] group-hover:text-white"
      >
        {icon}
      </span>

      <span className="flex flex-1 flex-col">
        <span className="text-[15px] font-semibold leading-tight text-[color:var(--foreground)]">
          {label}
        </span>
        {sublabel ? (
          <span className="mt-0.5 text-[12.5px] text-[color:var(--foreground-muted)] leading-snug">
            {sublabel}
          </span>
        ) : null}
      </span>

      <ChevronIcon className="text-[color:var(--foreground-muted)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[color:var(--accent)]" />
    </a>
  );
}

function VideoCard({ videoId }: { videoId: string }) {
  return (
    <div className="w-full rounded-2xl border border-[color:var(--border-strong)] bg-[color:var(--surface)] overflow-hidden">
      <div className="relative aspect-video w-full bg-black">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${videoId}?rel=0&modestbranding=1`}
          title="MLRIT campus video"
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          className="absolute inset-0 h-full w-full"
        />
      </div>
      <div className="flex items-center gap-3 px-4 py-3">
        <span
          aria-hidden
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[color:var(--accent-soft)] text-[color:var(--accent)]"
        >
          <PlayIcon />
        </span>
        <div className="flex flex-col leading-tight">
          <span className="text-[14px] font-semibold text-[color:var(--foreground)]">
            Campus Video
          </span>
          <span className="text-[12px] text-[color:var(--foreground-muted)]">
            Take a virtual tour
          </span>
        </div>
      </div>
    </div>
  );
}

function DownloadIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zm1.78 13.02H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

function ChevronIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <polyline points="9 18 15 12 9 6" />
    </svg>
  );
}
