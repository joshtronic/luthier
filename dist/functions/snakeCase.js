"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.snakeCase = void 0;
const snakeCase = (str) => (str.toLowerCase().replace(/[^a-z0-9 ]/g, '').trim().replace(/ +/g, '_'));
exports.snakeCase = snakeCase;
