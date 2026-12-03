import { describe, expect, it } from 'vitest';
import {
  cosineSimilarity,
  predictHotelAdr,
  predictNextWords,
  searchMoviesSemantic,
} from '../utils/mlModels';

describe('ML Model Engines', () => {
  it('computes higher ADR for peak suite stays than off-peak standard stays', () => {
    const peakSuite = predictHotelAdr({
      occupancyPct: 92,
      leadTimeDays: 3,
      weekendNights: 3,
      weekdayNights: 1,
      roomTier: 'suite',
      season: 'peak',
      includesBreakfast: true,
    });

    const offPeakStandard = predictHotelAdr({
      occupancyPct: 40,
      leadTimeDays: 90,
      weekendNights: 0,
      weekdayNights: 3,
      roomTier: 'standard',
      season: 'off-peak',
      includesBreakfast: false,
    });

    expect(peakSuite.predictedAdr).toBeGreaterThan(offPeakStandard.predictedAdr);
    expect(peakSuite.demandRegime).toBe('High Surge');
    expect(offPeakStandard.demandRegime).toBe('Low Demand');
    expect(peakSuite.upperBound).toBeGreaterThan(peakSuite.predictedAdr);
  });

  it('computes normalized cosine similarity accurately', () => {
    expect(cosineSimilarity([1, 0, 0], [1, 0, 0])).toBeCloseTo(1, 5);
    expect(cosineSimilarity([1, 0, 0], [0, 1, 0])).toBeCloseTo(0, 5);
  });

  it('ranks semantic sci-fi memory queries above unrelated comedies', () => {
    const results = searchMoviesSemantic('melancholic sci-fi about memory and time', 4);
    expect(results).toHaveLength(4);
    const titles = results.map((r) => r.movie.title);
    expect(titles).toContain('Arrival');
    expect(results[0].similarity).toBeGreaterThan(results[3].similarity);
  });

  it('detects Hinglish code-mixed context and provides relevant next-word predictions', () => {
    const hinglish = predictNextWords('kal meeting ');
    expect(hinglish.mode).toBe('Hinglish Code-Mixed');
    expect(hinglish.suggestions.map((s) => s.word)).toContain('hai');

    const english = predictNextWords('machine ');
    expect(english.mode).toBe('English');
    expect(english.suggestions[0].word).toBe('learning');
  });
});
