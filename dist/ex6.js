"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const trainees = [
    { name: "Karma", vertical: "Dev" },
    { name: "Dorji", vertical: "QA" },
    { name: "Sonam", vertical: "BA" }
];
function findByName(ts, name) {
    return ts.find((t) => t.name === name);
}
console.log(findByName(trainees, "Dorji")); // { name: "Dorji", vertical: "QA" }
console.log(findByName(trainees, "Pema")); // undefined
//# sourceMappingURL=ex6.js.map