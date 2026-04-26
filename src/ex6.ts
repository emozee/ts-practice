type Trainee = {
    name: string;
    vertical: string;
};

const trainees: Trainee[]= [
    {name: "Karma", vertical: "Dev"},
    {name: "Dorji", vertical: "QA"},
    {name: "Sonam", vertical: "BA"}
]

function findByName(ts:Trainee[], name: string): Trainee | undefined {
    return ts.find((t) => t.name === name);
}
console.log(findByName(trainees, "Dorji")); // { name: "Dorji", vertical: "QA" }

console.log(findByName(trainees, "Pema"));  // undefined