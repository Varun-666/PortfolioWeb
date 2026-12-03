export type RoomTier = 'standard' | 'deluxe' | 'suite';
export type SeasonMode = 'off-peak' | 'shoulder' | 'peak';

export interface AdrInput {
  occupancyPct: number;
  leadTimeDays: number;
  weekendNights: number;
  weekdayNights: number;
  roomTier: RoomTier;
  season: SeasonMode;
  includesBreakfast: boolean;
}

export interface AdrContribution {
  feature: string;
  impact: number;
}

export interface AdrPredictionResult {
  predictedAdr: number;
  lowerBound: number;
  upperBound: number;
  demandRegime: 'Low Demand' | 'Balanced' | 'High Surge';
  weekendShare: number;
  contributions: AdrContribution[];
}

const ROOM_BASE: Record<RoomTier, number> = {
  standard: 92,
  deluxe: 138,
  suite: 215,
};

const SEASON_MULTIPLIER: Record<SeasonMode, number> = {
  'off-peak': -16,
  shoulder: 8,
  peak: 42,
};

export function predictHotelAdr(input: AdrInput): AdrPredictionResult {
  const totalNights = Math.max(1, input.weekendNights + input.weekdayNights);
  const weekendShare = input.weekendNights / totalNights;

  const baseRate = ROOM_BASE[input.roomTier];
  const occupancyEffect = (input.occupancyPct - 60) * 0.95;
  const leadTimeEffect =
    input.leadTimeDays < 7
      ? 14
      : input.leadTimeDays <= 45
        ? 4
        : -Math.min(22, (input.leadTimeDays - 45) * 0.18);
  const weekendEffect = weekendShare * 28;
  const seasonEffect = SEASON_MULTIPLIER[input.season];
  const breakfastEffect = input.includesBreakfast ? 16 : 0;

  const rawAdr =
    baseRate +
    occupancyEffect +
    leadTimeEffect +
    weekendEffect +
    seasonEffect +
    breakfastEffect;

  const predictedAdr = Math.max(55, Math.round(rawAdr * 100) / 100);
  const rmseMargin = 18.58;

  const demandRegime: AdrPredictionResult['demandRegime'] =
    input.occupancyPct >= 82 || (input.season === 'peak' && weekendShare >= 0.5)
      ? 'High Surge'
      : input.occupancyPct <= 45
        ? 'Low Demand'
        : 'Balanced';

  return {
    predictedAdr,
    lowerBound: Math.max(40, Math.round((predictedAdr - rmseMargin) * 100) / 100),
    upperBound: Math.round((predictedAdr + rmseMargin) * 100) / 100,
    demandRegime,
    weekendShare: Math.round(weekendShare * 100),
    contributions: [
      { feature: 'Room Tier Base', impact: baseRate },
      { feature: 'Occupancy Elasticity', impact: Math.round(occupancyEffect * 10) / 10 },
      { feature: 'Seasonal Index', impact: seasonEffect },
      { feature: 'Weekend Share', impact: Math.round(weekendEffect * 10) / 10 },
      { feature: 'Lead-Time Curve', impact: Math.round(leadTimeEffect * 10) / 10 },
      { feature: 'Breakfast Package', impact: breakfastEffect },
    ],
  };
}

export interface MovieEmbeddingRecord {
  id: string;
  title: string;
  year: number;
  genres: string[];
  synopsis: string;
  // Dimensions: [SciFi, Emotional, Thriller, Mystery, Animation, Philosophical, Action, Comedy]
  vector: [number, number, number, number, number, number, number, number];
}

