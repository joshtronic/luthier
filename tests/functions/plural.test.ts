import { plural } from '../../src';

describe('plural', () => {
  it('pluralizes common English word forms', () => {
    expect(plural('cat')).toBe('cats');
    expect(plural('city')).toBe('cities');
    expect(plural('box')).toBe('boxes');
    expect(plural('bus')).toBe('buses');
    expect(plural('gas')).toBe('gases');
    expect(plural('quiz')).toBe('quizzes');
    expect(plural('tomato')).toBe('tomatoes');
  });

  it('pluralizes irregular nouns and preserves capitalization', () => {
    expect(plural('person')).toBe('people');
    expect(plural('calf')).toBe('calves');
    expect(plural('Child')).toBe('Children');
    expect(plural('WOMAN')).toBe('WOMEN');
  });

  it('keeps recognized plurals and invariant nouns unchanged', () => {
    expect(plural('cats')).toBe('cats');
    expect(plural('people')).toBe('people');
    expect(plural('sheep')).toBe('sheep');
    expect(plural('')).toBe('');
  });
});
