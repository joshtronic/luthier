"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.stripTags = void 0;
const stripTags = (str) => (str.replace(/<[^>]*>/g, ''));
exports.stripTags = stripTags;
