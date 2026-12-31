"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.camelCase = void 0;
const lowerCaseFirst_1 = require("./lowerCaseFirst");
const pascalCase_1 = require("./pascalCase");
const camelCase = (str) => ((0, lowerCaseFirst_1.lowerCaseFirst)((0, pascalCase_1.pascalCase)(str)));
exports.camelCase = camelCase;
