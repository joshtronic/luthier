"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.lowerCaseFirst = void 0;
const lowerCaseFirst = (str) => (str.replace(/^\w/, (c) => c.toLowerCase()));
exports.lowerCaseFirst = lowerCaseFirst;