export const MOVIE_VECTOR_CORPUS: MovieEmbeddingRecord[] = [
  {
    id: 'eternal-sunshine',
    title: 'Eternal Sunshine of the Spotless Mind',
    year: 2004,
    genres: ['Sci-Fi', 'Romance', 'Drama'],
    synopsis: 'A couple undergoes a targeted memory-erasure procedure after a painful breakup.',
    vector: [0.65, 0.95, 0.15, 0.45, 0.0, 0.88, 0.05, 0.2],
  },
  {
    id: 'arrival',
    title: 'Arrival',
    year: 2016,
    genres: ['Sci-Fi', 'Mystery', 'Drama'],
    synopsis: 'A linguist decodes an alien language that reshapes her perception of time and grief.',
    vector: [0.92, 0.86, 0.3, 0.82, 0.0, 0.95, 0.1, 0.0],
  },
  {
    id: 'inception',
    title: 'Inception',
    year: 2010,
    genres: ['Sci-Fi', 'Thriller', 'Action'],
    synopsis: 'A team of dream architects executes a layered corporate heist inside subconscious minds.',
    vector: [0.85, 0.45, 0.92, 0.78, 0.0, 0.62, 0.88, 0.05],
  },
  {
    id: 'blade-runner-2049',
    title: 'Blade Runner 2049',
    year: 2017,
    genres: ['Sci-Fi', 'Mystery', 'Neo-Noir'],
    synopsis: 'A replicant officer uncovers a buried secret about synthetic memory and identity.',
    vector: [0.96, 0.7, 0.52, 0.85, 0.0, 0.91, 0.48, 0.0],
  },
  {
    id: 'spider-verse',
    title: 'Spider-Man: Into the Spider-Verse',
    year: 2018,
    genres: ['Animation', 'Action', 'Sci-Fi'],
    synopsis: 'Teenager Miles Morales crosses dimensions alongside alternate Spider-heroes.',
    vector: [0.6, 0.74, 0.35, 0.2, 0.98, 0.3, 0.86, 0.65],
  },
  {
    id: 'prisoners',
    title: 'Prisoners',
    year: 2013,
    genres: ['Thriller', 'Mystery', 'Crime'],
    synopsis: 'A desperate father investigates his daughter’s disappearance ahead of a winter storm.',
    vector: [0.0, 0.68, 0.96, 0.94, 0.0, 0.35, 0.32, 0.0],
  },
  {
    id: 'grand-budapest',
    title: 'The Grand Budapest Hotel',
    year: 2014,
    genres: ['Comedy', 'Adventure', 'Mystery'],
    synopsis: 'An eccentric concierge and his lobby boy navigate a stolen Renaissance painting caper.',
    vector: [0.0, 0.48, 0.35, 0.55, 0.15, 0.28, 0.35, 0.95],
  },
  {
    id: 'your-name',
    title: 'Your Name',
    year: 2016,
    genres: ['Animation', 'Romance', 'Fantasy'],
    synopsis: 'Two strangers across rural and urban Japan mysteriously swap bodies across time.',
    vector: [0.42, 0.96, 0.2, 0.58, 0.95, 0.64, 0.15, 0.32],
  },
  {
    id: 'ex-machina',
    title: 'Ex Machina',
    year: 2014,
    genres: ['Sci-Fi', 'Thriller', 'Mystery'],
    synopsis: 'A programmer evaluates the consciousness of an advanced humanoid AI in isolation.',
    vector: [0.9, 0.32, 0.84, 0.8, 0.0, 0.94, 0.15, 0.0],
  },
  {
    id: 'knives-out',
    title: 'Knives Out',
    year: 2019,
    genres: ['Mystery', 'Comedy', 'Thriller'],
    synopsis: 'A southern detective unravels deceit among a wealthy crime novelist’s heirs.',
    vector: [0.0, 0.22, 0.72, 0.95, 0.0, 0.18, 0.18, 0.78],
  },
];

const KEYWORD_WEIGHTS: Record<string, number[]> = {
  scifi: [1.0, 0.1, 0.1, 0.2, 0, 0.4, 0.2, 0],
  'sci-fi': [1.0, 0.1, 0.1, 0.2, 0, 0.4, 0.2, 0],
  ai: [0.95, 0.1, 0.4, 0.4, 0, 0.8, 0.1, 0],
  memory: [0.7, 0.9, 0.2, 0.6, 0, 0.85, 0, 0],
  time: [0.8, 0.75, 0.2, 0.7, 0, 0.85, 0.1, 0],
  melancholic: [0.2, 0.95, 0.1, 0.3, 0, 0.75, 0, 0],
  emotional: [0.1, 1.0, 0.1, 0.2, 0.2, 0.5, 0, 0.1],
  grief: [0.2, 0.95, 0.1, 0.3, 0, 0.7, 0, 0],
  heist: [0.3, 0.1, 0.9, 0.6, 0, 0.1, 0.85, 0.2],
  thriller: [0.1, 0.2, 1.0, 0.8, 0, 0.2, 0.5, 0],
  mystery: [0.1, 0.2, 0.7, 1.0, 0, 0.3, 0.2, 0.1],
  detective: [0.05, 0.1, 0.7, 0.95, 0, 0.2, 0.2, 0.4],
  animation: [0.2, 0.5, 0.1, 0.2, 1.0, 0.2, 0.4, 0.4],
  anime: [0.2, 0.7, 0.1, 0.3, 1.0, 0.4, 0.3, 0.2],
  funny: [0, 0.2, 0.1, 0.2, 0.2, 0.1, 0.1, 1.0],
  comedy: [0, 0.2, 0.1, 0.3, 0.2, 0.1, 0.2, 1.0],
  action: [0.3, 0.1, 0.6, 0.2, 0.2, 0.1, 1.0, 0.2],
  identity: [0.7, 0.6, 0.3, 0.7, 0, 0.95, 0.1, 0],
  isolation: [0.6, 0.6, 0.5, 0.6, 0, 0.85, 0, 0],
  dream: [0.7, 0.4, 0.75, 0.7, 0, 0.7, 0.6, 0],
};

