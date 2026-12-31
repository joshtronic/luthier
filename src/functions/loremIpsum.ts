type Wrapper = string | readonly string[];

const FIRST_WORDS = [
  'lorem',
  'ipsum',
  'dolor',
  'sit',
  'amet',
  'consectetur',
  'adipiscing',
  'elit',
];

const WORDS = [
  ...FIRST_WORDS,
  'a', 'ac', 'accumsan', 'ad', 'aenean', 'aliquam', 'aliquet', 'ante',
  'aptent', 'arcu', 'at', 'auctor', 'augue', 'bibendum', 'blandit',
  'class', 'commodo', 'condimentum', 'congue', 'consequat', 'conubia',
  'convallis', 'cras', 'cubilia', 'curabitur', 'curae', 'cursus',
  'dapibus', 'diam', 'dictum', 'dictumst', 'dignissim', 'dis', 'donec',
  'dui', 'duis', 'efficitur', 'egestas', 'eget', 'eleifend', 'elementum',
  'enim', 'erat', 'eros', 'est', 'et', 'etiam', 'eu', 'euismod', 'ex',
  'facilisi', 'facilisis', 'fames', 'faucibus', 'felis', 'fermentum',
  'feugiat', 'finibus', 'fringilla', 'fusce', 'gravida', 'habitant',
  'habitasse', 'hac', 'hendrerit', 'himenaeos', 'iaculis', 'id',
  'imperdiet', 'in', 'inceptos', 'integer', 'interdum', 'justo',
  'lacinia', 'lacus', 'laoreet', 'lectus', 'leo', 'libero', 'ligula',
  'litora', 'lobortis', 'luctus', 'maecenas', 'magna', 'magnis',
  'malesuada', 'massa', 'mattis', 'mauris', 'maximus', 'metus', 'mi',
  'molestie', 'mollis', 'montes', 'morbi', 'mus', 'nam', 'nascetur',
  'natoque', 'nec', 'neque', 'netus', 'nibh', 'nisi', 'nisl', 'non',
  'nostra', 'nulla', 'nullam', 'nunc', 'odio', 'orci', 'ornare',
  'parturient', 'pellentesque', 'penatibus', 'per', 'pharetra',
  'phasellus', 'placerat', 'platea', 'porta', 'porttitor', 'posuere',
  'potenti', 'praesent', 'pretium', 'primis', 'proin', 'pulvinar',
  'purus', 'quam', 'quis', 'quisque', 'rhoncus', 'ridiculus', 'risus',
  'rutrum', 'sagittis', 'sapien', 'scelerisque', 'sed', 'sem', 'semper',
  'senectus', 'sociosqu', 'sodales', 'sollicitudin', 'suscipit',
  'suspendisse', 'taciti', 'tellus', 'tempor', 'tempus', 'tincidunt',
  'torquent', 'tortor', 'tristique', 'turpis', 'ullamcorper', 'ultrices',
  'ultricies', 'urna', 'ut', 'varius', 'vehicula', 'vel', 'velit',
  'venenatis', 'vestibulum', 'vitae', 'vivamus', 'viverra', 'volutpat',
  'vulputate',
];

class LoremIpsum {
  private first = true;

  private vocabulary = [...WORDS];

  public word(wrapper?: Wrapper): string {
    return this.words(1, wrapper);
  }

  public words(count = 1, wrapper?: Wrapper): string {
    return this.output(this.getWords(count), wrapper).join(' ');
  }

  public wordsArray(count = 1, wrapper?: Wrapper): string[] {
    return this.output(this.getWords(count), wrapper);
  }

  public sentence(wrapper?: Wrapper): string {
    return this.sentences(1, wrapper);
  }

  public sentences(count = 1, wrapper?: Wrapper): string {
    return this.sentencesArray(count, wrapper).join(' ');
  }

  public sentencesArray(count = 1, wrapper?: Wrapper): string[] {
    return Array.from({ length: this.normalizeCount(count) }, () => {
      const wordCount = Math.max(1, this.gauss(24.46, 5.08));
      return this.punctuate(this.getWords(wordCount));
    }).map((sentence) => this.output([sentence], wrapper)[0]);
  }

  public paragraph(wrapper?: Wrapper): string {
    return this.paragraphs(1, wrapper);
  }

  public paragraphs(count = 1, wrapper?: Wrapper): string {
    return this.paragraphsArray(count, wrapper).join('\n\n');
  }

  public paragraphsArray(count = 1, wrapper?: Wrapper): string[] {
    return Array.from({ length: this.normalizeCount(count) }, () => {
      const sentenceCount = Math.max(1, this.gauss(5.8, 1.93));
      return this.sentences(sentenceCount);
    }).map((paragraph) => this.output([paragraph], wrapper)[0]);
  }

  private getWords(count: number): string[] {
    const wordCount = this.normalizeCount(count);
    const words: string[] = [];

    while (words.length < wordCount) {
      if (this.first) {
        const remaining = this.shuffle(this.vocabulary.slice(FIRST_WORDS.length));
        this.vocabulary = [...FIRST_WORDS, ...remaining];
        this.first = false;
      } else {
        this.vocabulary = this.shuffle(this.vocabulary);
      }

      if (words.length > 0 && words[words.length - 1] === this.vocabulary[0]) {
        const [first, second, ...rest] = this.vocabulary;
        this.vocabulary = [second, first, ...rest];
      }

      words.push(...this.vocabulary);
    }

    return words.slice(0, wordCount);
  }

  private normalizeCount(count: number): number {
    if (!Number.isFinite(count) || count <= 0) {
      return 0;
    }

    return Math.floor(count);
  }

  private shuffle(words: string[]): string[] {
    const shuffled = [...words];

    for (let index = shuffled.length - 1; index > 0; index -= 1) {
      const swapIndex = Math.floor(Math.random() * (index + 1));
      [shuffled[index], shuffled[swapIndex]] = [
        shuffled[swapIndex],
        shuffled[index],
      ];
    }

    return shuffled;
  }

  private gauss(mean: number, standardDeviation: number): number {
    const first = Math.max(Number.EPSILON, Math.random());
    const second = Math.random();
    const normal = Math.sqrt(-2 * Math.log(first)) * Math.cos(2 * Math.PI * second);

    return Math.trunc(normal * standardDeviation + mean);
  }

  private punctuate(words: string[]): string {
    let sentence = words.join(' ');

    if (words.length > 4) {
      const mean = Math.log(words.length) / Math.log(6);
      const commaCount = Math.max(0, this.gauss(mean, mean / 6));

      for (let index = 1; index <= commaCount; index += 1) {
        const wordIndex = Math.min(
          words.length - 2,
          Math.max(1, Math.round(index * words.length / (commaCount + 1))),
        );
        const tokens = sentence.split(' ');
        tokens[wordIndex] += ',';
        sentence = tokens.join(' ');
      }
    }

    return `${sentence[0].toUpperCase()}${sentence.slice(1)}.`;
  }

  private output(strings: string[], wrapper?: Wrapper): string[] {
    if (!wrapper) {
      return strings;
    }

    const wrappers = Array.isArray(wrapper) ? [...wrapper].reverse() : [wrapper];

    return strings.map((value) => wrappers.reduce((text, tag) => {
      if (tag.startsWith('<')) {
        return tag.replace(/\$1/g, () => text);
      }

      return `<${tag}>${text}</${tag}>`;
    }, value));
  }
}

export { LoremIpsum };
