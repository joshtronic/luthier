"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.customCase = void 0;
const customCase = (delimiter, str) => (str.toLowerCase().replace(/[^a-z0-9 ]/g, '').trim().replace(/ +/g, delimiter));
exports.customCase = customCase;
