"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.pascalCase = void 0;
const upperCaseWords_1 = require("./upperCaseWords");
const pascalCase = (str) => ((0, upperCaseWords_1.upperCaseWords)(str.toLowerCase().replace(/[^a-z0-9 ]/g, '')).replace(/ /g, ''));
exports.pascalCase = pascalCase;
