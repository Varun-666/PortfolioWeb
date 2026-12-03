import { usePortfolio } from '../context/PortfolioContext';

export function QualificationsSection() {
  const { data } = usePortfolio();

  return (
    <section id="qualifications" className="border-b border-slate-800/70 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div>
          <p className="font-mono text-xs text-cyan-400">04. Qualifications & Stack</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
            Experience, Education & Technical Matrix
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-6">
            <div>
              <h3 className="font-display text-lg font-semibold text-slate-100">
                Experience & Leadership
              </h3>
              <div className="mt-4 divide-y divide-slate-800/80 rounded-xl border border-slate-800/90 bg-[#0D121D]">
                {data.experiences.map((exp) => (
                  <div key={exp.id} className="p-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="font-display text-base font-semibold text-slate-50">
                        {exp.role}
                      </h4>
                      <span className="font-mono text-xs text-cyan-400 tabular-nums">
                        {exp.period}
                      </span>
                    </div>
                    <p className="mt-1 text-xs font-medium text-slate-400">
                      {exp.organization} · {exp.location}
                    </p>
                    <ul className="mt-3 space-y-2 text-sm text-slate-300">
                      {exp.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1 w-1 shrink-0 bg-cyan-400" aria-hidden="true" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-display text-lg font-semibold text-slate-100">Education</h3>
              <div className="mt-4 divide-y divide-slate-800/80 rounded-xl border border-slate-800/90 bg-[#0D121D]">
                {data.education.map((edu) => (
                  <div key={edu.id} className="p-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="font-display text-base font-semibold text-slate-50">
                        {edu.degree}
                      </h4>
                      <span className="font-mono text-xs text-cyan-400 tabular-nums">
                        {edu.period}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-400">
                      {edu.institution} · {edu.location}
                    </p>
                    <p className="mt-2 font-mono text-xs font-semibold text-slate-200 tabular-nums">
                      {edu.score}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-10 lg:col-span-6">
            <div>
              <h3 className="font-display text-lg font-semibold text-slate-100">
                Technical Skill Matrix
              </h3>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {data.skillGroups.map((group) => (
                  <div
                    key={group.id}
                    className="rounded-xl border border-slate-800/90 bg-[#0D121D] p-5"
                  >
                    <h4 className="font-mono text-xs font-semibold text-cyan-400">
                      {group.category}
                    </h4>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300">
                      {group.items.join(' · ')}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-800/90 bg-[#0D121D] p-5">
                <h3 className="font-display text-base font-semibold text-slate-100">
                  Certifications
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-slate-300">
                  {data.certifications.map((cert) => (
                    <li key={cert} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1 w-1 shrink-0 bg-cyan-400" aria-hidden="true" />
                      <span>{cert}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-slate-800/90 bg-[#0D121D] p-5">
                <h3 className="font-display text-base font-semibold text-slate-100">
                  Languages
                </h3>
                <dl className="mt-3 space-y-2 text-sm">
                  {data.languages.map((lang) => (
                    <div key={lang.name} className="flex items-baseline justify-between gap-2">
                      <dt className="font-medium text-slate-200">{lang.name}</dt>
                      <dd className="font-mono text-xs text-slate-400">{lang.proficiency}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
