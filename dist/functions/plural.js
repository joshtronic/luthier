"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.plural = void 0;
const inflections_1 = require("./inflections");
const plural = (word) => (inflections_1.englishInflections.plural(word));
exports.plural = plural;
