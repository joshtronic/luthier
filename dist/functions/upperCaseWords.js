"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.upperCaseWords = void 0;
const upperCaseFirst_1 = require("./upperCaseFirst");
const upperCaseWords = (str) => (str.replace(/\b\w/g, (w) => (0, upperCaseFirst_1.upperCaseFirst)(w)));
exports.upperCaseWords = upperCaseWords;
