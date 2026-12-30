"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isStudlyCapped = void 0;
const isStudlyCapped = (str) => {
    let isStudly = true;
    let shouldBeUpperCased = true;
    str.split('').forEach((chr) => {
        if (isStudly) {
            if (shouldBeUpperCased) {
                if (!/[A-Z]/.test(chr)) {
                    isStudly = false;
                }
            }
            else if (!/[a-z]/.test(chr)) {
                isStudly = false;
            }
        }
        shouldBeUpperCased = !shouldBeUpperCased;
    });
    return isStudly;
};
exports.isStudlyCapped = isStudlyCapped;