export function encodeQueryToVector(query: string): number[] {
  const vec = [0.2, 0.2, 0.2, 0.2, 0.05, 0.2, 0.15, 0.1];
  const tokens = query
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);

  for (const token of tokens) {
    const weights = KEYWORD_WEIGHTS[token];
    if (weights) {
      for (let i = 0; i < vec.length; i++) {
        vec[i] += weights[i];
      }
    } else {
      // Deterministic hash projection for unseen vocabulary tokens
      for (const [key, w] of Object.entries(KEYWORD_WEIGHTS)) {
        if (key.includes(token) || token.includes(key)) {
          for (let i = 0; i < vec.length; i++) {
            vec[i] += w[i] * 0.6;
          }
        }
      }
    }
  }

  const norm = Math.hypot(...vec) || 1;
  return vec.map((v) => v / norm);
}

export function cosineSimilarity(a: number[], b: number[]): number {
  let dot = 0;
  let magA = 0;
  let magB = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    magA += a[i] * a[i];
    magB += b[i] * b[i];
  }
  const denom = Math.sqrt(magA) * Math.sqrt(magB);
  return denom === 0 ? 0 : dot / denom;
}

export interface MovieSearchMatch {
  movie: MovieEmbeddingRecord;
  similarity: number;
}

export function searchMoviesSemantic(query: string, topK = 4): MovieSearchMatch[] {
  const qVec = encodeQueryToVector(query);
  return MOVIE_VECTOR_CORPUS.map((movie) => ({
    movie,
    similarity: Math.round(cosineSimilarity(qVec, movie.vector) * 1000) / 1000,
  }))
    .sort((a, b) => b.similarity - a.similarity)
    .slice(0, topK);
}

export interface WordSuggestion {
  word: string;
  score: number;
  language: 'English' | 'Hinglish';
}

const BIGRAM_TABLE: Record<string, WordSuggestion[]> = {
  kal: [
    { word: 'subah', score: 0.92, language: 'Hinglish' },
    { word: 'meeting', score: 0.87, language: 'Hinglish' },
    { word: 'college', score: 0.78, language: 'Hinglish' },
  ],
  subah: [
    { word: 'jaldi', score: 0.9, language: 'Hinglish' },
    { word: '10', score: 0.82, language: 'Hinglish' },
    { word: 'milte', score: 0.76, language: 'Hinglish' },
  ],
  meeting: [
    { word: 'hai', score: 0.91, language: 'Hinglish' },
    { word: 'scheduled', score: 0.85, language: 'English' },
    { word: 'notes', score: 0.74, language: 'English' },
  ],
  aaj: [
    { word: 'kaam', score: 0.89, language: 'Hinglish' },
    { word: 'dinner', score: 0.84, language: 'Hinglish' },
    { word: 'bohot', score: 0.79, language: 'Hinglish' },
  ],
  machine: [
    { word: 'learning', score: 0.97, language: 'English' },
    { word: 'intelligence', score: 0.78, language: 'English' },
    { word: 'vision', score: 0.69, language: 'English' },
  ],
  learning: [
    { word: 'pipeline', score: 0.91, language: 'English' },
    { word: 'model', score: 0.88, language: 'English' },
    { word: 'metrics', score: 0.8, language: 'English' },
  ],
  deploy: [
    { word: 'docker', score: 0.89, language: 'English' },
    { word: 'fastapi', score: 0.86, language: 'English' },
    { word: 'release', score: 0.78, language: 'English' },
  ],
  chai: [
    { word: 'peene', score: 0.93, language: 'Hinglish' },
    { word: 'aur', score: 0.85, language: 'Hinglish' },
    { word: 'break', score: 0.77, language: 'Hinglish' },
  ],
  bhai: [
    { word: 'code', score: 0.88, language: 'Hinglish' },
    { word: 'kya', score: 0.84, language: 'Hinglish' },
    { word: 'jaldi', score: 0.79, language: 'Hinglish' },
  ],
  let: [
    { word: 'us', score: 0.92, language: 'English' },
    { word: 'me', score: 0.89, language: 'English' },
    { word: 'the', score: 0.74, language: 'English' },
  ],
  us: [
    { word: 'deploy', score: 0.88, language: 'English' },
    { word: 'benchmark', score: 0.84, language: 'English' },
    { word: 'ship', score: 0.79, language: 'English' },
  ],
};

