"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isStartCased = void 0;
const isStartCased = (str) => (/^[A-Z][a-z]+(( (([A-Z][a-z]+)|[0-9]+))+)?$/.test(str));
exports.isStartCased = isStartCased;
