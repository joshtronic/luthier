"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.flip = void 0;
const flipCharacters_1 = require("../mappings/flipCharacters");
const flip = (str) => (str.split('').reverse().map((chr) => (flipCharacters_1.flipCharacters[chr] || chr)).join(''));
exports.flip = flip;
