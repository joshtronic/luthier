import { singular } from '../../src';

describe('singular', () => {
  it('singularizes common English word forms', () => {
    expect(singular('cats')).toBe('cat');
    expect(singular('cities')).toBe('city');
    expect(singular('boxes')).toBe('box');
    expect(singular('buses')).toBe('bus');
    expect(singular('quizzes')).toBe('quiz');
    expect(singular('tomatoes')).toBe('tomato');
  });

  it('singularizes irregular nouns and preserves capitalization', () => {
    expect(singular('people')).toBe('person');
    expect(singular('calves')).toBe('calf');
    expect(singular('Children')).toBe('Child');
    expect(singular('WOMEN')).toBe('WOMAN');
  });

  it('keeps invariant nouns and non-plural words unchanged', () => {
    expect(singular('sheep')).toBe('sheep');
    expect(singular('analysis')).toBe('analysis');
    expect(singular('')).toBe('');
  });
});
