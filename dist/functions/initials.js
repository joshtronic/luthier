"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.initials = void 0;
const initials = (str) => (str.trim().split(/\s+/).reduce((result, word) => result + word[0].toUpperCase(), ''));
exports.initials = initials;
