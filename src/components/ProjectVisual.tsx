import { useState } from 'react';
import type { ProjectItem } from '../types/portfolio';

interface ProjectVisualProps {
  project: ProjectItem;
  className?: string;
}

export function ProjectVisual({ project, className = '' }: ProjectVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (project.visualType === 'rag-vector') {
    return (
      <div
        className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-[#090E17] p-5 ${className}`}
      >
        <svg
          viewBox="0 0 400 240"
          className="h-full w-full"
          role="img"
          aria-label="Semantic vector retrieval cluster diagram for ChromaDB and FAISS"
        >
          <defs>
            <radialGradient id="ragGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(34,211,238,0.22)" />
              <stop offset="100%" stopColor="rgba(7,9,14,0)" />
            </radialGradient>
          </defs>
          <rect width="400" height="240" fill="#090E17" />
          <circle cx="205" cy="118" r="95" fill="url(#ragGlow)" />
          <g stroke="rgba(148,163,184,0.14)" strokeWidth="1">
            <line x1="0" y1="60" x2="400" y2="60" />
            <line x1="0" y1="120" x2="400" y2="120" />
            <line x1="0" y1="180" x2="400" y2="180" />
            <line x1="100" y1="0" x2="100" y2="240" />
            <line x1="200" y1="0" x2="200" y2="240" />
            <line x1="300" y1="0" x2="300" y2="240" />
          </g>
          <g stroke="rgba(34,211,238,0.45)" strokeWidth="1.2" strokeDasharray="3 3">
            <line x1="195" y1="115" x2="122" y2="68" />
            <line x1="195" y1="115" x2="278" y2="76" />
            <line x1="195" y1="115" x2="262" y2="168" />
            <line x1="195" y1="115" x2="140" y2="162" />
          </g>
          <circle cx="195" cy="115" r="9" fill="#22D3EE" />
          <circle cx="195" cy="115" r="22" fill="none" stroke="rgba(34,211,238,0.45)" />
          <circle cx="122" cy="68" r="5" fill="#38BDF8" />
          <circle cx="278" cy="76" r="5" fill="#38BDF8" />
          <circle cx="262" cy="168" r="5" fill="#34D399" />
          <circle cx="140" cy="162" r="4.5" fill="#94A3B8" />
          <circle cx="72" cy="140" r="3.5" fill="#475569" />
          <circle cx="332" cy="128" r="3.5" fill="#475569" />
          <circle cx="230" cy="40" r="3.5" fill="#475569" />
          <text x="208" y="112" fill="#E2E8F0" fontSize="10" fontFamily="JetBrains Mono, monospace">
            Query Vector
          </text>
          <text x="108" y="54" fill="#7DD3FC" fontSize="9" fontFamily="JetBrains Mono, monospace">
            cos 0.94
          </text>
          <text x="262" y="62" fill="#7DD3FC" fontSize="9" fontFamily="JetBrains Mono, monospace">
            cos 0.91
          </text>
          <text x="244" y="186" fill="#6EE7B7" fontSize="9" fontFamily="JetBrains Mono, monospace">
            Groq Rerank
          </text>
        </svg>
      </div>
    );
  }

  if (project.visualType === 'cdp-waterfall') {
    const spans = [
      { label: 'index.html', start: 18, width: 42, color: '#22D3EE', ms: '38ms' },
      { label: 'headers/csp', start: 45, width: 28, color: '#38BDF8', ms: '24ms' },
      { label: 'bundle.js', start: 64, width: 96, color: '#818CF8', ms: '112ms' },
      { label: 'api/audit', start: 92, width: 78, color: '#34D399', ms: '84ms' },
      { label: 'hero.webp', start: 130, width: 64, color: '#F59E0B', ms: '68ms' },
    ];
    return (
      <div
        className={`relative flex h-full w-full flex-col justify-center overflow-hidden bg-[#090E17] p-5 ${className}`}
      >
        <div className="mb-3 flex items-center justify-between text-[11px] font-mono text-slate-400">
          <span>CDP Timing Waterfall</span>
          <span className="text-cyan-300">7 Audit Modules</span>
        </div>
        <div className="space-y-2.5">
          {spans.map((span) => (
            <div key={span.label} className="grid grid-cols-12 items-center gap-2 text-[11px] font-mono">
              <span className="col-span-4 truncate text-slate-300">{span.label}</span>
              <div className="col-span-6 h-3 rounded-sm bg-slate-800/80 relative overflow-hidden">
                <div
                  className="absolute top-0 bottom-0 rounded-sm"
                  style={{
                    left: `${(span.start / 220) * 100}%`,
                    width: `${(span.width / 220) * 100}%`,
                    backgroundColor: span.color,
                  }}
                />
              </div>
              <span className="col-span-2 text-right text-slate-400 tabular-nums">{span.ms}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (project.imageUrl && !imgFailed) {
    return (
      <img
        src={project.imageUrl}
        alt={project.title}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02] ${className}`}
      />
    );
  }

  return (
    <div
      className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0F1624] to-[#080C14] p-6 text-center ${className}`}
    >
      <span className="font-display text-sm font-semibold text-slate-200">{project.title}</span>
      <span className="mt-1 font-mono text-xs text-cyan-400/80">{project.category}</span>
    </div>
  );
}
