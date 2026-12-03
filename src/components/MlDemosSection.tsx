import { useMemo, useState } from 'react';
import {
  MOVIE_VECTOR_CORPUS,
  predictHotelAdr,
  predictNextWords,
  searchMoviesSemantic,
  type RoomTier,
  type SeasonMode,
} from '../utils/mlModels';

type DemoTab = 'adr' | 'rag' | 'hinglish';

const DEMO_TABS: { id: DemoTab; label: string; subtitle: string }[] = [
  { id: 'adr', label: 'Hotel ADR Regressor', subtitle: 'Random Forest Feature Engine' },
  { id: 'rag', label: 'Semantic Movie RAG', subtitle: '8D Cosine Vector Search' },
  { id: 'hinglish', label: 'Moon Hinglish NLP', subtitle: 'On-Device N-Gram Predictor' },
];

export function MlDemosSection() {
  const [activeTab, setActiveTab] = useState<DemoTab>('adr');

  // ADR Demo State
  const [occupancyPct, setOccupancyPct] = useState(78);
  const [leadTimeDays, setLeadTimeDays] = useState(14);
  const [weekendNights, setWeekendNights] = useState(2);
  const [weekdayNights, setWeekdayNights] = useState(2);
  const [roomTier, setRoomTier] = useState<RoomTier>('deluxe');
  const [season, setSeason] = useState<SeasonMode>('peak');
  const [includesBreakfast, setIncludesBreakfast] = useState(true);

  const adrResult = useMemo(
    () =>
      predictHotelAdr({
        occupancyPct,
        leadTimeDays,
        weekendNights,
        weekdayNights,
        roomTier,
        season,
        includesBreakfast,
      }),
    [occupancyPct, leadTimeDays, weekendNights, weekdayNights, roomTier, season, includesBreakfast]
  );

  // RAG Demo State
  const [ragQuery, setRagQuery] = useState('melancholic sci-fi about memory and time');
  const ragMatches = useMemo(() => searchMoviesSemantic(ragQuery, 4), [ragQuery]);

  // Hinglish NLP Demo State
  const [keyboardInput, setKeyboardInput] = useState('kal meeting ');
  const nlpOutput = useMemo(() => predictNextWords(keyboardInput), [keyboardInput]);

  const applyWordCompletion = (word: string) => {
    const trailingSpace = /\s$/.test(keyboardInput);
    if (trailingSpace || keyboardInput.trim() === '') {
      setKeyboardInput(`${keyboardInput}${word} `);
    } else {
      const parts = keyboardInput.trimEnd().split(/\s+/);
      parts[parts.length - 1] = word;
      setKeyboardInput(`${parts.join(' ')} `);
    }
  };

  return (
    <section id="demos" className="border-b border-slate-800/70 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs text-cyan-400">02. Interactive ML Sandbox</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
              Live Model Inference Demos
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-400">
              Client-side interactive simulations modeled after my production pipelines. Adjust parameters to inspect predictions, vector similarity scores, and bilingual token rankings in real time.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Select machine learning model demo"
            className="flex flex-wrap items-center gap-1 rounded-lg border border-slate-800 bg-[#0B0F17] p-1"
          >
            {DEMO_TABS.map((tab) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`min-h-[40px] rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-cyan-400 ${
                    selected
                      ? 'bg-cyan-400 text-slate-950 font-semibold'
                      : 'text-slate-400 hover:text-slate-100'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="hud-bracket mt-8 rounded-xl border border-slate-800/90 bg-[#0D121D] p-6 sm:p-8">
          {activeTab === 'adr' && (
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="space-y-5 lg:col-span-6">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4">
                  <div>
                    <h3 className="font-display text-lg font-bold text-slate-50">
                      Hotel Average Daily Rate (ADR) Simulator
                    </h3>
                    <p className="text-xs text-slate-400">
                      Model reference: Random Forest Regressor · R² = 0.868 · RMSE = 18.58
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setOccupancyPct(92);
                        setLeadTimeDays(4);
                        setWeekendNights(3);
                        setWeekdayNights(1);
                        setRoomTier('suite');
                        setSeason('peak');
                        setIncludesBreakfast(true);
                      }}
                      className="rounded-md border border-slate-700 bg-[#121928] px-2.5 py-1.5 text-xs text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-cyan-200"
                    >
                      Peak Surge Preset
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setOccupancyPct(42);
                        setLeadTimeDays(65);
                        setWeekendNights(0);
                        setWeekdayNights(3);
                        setRoomTier('standard');
                        setSeason('off-peak');
                        setIncludesBreakfast(false);
                      }}
                      className="rounded-md border border-slate-700 bg-[#121928] px-2.5 py-1.5 text-xs text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-cyan-200"
                    >
                      Off-Peak Preset
                    </button>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs">
                    <label htmlFor="adr-occupancy" className="font-medium text-slate-300">
                      Occupancy Rate
                    </label>
                    <span className="font-mono text-cyan-300 tabular-nums">{occupancyPct}%</span>
                  </div>
                  <input
                    id="adr-occupancy"
                    type="range"
                    min={20}
                    max={100}
                    value={occupancyPct}
                    onChange={(e) => setOccupancyPct(Number(e.target.value))}
                    className="mt-2 w-full accent-cyan-400"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs">
                    <label htmlFor="adr-lead" className="font-medium text-slate-300">
                      Booking Lead Time
                    </label>
                    <span className="font-mono text-cyan-300 tabular-nums">{leadTimeDays} days</span>
                  </div>
                  <input
                    id="adr-lead"
                    type="range"
                    min={0}
                    max={180}
                    value={leadTimeDays}
                    onChange={(e) => setLeadTimeDays(Number(e.target.value))}
                    className="mt-2 w-full accent-cyan-400"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="adr-weekend" className="block text-xs font-medium text-slate-300">
                      Weekend Nights
                    </label>
                    <input
                      id="adr-weekend"
                      type="number"
                      min={0}
                      max={6}
                      value={weekendNights}
                      onChange={(e) => setWeekendNights(Math.max(0, Number(e.target.value)))}
                      className="mt-1.5 h-10 w-full rounded-lg border border-slate-800 bg-[#07090E] px-3 font-mono text-sm text-slate-100 tabular-nums focus:border-cyan-400/60 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="adr-weekday" className="block text-xs font-medium text-slate-300">
                      Weekday Nights
                    </label>
                    <input
                      id="adr-weekday"
                      type="number"
                      min={0}
                      max={10}
                      value={weekdayNights}
                      onChange={(e) => setWeekdayNights(Math.max(0, Number(e.target.value)))}
                      className="mt-1.5 h-10 w-full rounded-lg border border-slate-800 bg-[#07090E] px-3 font-mono text-sm text-slate-100 tabular-nums focus:border-cyan-400/60 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <span className="block text-xs font-medium text-slate-300">Room Tier</span>
                    <div className="mt-1.5 grid grid-cols-3 gap-1 rounded-lg border border-slate-800 bg-[#07090E] p-1">
                      {(['standard', 'deluxe', 'suite'] as RoomTier[]).map((tier) => (
                        <button
                          key={tier}
                          type="button"
                          onClick={() => setRoomTier(tier)}
                          className={`rounded-md py-1.5 text-xs font-medium capitalize transition-colors ${
                            roomTier === tier
                              ? 'bg-cyan-400 text-slate-950 font-semibold'
                              : 'text-slate-400 hover:text-slate-100'
                          }`}
                        >
                          {tier}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="block text-xs font-medium text-slate-300">Seasonality</span>
                    <div className="mt-1.5 grid grid-cols-3 gap-1 rounded-lg border border-slate-800 bg-[#07090E] p-1">
                      {(['off-peak', 'shoulder', 'peak'] as SeasonMode[]).map((mode) => (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => setSeason(mode)}
                          className={`rounded-md py-1.5 text-xs font-medium capitalize transition-colors ${
                            season === mode
                              ? 'bg-cyan-400 text-slate-950 font-semibold'
                              : 'text-slate-400 hover:text-slate-100'
                          }`}
                        >
                          {mode}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <label className="inline-flex cursor-pointer items-center gap-2.5 text-xs font-medium text-slate-300">
                  <input
                    type="checkbox"
                    checked={includesBreakfast}
                    onChange={(e) => setIncludesBreakfast(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-700 bg-[#07090E] accent-cyan-400"
                  />
                  <span>Include Breakfast Board Package (+$16 ADR weight)</span>
                </label>
              </div>

              <div className="flex flex-col justify-between rounded-xl border border-slate-800 bg-[#090D16] p-6 lg:col-span-6">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-slate-400">Predicted Rate</span>
                    <span
                      className={`font-mono text-xs font-semibold ${
                        adrResult.demandRegime === 'High Surge'
                          ? 'text-amber-300'
                          : adrResult.demandRegime === 'Low Demand'
                            ? 'text-slate-400'
                            : 'text-emerald-300'
                      }`}
                    >
                      {adrResult.demandRegime}
                    </span>
                  </div>

                  <div className="mt-3 flex items-baseline gap-3">
                    <span
                      data-testid="adr-predicted-value"
                      className="font-display text-4xl font-bold tracking-tight text-cyan-300 tabular-nums sm:text-5xl"
                    >
                      ${adrResult.predictedAdr.toFixed(2)}
                    </span>
                    <span className="font-mono text-xs text-slate-400 tabular-nums">
                      per night
                    </span>
                  </div>

                  <p className="mt-2 font-mono text-xs text-slate-400 tabular-nums">
                    RMSE Confidence Band: ${adrResult.lowerBound.toFixed(2)} – $
                    {adrResult.upperBound.toFixed(2)} · Weekend Share: {adrResult.weekendShare}%
                  </p>
                </div>

                <div className="mt-6 border-t border-slate-800 pt-5">
                  <h4 className="font-mono text-xs font-semibold text-slate-300">
                    Engineered Feature Attribution
                  </h4>
                  <div className="mt-4 space-y-3">
                    {adrResult.contributions.map((item) => {
                      const widthPct = Math.min(100, Math.max(4, Math.abs(item.impact) / 2.2));
                      const positive = item.impact >= 0;
                      return (
                        <div key={item.feature} className="grid grid-cols-12 items-center gap-3 text-xs">
                          <span className="col-span-5 truncate text-slate-300">{item.feature}</span>
                          <div className="col-span-5 h-2 overflow-hidden rounded-full bg-slate-800">
                            <div
                              className={`h-full rounded-full transition-all duration-200 ${
                                positive ? 'bg-cyan-400' : 'bg-amber-400'
                              }`}
                              style={{ width: `${widthPct}%` }}
                            />
                          </div>
                          <span
                            className={`col-span-2 text-right font-mono tabular-nums ${
                              positive ? 'text-cyan-300' : 'text-amber-300'
                            }`}
                          >
                            {positive ? `+${item.impact}` : item.impact}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'rag' && (
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="space-y-5 lg:col-span-7">
                <div>
                  <h3 className="font-display text-lg font-bold text-slate-50">
                    Semantic Movie Vector Search
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">
                    Modeled after the ChromaDB / FAISS RAG pipeline. Queries are projected into an 8-dimensional semantic embedding space and ranked via cosine similarity.
                  </p>
                </div>

                <div>
                  <label htmlFor="rag-query-input" className="block text-xs font-medium text-slate-300">
                    Semantic Prompt
                  </label>
                  <input
                    id="rag-query-input"
                    type="text"
                    value={ragQuery}
                    onChange={(e) => setRagQuery(e.target.value)}
                    placeholder="Describe mood, themes, or genre..."
                    className="mt-1.5 h-11 w-full rounded-lg border border-slate-800 bg-[#07090E] px-3.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-400/60 focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap gap-2">
                  {[
                    'melancholic sci-fi about memory and time',
                    'mind-bending heist thriller',
                    'emotional anime across time',
                    'detective mystery comedy',
                  ].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setRagQuery(preset)}
                      className="rounded-md border border-slate-800 bg-[#090D16] px-2.5 py-1.5 text-xs text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-cyan-200"
                    >
                      {preset}
                    </button>
                  ))}
                </div>

                <div className="space-y-3 pt-2" data-testid="rag-results-list">
                  {ragMatches.map((match, idx) => (
                    <div
                      key={match.movie.id}
                      className="flex flex-col justify-between gap-2 rounded-lg border border-slate-800 bg-[#090D16] p-4 sm:flex-row sm:items-center"
                    >
                      <div>
                        <div className="flex items-center gap-2 font-mono text-xs text-slate-400">
                          <span className="text-cyan-400">#{idx + 1}</span>
                          <span aria-hidden="true">·</span>
                          <span>{match.movie.year}</span>
                          <span aria-hidden="true">·</span>
                          <span>{match.movie.genres.join(' / ')}</span>
                        </div>
                        <h4 className="mt-1 font-display text-sm font-semibold text-slate-100">
                          {match.movie.title}
                        </h4>
                        <p className="mt-1 text-xs text-slate-400">{match.movie.synopsis}</p>
                      </div>
                      <div className="shrink-0 text-left sm:text-right">
                        <div className="text-[11px] text-slate-500">Cosine Sim</div>
                        <div className="font-mono text-base font-bold text-cyan-300 tabular-nums">
                          {match.similarity.toFixed(3)}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-xl border border-slate-800 bg-[#090D16] p-6 lg:col-span-5">
                <div>
                  <h4 className="font-mono text-xs font-semibold text-cyan-400">
                    2D Latent Projection (Sci-Fi vs Emotional Resonance)
                  </h4>
                  <p className="mt-1 text-xs text-slate-400">
                    Highlighted nodes indicate top-4 retrieved FAISS neighbors.
                  </p>
                </div>

                <svg
                  viewBox="0 0 320 260"
                  className="my-4 w-full rounded-lg border border-slate-800/80 bg-[#07090E]"
                  role="img"
                  aria-label="2D scatter projection of indexed film embeddings"
                >
                  <g stroke="rgba(148,163,184,0.12)" strokeWidth="1">
                    <line x1="40" y1="220" x2="300" y2="220" />
                    <line x1="40" y1="20" x2="40" y2="220" />
                    <line x1="40" y1="120" x2="300" y2="120" strokeDasharray="3 3" />
                    <line x1="170" y1="20" x2="170" y2="220" strokeDasharray="3 3" />
                  </g>
                  <text x="145" y="242" fill="#94A3B8" fontSize="9" fontFamily="JetBrains Mono, monospace">
                    Sci-Fi / Speculative Axis
                  </text>
                  <text
                    x="14"
                    y="145"
                    fill="#94A3B8"
                    fontSize="9"
                    fontFamily="JetBrains Mono, monospace"
                    transform="rotate(-90 14 145)"
                  >
                    Emotional Depth
                  </text>

                  {MOVIE_VECTOR_CORPUS.map((movie) => {
                    const cx = 45 + movie.vector[0] * 240;
                    const cy = 210 - movie.vector[1] * 175;
                    const isTopMatch = ragMatches.some((m) => m.movie.id === movie.id);
                    return (
                      <g key={movie.id}>
                        <circle
                          cx={cx}
                          cy={cy}
                          r={isTopMatch ? 6 : 3.5}
                          fill={isTopMatch ? '#22D3EE' : '#475569'}
                        />
                        {isTopMatch && (
                          <text
                            x={Math.min(220, cx + 8)}
                            y={Math.max(24, cy - 6)}
                            fill="#E2E8F0"
                            fontSize="8.5"
                            fontFamily="Plus Jakarta Sans, sans-serif"
                          >
                            {movie.title.split(':')[0].slice(0, 16)}
                          </text>
                        )}
                      </g>
                    );
                  })}
                </svg>

                <p className="font-mono text-xs text-slate-400">
                  Indexed Corpus: {MOVIE_VECTOR_CORPUS.length} dense vectors · Metric: Cosine
                </p>
              </div>
            </div>
          )}

          {activeTab === 'hinglish' && (
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="space-y-5 lg:col-span-7">
                <div>
                  <h3 className="font-display text-lg font-bold text-slate-50">
                    Moon Keyboard — On-Device English & Hinglish Predictor
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">
                    Simulates the pure-Kotlin offline n-gram and prefix-trie engine built for Moon Keyboard. Type in English or Romanized Hinglish and click any predicted token to complete.
                  </p>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs">
                    <label htmlFor="hinglish-input" className="font-medium text-slate-300">
                      Compose Input Stream
                    </label>
                    <span className="font-mono text-cyan-400" data-testid="nlp-mode-label">
                      Detected Mode: {nlpOutput.mode}
                    </span>
                  </div>
                  <input
                    id="hinglish-input"
                    type="text"
                    value={keyboardInput}
                    onChange={(e) => setKeyboardInput(e.target.value)}
                    placeholder="Try typing: kal meeting / machine / aaj..."
                    className="mt-2 h-12 w-full rounded-lg border border-slate-800 bg-[#07090E] px-4 font-mono text-sm text-slate-100 focus:border-cyan-400/60 focus:outline-none"
                  />
                </div>

                <div>
                  <span className="block text-xs font-medium text-slate-400">
                    Next-Word Candidates (Click to Insert)
                  </span>
                  <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {nlpOutput.suggestions.map((item) => (
                      <button
                        key={item.word}
                        type="button"
                        onClick={() => applyWordCompletion(item.word)}
                        className="flex items-center justify-between rounded-lg border border-slate-700/80 bg-[#090D16] px-4 py-3 text-left transition-colors hover:border-cyan-400/60 hover:bg-cyan-400/10 focus-visible:outline-2 focus-visible:outline-cyan-400"
                      >
                        <div>
                          <div className="font-mono text-sm font-semibold text-slate-100">
                            {item.word}
                          </div>
                          <div className="text-[11px] text-slate-400">{item.language}</div>
                        </div>
                        <span className="font-mono text-xs text-cyan-300 tabular-nums">
                          {Math.round(item.score * 100)}%
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  {[
                    'kal meeting ',
                    'aaj dinner ',
                    'machine learning ',
                    'let us deploy ',
                    'chai peene ',
                  ].map((starter) => (
                    <button
                      key={starter}
                      type="button"
                      onClick={() => setKeyboardInput(starter)}
                      className="rounded-md border border-slate-800 bg-[#090D16] px-2.5 py-1.5 font-mono text-xs text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-cyan-200"
                    >
                      {starter.trim()}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setKeyboardInput('')}
                    className="rounded-md border border-slate-800 px-2.5 py-1.5 text-xs text-slate-400 hover:text-slate-200"
                  >
                    Clear
                  </button>
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-xl border border-slate-800 bg-[#090D16] p-6 lg:col-span-5">
                <div>
                  <h4 className="font-mono text-xs font-semibold text-cyan-400">
                    Offline Engine Guarantees
                  </h4>
                  <ul className="mt-4 space-y-3 text-sm text-slate-300">
                    <li className="flex items-start gap-2.5">
                      <span className="mt-2 h-1 w-1 shrink-0 bg-cyan-400" aria-hidden="true" />
                      <span>Zero network permissions: 100% of inference runs locally on-device.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="mt-2 h-1 w-1 shrink-0 bg-cyan-400" aria-hidden="true" />
                      <span>Code-mixed bigram ranking merges English and Romanized Hindi transitions.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="mt-2 h-1 w-1 shrink-0 bg-cyan-400" aria-hidden="true" />
                      <span>Pure-Kotlin core enables deterministic JVM unit tests in GitHub Actions CI.</span>
                    </li>
                  </ul>
                </div>

                <div className="mt-6 border-t border-slate-800 pt-4 font-mono text-xs text-slate-400">
                  Moon Ecosystem · Open Source (MIT) · Kotlin & Jetpack Compose
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
