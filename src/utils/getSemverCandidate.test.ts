import dayjs from 'dayjs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import getSemverCandidate from '@/utils/getSemverCandidate';

const history = {
  '1.0.0': '2023-01-01T00:00:00.000Z',
  '1.1.0': '2023-06-01T00:00:00.000Z',
  '2.0.0': '2023-12-01T00:00:00.000Z',
};

describe('getSemverCandidate', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2024-01-01T00:00:00.000Z'));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('returns the highest version satisfying the range', () => {
    const candidate = getSemverCandidate('^1.0.0', history);

    expect(candidate?.version).toBe('1.1.0');
    expect(candidate?.date.format('YYYY-MM-DD')).toBe('2023-06-01');
    expect(candidate?.age).toBe(
      dayjs('2024-01-01T00:00:00.000Z').diff(
        dayjs('2023-06-01T00:00:00.000Z'),
        'seconds',
      ),
    );
  });

  it('returns the latest version for a wildcard range', () => {
    expect(getSemverCandidate('*', history)?.version).toBe('2.0.0');
  });

  it('returns null when no version satisfies the range', () => {
    expect(getSemverCandidate('^3.0.0', history)).toBeNull();
  });

  it('returns null for an invalid range', () => {
    expect(getSemverCandidate('not-a-range', history)).toBeNull();
  });
});
