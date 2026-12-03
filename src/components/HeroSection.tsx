import { ArrowUpRight, Cpu, Download, Github, Linkedin } from 'lucide-react';
import { useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';

export function HeroSection() {
  const { data } = usePortfolio();
  const { profile, kpis } = data;
  const [imgError, setImgError] = useState(false);

  return (
    <section id="top" className="border-b border-slate-800/70 py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="font-mono text-xs tracking-wide text-cyan-400/90">
                {profile.availabilityNote}
              </p>

              <h1
                className="mt-4 font-display font-bold tracking-tight text-slate-50"
                style={{
                  fontSize: 'clamp(2.15rem, 3.7vw, 3.45rem)',
                  lineHeight: 1.08,
                  textWrap: 'balance',
                }}
              >
                {profile.headline}
              </h1>

              <p className="mt-4 text-sm font-medium text-slate-300">
                {profile.roleTitle}
              </p>

              <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-slate-400">
                {profile.summary}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#demos"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-cyan-400 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors duration-150 hover:bg-cyan-300 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
              >
                <span>Launch ML Demos</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={profile.cvPath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-700/80 bg-[#0E1420] px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors duration-150 hover:border-cyan-400/50 hover:text-cyan-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
              >
                <Download className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                <span>View CV</span>
              </a>

              <div className="flex items-center gap-2 pl-1">
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-slate-800 bg-[#0E1420] text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-cyan-400"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-slate-800 bg-[#0E1420] text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-cyan-400"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="hud-bracket relative h-full min-h-[300px] overflow-hidden rounded-xl border border-slate-800 bg-[#0D121D] lg:min-h-[420px]">
              {!imgError && profile.heroImageUrl ? (
                <img
                  src={profile.heroImageUrl}
                  alt="Futuristic AI and Machine Learning engineering console"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-center"
                />
              ) : (
                <div className="flex h-full min-h-[300px] flex-col items-center justify-center bg-gradient-to-br from-[#0E1525] via-[#090D16] to-[#0E1A2B] p-8 text-center">
                  <Cpu className="h-10 w-10 text-cyan-400/80" aria-hidden="true" />
                  <p className="mt-3 font-display text-base font-semibold text-slate-200">
                    AI/ML & Full-Stack Engineering Workstation
                  </p>
                </div>
              )}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07090E]/90 via-[#07090E]/20 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-4 border-t border-slate-700/50 pt-3 text-xs text-slate-300">
                <span className="font-mono text-slate-200">
                  Python · FastAPI · Scikit-learn · LangChain · React
                </span>
                <span className="font-mono text-cyan-300 whitespace-nowrap shrink-0">
                  B.Tech AI/ML
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-slate-800/90 bg-slate-800/80 sm:grid-cols-2 lg:grid-cols-4">
          {kpis.map((kpi) => (
            <div
              key={kpi.label}
              className="flex flex-col justify-between bg-[#0B0F17] px-6 py-5"
            >
              <span className="text-xs font-medium text-slate-400">{kpi.label}</span>
              <span className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-50 tabular-nums">
                {kpi.value}
              </span>
              <span className="mt-1 text-xs text-slate-400">{kpi.detail}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
