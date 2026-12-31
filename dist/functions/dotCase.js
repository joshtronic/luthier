"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.dotCase = void 0;
const dotCase = (str) => (str.toLowerCase().replace(/[^a-z0-9 ]/g, '').trim().replace(/ +/g, '.'));
exports.dotCase = dotCase;
