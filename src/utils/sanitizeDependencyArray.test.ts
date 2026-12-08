import { describe, expect, it } from 'vitest';

import sanitizeDependencyArray from '@/utils/sanitizeDependencyArray';

describe('sanitizeDependencyArray', () => {
  it('keeps dependencies with semver-compatible versions', () => {
    expect(
      sanitizeDependencyArray({
        react: '^18.2.0',
        next: '15.0.1',
        semver: '>=7.0.0',
        clsx: '~2.1.1',
      }),
    ).toEqual([
      { name: 'react', targetVersion: '^18.2.0', isDev: false },
      { name: 'next', targetVersion: '15.0.1', isDev: false },
      { name: 'semver', targetVersion: '>=7.0.0', isDev: false },
      { name: 'clsx', targetVersion: '~2.1.1', isDev: false },
    ]);
  });

  it('skips non-semver version specifiers', () => {
    expect(
      sanitizeDependencyArray({
        local: 'file:../local-package',
        git: 'github:user/repo',
        url: 'https://example.com/package.tgz',
        latest: 'latest',
        wildcard: '*',
      }),
    ).toEqual([]);
  });

  it('marks entries as dev dependencies when requested', () => {
    expect(sanitizeDependencyArray({ vitest: '^2.0.0' }, true)).toEqual([
      { name: 'vitest', targetVersion: '^2.0.0', isDev: true },
    ]);
  });
});
