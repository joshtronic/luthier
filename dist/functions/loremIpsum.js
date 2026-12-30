"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LoremIpsum = void 0;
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
    constructor() {
        this.first = true;
        this.vocabulary = [...WORDS];
    }
    word(wrapper) {
        return this.words(1, wrapper);
    }
    words(count = 1, wrapper) {
        return this.output(this.getWords(count), wrapper).join(' ');
    }
    wordsArray(count = 1, wrapper) {
        return this.output(this.getWords(count), wrapper);
    }
    sentence(wrapper) {
        return this.sentences(1, wrapper);
    }
    sentences(count = 1, wrapper) {
        return this.sentencesArray(count, wrapper).join(' ');
    }
    sentencesArray(count = 1, wrapper) {
        return Array.from({ length: this.normalizeCount(count) }, () => {
            const wordCount = Math.max(1, this.gauss(24.46, 5.08));
            return this.punctuate(this.getWords(wordCount));
        }).map((sentence) => this.output([sentence], wrapper)[0]);
    }
    paragraph(wrapper) {
        return this.paragraphs(1, wrapper);
    }
    paragraphs(count = 1, wrapper) {
        return this.paragraphsArray(count, wrapper).join('\n\n');
    }
    paragraphsArray(count = 1, wrapper) {
        return Array.from({ length: this.normalizeCount(count) }, () => {
            const sentenceCount = Math.max(1, this.gauss(5.8, 1.93));
            return this.sentences(sentenceCount);
        }).map((paragraph) => this.output([paragraph], wrapper)[0]);
    }
    getWords(count) {
        const wordCount = this.normalizeCount(count);
        const words = [];
        while (words.length < wordCount) {
            if (this.first) {
                const remaining = this.shuffle(this.vocabulary.slice(FIRST_WORDS.length));
                this.vocabulary = [...FIRST_WORDS, ...remaining];
                this.first = false;
            }
            else {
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
    normalizeCount(count) {
        if (!Number.isFinite(count) || count <= 0) {
            return 0;
        }
        return Math.floor(count);
    }
    shuffle(words) {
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
    gauss(mean, standardDeviation) {
        const first = Math.max(Number.EPSILON, Math.random());
        const second = Math.random();
        const normal = Math.sqrt(-2 * Math.log(first)) * Math.cos(2 * Math.PI * second);
        return Math.trunc(normal * standardDeviation + mean);
    }
    punctuate(words) {
        let sentence = words.join(' ');
        if (words.length > 4) {
            const mean = Math.log(words.length) / Math.log(6);
            const commaCount = Math.max(0, this.gauss(mean, mean / 6));
            for (let index = 1; index <= commaCount; index += 1) {
                const wordIndex = Math.min(words.length - 2, Math.max(1, Math.round(index * words.length / (commaCount + 1))));
                const tokens = sentence.split(' ');
                tokens[wordIndex] += ',';
                sentence = tokens.join(' ');
            }
        }
        return `${sentence[0].toUpperCase()}${sentence.slice(1)}.`;
    }
    output(strings, wrapper) {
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
exports.LoremIpsum = LoremIpsum;
