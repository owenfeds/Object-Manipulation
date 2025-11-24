let student = {
    person: "Owen",
    age: 33,
    enrolled: true,
    courses: ["Javascript", " Web Design", " Operating Systems"],
    greet: function() { 
        console.log(this.person + " is enrolled in " + this.courses);
    },
    addCourse: function(newCourse) {
        this.courses.push(newCourse);
    },
    amountOfCourses: function() {
        return this.courses.length;
    }

};


console.log(student.person, student.age);
student.greet();

//let jsonString = JSON.stringify(student);
//console.log(jsonString);

let jsonString = ' {"person":"Owen","age":33,"enrolled":true,"courses":["Javascript"," Web Design"," Operating Systems"]} ';
let jsonStudent = JSON.parse(jsonString);
console.log(jsonStudent.person);

let { person, courses } = student
console.log(person);
console.log(courses);

let scores = [80, 81, 87, 99]
let [firstScore, secondScore] = scores;
console.log(firstScore);

let copiedStudent = {...student};
console.log(copiedStudent);

copiedStudent.graduationYear = 2027;
console.log(copiedStudent.graduationYear);

student.courses2 = ["Math", " Science"];
console.log(student.courses2);

let combinedCourses = [...courses, ...student.courses2];
console.log(combinedCourses);

student.addCourse("Database");
console.log(student.courses);

console.log(student.amountOfCourses());
