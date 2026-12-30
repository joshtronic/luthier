"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isPascalCased = void 0;
const isPascalCased = (str) => (/^[A-Z][a-z]+((([A-Z][a-z]+)|([A-Z]?[0-9]+))+)?$/.test(str));
exports.isPascalCased = isPascalCased;
