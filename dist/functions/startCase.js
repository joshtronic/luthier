"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.startCase = void 0;
const upperCaseWords_1 = require("./upperCaseWords");
const startCase = (str) => ((0, upperCaseWords_1.upperCaseWords)(str.toLowerCase()));
exports.startCase = startCase;
