function isPalindrome(s: string): boolean {
    const lowerS: string = s.toLowerCase();
    let reversed: string = "";
    for(const char of lowerS) {
        reversed = char + reversed;
    }
    return lowerS === reversed;
}

console.log(isPalindrome("madam"));   // true
console.log(isPalindrome("Racecar")); // true
console.log(isPalindrome("hello"));   // false
console.log(isPalindrome("a"));       // true