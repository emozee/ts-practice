"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const cToF = (c) => {
    return c * 9 / 5 + 32;
};
const fToC = (f) => {
    return (f - 32) * 5 / 9;
};
console.log(cToF(0)); // Output: 32
console.log(cToF(100)); // Output: 212
console.log(fToC(32)); // Output: 0
console.log(fToC(212)); // Output: 100
//# sourceMappingURL=ex2.js.map