const PREFIX_VOCAB: WordSuggestion[] = [
  { word: 'pipeline', score: 0.86, language: 'English' },
  { word: 'prediction', score: 0.89, language: 'English' },
  { word: 'python', score: 0.92, language: 'English' },
  { word: 'subah', score: 0.88, language: 'Hinglish' },
  { word: 'samajh', score: 0.84, language: 'Hinglish' },
  { word: 'jaldi', score: 0.87, language: 'Hinglish' },
  { word: 'karna', score: 0.85, language: 'Hinglish' },
  { word: 'kya', score: 0.9, language: 'Hinglish' },
  { word: 'model', score: 0.91, language: 'English' },
  { word: 'fastapi', score: 0.88, language: 'English' },
  { word: 'docker', score: 0.84, language: 'English' },
  { word: 'baje', score: 0.82, language: 'Hinglish' },
  { word: 'milte', score: 0.83, language: 'Hinglish' },
];

export function predictNextWords(text: string): {
  mode: 'English' | 'Hinglish Code-Mixed';
  suggestions: WordSuggestion[];
} {
  const trailingSpace = /\s$/.test(text);
  const words = text.trim().toLowerCase().split(/\s+/).filter(Boolean);

  const hasHinglishToken = words.some((w) =>
    ['kal', 'aaj', 'subah', 'hai', 'chai', 'bhai', 'jaldi', 'milte', 'kaam', 'peene', 'kya'].includes(w)
  );
  const mode: 'English' | 'Hinglish Code-Mixed' = hasHinglishToken
    ? 'Hinglish Code-Mixed'
    : 'English';

  if (words.length === 0) {
    return {
      mode,
      suggestions: [
        { word: 'kal', score: 0.9, language: 'Hinglish' },
        { word: 'machine', score: 0.88, language: 'English' },
        { word: 'deploy', score: 0.84, language: 'English' },
      ],
    };
  }

  if (trailingSpace) {
    const lastWord = words[words.length - 1];
    const direct = BIGRAM_TABLE[lastWord];
    if (direct) {
      return { mode, suggestions: direct };
    }
    return {
      mode,
      suggestions: hasHinglishToken
        ? [
            { word: 'hai', score: 0.89, language: 'Hinglish' },
            { word: 'karna', score: 0.82, language: 'Hinglish' },
            { word: 'ready', score: 0.76, language: 'English' },
          ]
        : [
            { word: 'system', score: 0.86, language: 'English' },
            { word: 'inference', score: 0.82, language: 'English' },
            { word: 'pipeline', score: 0.78, language: 'English' },
          ],
    };
  }

  const prefix = words[words.length - 1];
  const prefixMatches = PREFIX_VOCAB.filter((item) => item.word.startsWith(prefix)).slice(0, 3);
  if (prefixMatches.length > 0) {
    return { mode, suggestions: prefixMatches };
  }

  const prevWord = words.length > 1 ? words[words.length - 2] : '';
  if (prevWord && BIGRAM_TABLE[prevWord]) {
    return { mode, suggestions: BIGRAM_TABLE[prevWord] };
  }

  return {
    mode,
    suggestions: [
      { word: 'model', score: 0.84, language: 'English' },
      { word: 'pipeline', score: 0.8, language: 'English' },
      { word: 'hai', score: 0.76, language: 'Hinglish' },
    ],
  };
}
