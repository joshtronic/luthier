import { LoremIpsum } from '../../src';

describe('LoremIpsum', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('starts the first generated words with the traditional phrase', () => {
    const lorem = new LoremIpsum();

    expect(lorem.wordsArray(8)).toEqual([
      'lorem',
      'ipsum',
      'dolor',
      'sit',
      'amet',
      'consectetur',
      'adipiscing',
      'elit',
    ]);
  });

  it('generates words as strings and arrays', () => {
    const lorem = new LoremIpsum();

    expect(lorem.word()).toBe('lorem');
    expect(new LoremIpsum().words().split(' ')).toHaveLength(1);
    expect(lorem.words(3).split(' ')).toHaveLength(3);
    expect(new LoremIpsum().wordsArray()).toHaveLength(1);
    expect(lorem.wordsArray(4)).toHaveLength(4);
  });

  it('returns no words for invalid counts', () => {
    const lorem = new LoremIpsum();

    expect(lorem.words(0)).toBe('');
    expect(lorem.wordsArray(-1)).toEqual([]);
    expect(lorem.wordsArray(Number.NaN)).toEqual([]);
    expect(lorem.wordsArray(Number.POSITIVE_INFINITY)).toEqual([]);
  });

  it('avoids repeating a word at a vocabulary boundary', () => {
    const random = jest.spyOn(Math, 'random').mockReturnValue(0.999999);
    const lorem = new LoremIpsum();

    expect(lorem.word()).toBe('lorem');
    const tailShuffleCalls = random.mock.calls.length;
    let call = 0;
    random.mockClear().mockImplementation(() => {
      call += 1;
      return call === tailShuffleCalls + 9 ? 0 : 0.999999;
    });
    const words = lorem.wordsArray(500);

    expect(words).toHaveLength(500);
    expect(words.findIndex((word, index) => index > 0 && word === words[index - 1])).toBe(-1);
  });

  it('generates sentences with punctuation and supports arrays', () => {
    jest.spyOn(Math, 'random').mockReturnValue(0.5);
    const lorem = new LoremIpsum();

    expect(lorem.sentence()).toMatch(/^[A-Z][a-z, ]+\.$/);
    expect(new LoremIpsum().sentences().match(/\./g)).toHaveLength(1);
    expect(lorem.sentences(3).match(/\./g)).toHaveLength(3);
    expect(new LoremIpsum().sentencesArray()).toHaveLength(1);
    expect(lorem.sentencesArray(2)).toHaveLength(2);
    expect(lorem.sentencesArray(0)).toEqual([]);
  });

  it('adds commas to longer sentences', () => {
    jest.spyOn(Math, 'random').mockReturnValue(0.5);
    const lorem = new LoremIpsum();

    expect(lorem.sentence()).toContain(',');
  });

  it('can generate a long sentence without commas', () => {
    const random = jest.spyOn(Math, 'random').mockReturnValue(0.5);
    const lorem = new LoremIpsum();
    lorem.word();
    const shuffleCalls = random.mock.calls.length + 8;
    let call = 0;

    random.mockClear().mockImplementation(() => {
      call += 1;

      if (call === shuffleCalls + 3) {
        return 0.0001;
      }

      return 0.5;
    });

    expect(lorem.sentence()).not.toContain(',');
  });

  it('generates short sentences without commas', () => {
    jest.spyOn(Math, 'random')
      .mockReturnValueOnce(0.0001)
      .mockReturnValueOnce(0.5)
      .mockReturnValue(0.5);
    const lorem = new LoremIpsum();

    expect(lorem.sentence()).toMatch(/^[A-Z][a-z]+ [a-z]+\.$/);
  });

  it('generates paragraphs separated by blank lines and supports arrays', () => {
    jest.spyOn(Math, 'random').mockReturnValue(0.5);
    const lorem = new LoremIpsum();

    expect(lorem.paragraph()).toMatch(/^[A-Z][A-Za-z, .]+$/);
    expect(new LoremIpsum().paragraphs().split('\n\n')).toHaveLength(1);
    expect(lorem.paragraphs(2).split('\n\n')).toHaveLength(2);
    expect(new LoremIpsum().paragraphsArray()).toHaveLength(1);
    expect(lorem.paragraphsArray(3)).toHaveLength(3);
    expect(lorem.paragraphsArray(0)).toEqual([]);
  });

  it('wraps generated output in one or more tags', () => {
    expect(new LoremIpsum().word('li')).toBe('<li>lorem</li>');
    expect(new LoremIpsum().wordsArray(1, ['article', 'p'])[0]).toBe(
      '<article><p>lorem</p></article>',
    );
    expect(new LoremIpsum().wordsArray(1, '<li>$1</li>')[0]).toBe('<li>lorem</li>');
    expect(new LoremIpsum().wordsArray(1, [])[0]).toBe('lorem');
    expect(new LoremIpsum().sentencesArray(1, 'p')[0]).toMatch(/^<p>[A-Z].*\.<\/p>$/);
    expect(new LoremIpsum().paragraphsArray(1, 'p')[0]).toMatch(/^<p>[A-Z].*<\/p>$/);
  });
});
