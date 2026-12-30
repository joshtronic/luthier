"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.lowerCaseWords = void 0;
const lowerCaseFirst_1 = require("./lowerCaseFirst");
const lowerCaseWords = (str) => (str.replace(/\w\S*/g, (w) => (0, lowerCaseFirst_1.lowerCaseFirst)(w)));
exports.lowerCaseWords = lowerCaseWords;
