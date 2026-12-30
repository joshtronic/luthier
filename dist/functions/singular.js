"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.singular = void 0;
const inflections_1 = require("./inflections");
const singular = (word) => (inflections_1.englishInflections.singular(word));
exports.singular = singular;
