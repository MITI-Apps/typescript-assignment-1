"use strict";
// let greeting: string = "hi, I'm typescript";
// console.log(greeting);
Object.defineProperty(exports, "__esModule", { value: true });
const Rad5Team = [
    { name: "Miracle", age: 18, role: "student" },
    { name: "Victor", age: 16, role: "student" },
    { name: "Precious", age: 28, role: "staff" },
    { name: "Taiwo", age: 22, role: "student" },
    { name: "Joshua", age: 25, role: "staff" }
];
function addTeamMember(member) {
    Rad5Team.push(member);
}
addTeamMember({ name: "Emily", age: 23, role: "staff" });
addTeamMember({ name: "Vivian", age: 16, role: "student" });
console.log(Rad5Team);
//# sourceMappingURL=index.js.map