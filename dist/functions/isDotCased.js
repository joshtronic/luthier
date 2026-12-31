"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isDotCased = void 0;
const isDotCased = (str) => (/^[a-z]+((\.[a-z0-9]+)+)?$/.test(str));
exports.isDotCased = isDotCased;
