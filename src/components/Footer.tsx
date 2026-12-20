import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#050505] py-12">
      <div className="mx-auto flex max-w-[1320px] flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center lg:px-10">
        <div>
          <p className="font-display text-xl font-bold tracking-[0.14em] text-white">
            NIRANJAN <span className="text-[#FF2020]">S</span>
          </p>
          <p className="mt-1 text-xs text-[#A0A0A0]">
            {PROFILE.location} · © {new Date().getFullYear()} {PROFILE.displayName}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-display text-xs font-semibold tracking-[0.14em] text-[#A0A0A0] transition-colors hover:text-[#FF2020]"
          >
            <Github className="h-4 w-4" />
            GITHUB
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-display text-xs font-semibold tracking-[0.14em] text-[#A0A0A0] transition-colors hover:text-[#FF2020]"
          >
            <Linkedin className="h-4 w-4" />
            LINKEDIN
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-1.5 font-display text-xs font-semibold tracking-[0.14em] text-[#A0A0A0] transition-colors hover:text-[#FF2020]"
          >
            <Mail className="h-4 w-4" />
            EMAIL
          </a>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="angular-btn-clip inline-flex items-center gap-1.5 border border-[#FF2020]/40 bg-[#111111] px-4 py-2 font-display text-xs font-bold tracking-[0.14em] text-white transition-all hover:border-[#FF2020] hover:bg-[#FF2020]"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            TOP
          </button>
        </div>
      </div>
    </footer>
  );
}
