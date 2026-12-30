import { englishInflections } from './inflections';

const singular = (word: string): string => (
  englishInflections.singular(word)
);

export { singular };
