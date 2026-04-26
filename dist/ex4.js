"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function isPalindrome(s) {
    const lowerS = s.toLowerCase();
    let reversed = "";
    for (const char of lowerS) {
        reversed = char + reversed;
    }
    return lowerS === reversed;
}
console.log(isPalindrome("madam")); // true
console.log(isPalindrome("Racecar")); // true
console.log(isPalindrome("hello")); // false
console.log(isPalindrome("a")); // true
//# sourceMappingURL=ex4.js.map