"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.rot13 = void 0;
const rot13 = (str) => (str.replace(/[a-z]/gi, (c) => (String.fromCharCode(c.charCodeAt(0) + (c.toUpperCase() <= 'M' ? 13 : -13)))));
exports.rot13 = rot13;
