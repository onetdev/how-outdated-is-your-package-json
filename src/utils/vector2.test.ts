import { describe, expect, it } from 'vitest';

import {
  add,
  dotProduct,
  lerp,
  magnitude,
  normalize,
  quadraticBezierCurve,
  scalarMultiply,
  subtract,
} from '@/utils/vector2';

describe('vector2', () => {
  it('adds two vectors', () => {
    expect(add([1, 2], [3, 4])).toEqual([4, 6]);
  });

  it('subtracts two vectors', () => {
    expect(subtract([3, 4], [1, 2])).toEqual([2, 2]);
  });

  it('multiplies a vector by a scalar', () => {
    expect(scalarMultiply([1, -2], 3)).toEqual([3, -6]);
  });

  it('calculates the dot product', () => {
    expect(dotProduct([1, 2], [3, 4])).toBe(11);
  });

  it('calculates the magnitude', () => {
    expect(magnitude([3, 4])).toBe(5);
  });

  it('normalizes a vector', () => {
    expect(normalize([3, 4])).toEqual([0.6, 0.8]);
  });

  it('keeps the zero vector unchanged when normalizing', () => {
    expect(normalize([0, 0])).toEqual([0, 0]);
  });

  it('interpolates between two vectors', () => {
    expect(lerp([0, 0], [10, 20], 0.25)).toEqual([2.5, 5]);
  });

  it('evaluates a quadratic bezier curve', () => {
    const points: [number, number][] = [
      [0, 0],
      [1, 1],
      [2, 0],
    ];

    expect(quadraticBezierCurve(points, 0)).toEqual([0, 0]);
    expect(quadraticBezierCurve(points, 0.5)).toEqual([1, 0.5]);
    expect(quadraticBezierCurve(points, 1)).toEqual([2, 0]);
  });
});
