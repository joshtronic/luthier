"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.englishInflections = void 0;
const IRREGULAR = {
    analysis: 'analyses',
    basis: 'bases',
    bacterium: 'bacteria',
    calf: 'calves',
    child: 'children',
    criterion: 'criteria',
    crisis: 'crises',
    datum: 'data',
    diagnosis: 'diagnoses',
    die: 'dies',
    elf: 'elves',
    eye: 'eyes',
    foot: 'feet',
    goose: 'geese',
    half: 'halves',
    hypothesis: 'hypotheses',
    index: 'indices',
    knife: 'knives',
    leaf: 'leaves',
    lie: 'lies',
    life: 'lives',
    loaf: 'loaves',
    man: 'men',
    matrix: 'matrices',
    medium: 'media',
    mouse: 'mice',
    movie: 'movies',
    oasis: 'oases',
    ox: 'oxen',
    parenthesis: 'parentheses',
    person: 'people',
    phenomenon: 'phenomena',
    pie: 'pies',
    self: 'selves',
    shelf: 'shelves',
    synthesis: 'syntheses',
    thesis: 'theses',
    tie: 'ties',
    tooth: 'teeth',
    vertex: 'vertices',
    wife: 'wives',
    woman: 'women',
    wolf: 'wolves',
};
const INVARIANT = new Set([
    'aircraft',
    'deer',
    'equipment',
    'fish',
    'information',
    'moose',
    'offspring',
    'rice',
    'salmon',
    'series',
    'sheep',
    'species',
    'trout',
]);
const SINGULAR_S_ENDINGS = new Set([
    'alias',
    'bias',
    'bonus',
    'bus',
    'campus',
    'canvas',
    'chorus',
    'gas',
    'lens',
    'status',
    'virus',
]);
const SINGULAR_S_PLURALS = Object.fromEntries([...SINGULAR_S_ENDINGS].map((singular) => [`${singular}es`, singular]));
const IRREGULAR_SINGULAR = Object.fromEntries(Object.entries(IRREGULAR).map(([singular, plural]) => [plural, singular]));
const preserveCase = (input, output) => {
    if (input === input.toUpperCase()) {
        return output.toUpperCase();
    }
    if (input[0] === input[0]?.toUpperCase()) {
        return `${output[0].toUpperCase()}${output.slice(1)}`;
    }
    return output;
};
const pluralize = (word) => {
    const lower = word.toLowerCase();
    if (lower.length === 0 || INVARIANT.has(lower) || IRREGULAR_SINGULAR[lower]) {
        return lower;
    }
    const singular = singularize(lower);
    if (singular !== lower && pluralizeWord(singular) === lower) {
        return lower;
    }
    return pluralizeWord(lower);
};
const pluralizeWord = (word) => {
    if (IRREGULAR[word]) {
        return IRREGULAR[word];
    }
    if (/[^aeiou]y$/.test(word)) {
        return `${word.slice(0, -1)}ies`;
    }
    if (word === 'quiz') {
        return 'quizzes';
    }
    if (['echo', 'hero', 'potato', 'tomato'].includes(word)) {
        return `${word}es`;
    }
    if (/(s|x|z|ch|sh)$/.test(word)) {
        return `${word}es`;
    }
    return `${word}s`;
};
const singularize = (word) => {
    const lower = word.toLowerCase();
    if (lower.length === 0 || INVARIANT.has(lower)) {
        return lower;
    }
    if (IRREGULAR_SINGULAR[lower]) {
        return IRREGULAR_SINGULAR[lower];
    }
    if (SINGULAR_S_PLURALS[lower]) {
        return SINGULAR_S_PLURALS[lower];
    }
    if (SINGULAR_S_ENDINGS.has(lower)) {
        return lower;
    }
    if (/(ches|shes|xes|zes|sses)$/.test(lower)) {
        if (lower.endsWith('zzes')) {
            return `${lower.slice(0, -4)}z`;
        }
        return lower.slice(0, -2);
    }
    if (['echoes', 'heroes', 'potatoes', 'tomatoes'].includes(lower)) {
        return lower.slice(0, -2);
    }
    if (/[^aeiou]ies$/.test(lower)) {
        return `${lower.slice(0, -3)}y`;
    }
    if (lower.endsWith('s') && !/(ss|us|is)$/.test(lower)) {
        return lower.slice(0, -1);
    }
    return lower;
};
const englishInflections = {
    plural: (word) => preserveCase(word, pluralize(word)),
    singular: (word) => preserveCase(word, singularize(word)),
};
exports.englishInflections = englishInflections;
