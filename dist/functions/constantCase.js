"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.constantCase = void 0;
const constantCase = (str) => (str.toUpperCase().replace(/[^A-Z0-9 ]/g, '').trim().replace(/ +/g, '_'));
exports.constantCase = constantCase;
