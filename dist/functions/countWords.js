"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.countWords = void 0;
const countWords = (str) => (str.trim().split(/\s+/).length);
exports.countWords = countWords;
