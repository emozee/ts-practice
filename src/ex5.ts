type Trainee = {
    name: string;
    age: number;
    vertical: string;
    email?: string;
}

const trainee1: Trainee = {
    name: "karma",
    age: 24,
    vertical: "Dev",
    email: "karma@selisegroup.com"
}

const trainee2: Trainee = {
    name: "Dorji",
    age: 26,
    vertical: "QA"
}

console.log(trainee1);
console.log(trainee2);