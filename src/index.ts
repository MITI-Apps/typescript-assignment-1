// let greeting: string = "hi, I'm typescript";
// console.log(greeting);

type Member = {
    name: string
    age: number
    role: "student" | "staff"
}

const Rad5Team: Member[] = [
    {name: "Miracle", age: 18, role: "student"},
    {name: "Victor", age: 16, role: "student"},
    {name: "Precious", age: 28, role: "staff"},
    {name: "Taiwo", age: 22, role: "student"},
    {name: "Joshua", age: 25, role: "staff"}
];

function addTeamMember (member: Member){
    Rad5Team.push(member)
}
addTeamMember({name: "Emily", age: 23, role: "staff"})
addTeamMember({name: "Vivian", age: 16, role: "student"})
console.log(Rad5Team);