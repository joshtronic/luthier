import { englishInflections } from './inflections';

const plural = (word: string): string => (
  englishInflections.plural(word)
);

export { plural };
