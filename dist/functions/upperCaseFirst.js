"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.upperCaseFirst = void 0;
const upperCaseFirst = (str) => (str.replace(/^\w/, (c) => c.toUpperCase()));
exports.upperCaseFirst = upperCaseFirst;
