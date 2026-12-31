"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isKebabCased = void 0;
const isKebabCased = (str) => (/^[a-z]+((-[a-z0-9]+)+)?$/.test(str));
exports.isKebabCased = isKebabCased;
