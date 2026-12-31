"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.containsSpecialCharacters = void 0;
const containsSpecialCharacters = (str) => (/[^a-z0-9]/i.test(str));
exports.containsSpecialCharacters = containsSpecialCharacters;
