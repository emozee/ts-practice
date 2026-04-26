"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function getGrade(score) {
    if (score >= 90) {
        return "A";
    }
    else if (score >= 80) {
        return "B";
    }
    else if (score >= 70) {
        return "C";
    }
    else if (score >= 60) {
        return "D";
    }
    else {
        return "F";
    }
}
//i was confused as the ts was showing error at "A" | "B" | "C" | "D" | "F"
//later on found that untill i reach to F the error will be still shown.
//it can also be done if i start with else 
console.log(getGrade(95)); // Output: "A"
console.log(getGrade(78)); // Output: "B"
console.log(getGrade(60)); // Output: "C"
console.log(getGrade(45)); // Output: "F"
//# sourceMappingURL=ex1.js.map