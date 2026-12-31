"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.random = void 0;
const random = (length) => {
    const randomInt = (min, max) => (Math.random() * (max - min) + min);
    let str = '';
    for (let i = 0; i < length; i += 1) {
        str += String.fromCharCode(randomInt(32, 126));
    }
    return str;
};
exports.random = random;
