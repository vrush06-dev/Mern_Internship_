const students = [
    {   id: 1,
        name: "Rahul Patil",
        email: "rahul@gmail.com",
        course: "MERN Stack",
        marks: 85,
        city: "Pune",
        isActive: true,
    },
    {   id: 2,
        name: "Priya Sharma",
        email: "priya@gmail.com",
        course: "Java",
        marks: 92,
        city: "Mumbai",
        isActive: true,
    },
    {   id: 3,
        name: "Amit Deshmukh",
        email: "amit@gmail.com",
        course: "Python",
        marks: 68,
        city: "Pune",
        isActive: false,
    },
    {   id: 4,
        name: "Sneha Joshi",
        email: "sneha@gmail.com",
        course: "MERN Stack",
        marks: 75,
        city: "Nashik",
        isActive: true,
    },
    {   id: 5,
        name: "Rohan Shinde",
        email: "rohan@gmail.com",
        course: "Java",
        marks: 55,
        city: "Mumbai",
        isActive: true,
    },
    {   id: 6,
        name: "Neha Pawar",
        email: "neha@gmail.com",
        course: "Python",
        marks: 88,
        city: "Pune",
        isActive: true,
    },
];

console.log(students);

console.log(" name, email and course of each student using map:");
const studentDetails = students.map(student => ({
    name:student.name,
    email:student.email,
    course:student.course
}));

console.log(studentDetails);

 console.log("  all students enrolled in the MERN Stack course using the filter() ");
const mernStudents = students.filter(student => student.course === "MERN Stack");
console.log(mernStudents);

console.log(" all students who have scored more than 75 marks using the filter()");
const highScoringStudents = students.filter(student => student.marks > 75);
console.log(highScoringStudents);

console.log(" student whose ID is 3 using the find()");
const studentById = students.find(student => student.id === 3); 
console.log(studentById);

console.log("Sort students by their marks in descending order using the sort() ");
const sortedStudents = students.sort((a, b) => b.marks - a.marks);
console.log(sortedStudents);    

console.log(" Display the names of all students in uppercase using the map()");
const uppercasenames = students.map(student => student.name.toUpperCase());
console.log(uppercasenames);
