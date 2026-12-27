function EmployeeInfo(name, salary) {
    console.log("Welcome " + name);
    console.log("Your monthly salary is " + salary);
}

console.log("This is my first program");

const date = new Date();
console.log("Program run on: " + date.toLocaleString());

EmployeeInfo("John", 50000);

const EmpSkills = (skills, studentID, labGroup) => {
    console.log("Student ID: " + studentID);
    console.log("Expert in: " + skills);
    console.log("Lab Group: " + labGroup);
};

EmpSkills(
    "JavaScript",
    "U2761285",
    "Group-12"
);

const student = require("./StudentInfo");
const Person = require("./Person");

console.log("Student Name: " + student.getName());

console.log("Campus: " + student.Location());

console.log("Date of Birth: " + student.dob);

console.log("Grade: " + student.Studentgrade(55));

const person1 = new Person(
    "Meera",
    26,
    "meera96@gmail.com"
);

console.log(person1.getPersonInfo());

console.log("Program ended");