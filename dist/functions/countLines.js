"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.countLines = void 0;
const countLines = (str) => (str.split(/\r\n|\r|\n/).length);
exports.countLines = countLines;
