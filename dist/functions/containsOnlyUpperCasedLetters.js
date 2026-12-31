"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.containsOnlyUpperCasedLetters = void 0;
const containsOnlyUpperCasedLetters = (str) => (/^[A-Z]+$/.test(str));
exports.containsOnlyUpperCasedLetters = containsOnlyUpperCasedLetters;
