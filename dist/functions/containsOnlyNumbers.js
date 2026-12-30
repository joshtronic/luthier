"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.containsOnlyNumbers = void 0;
const containsOnlyNumbers = (str) => (/^[0-9]+$/.test(str));
exports.containsOnlyNumbers = containsOnlyNumbers;
