const students = [
 {
 id: 1,
 name: "Rahul Patil",
 email: "rahul@gmail.com",
 course: "MERN Stack",
 marks: 85,
 city: "Pune",
 isActive: true,
 },
 {
 id: 2,
 name: "Priya Sharma",
 email: "priya@gmail.com",
 course: "Java",
 marks: 92,
 city: "Mumbai",
 isActive: true,
 },
 {
 id: 3,
 name: "Amit Deshmukh",
 email: "amit@gmail.com",
 course: "Python",
 marks: 68,
 city: "Pune",
 isActive: false,
 },
 {
 id: 4,
 name: "Sneha Joshi",
 email: "sneha@gmail.com",
 course: "MERN Stack",
 marks: 75,
 city: "Nashik",
 isActive: true,
 },
 {
 id: 5,
 name: "Rohan Shinde",
 email: "rohan@gmail.com",
 course: "Java",
 marks: 55,
 city: "Mumbai",
 isActive: true,
 },
 {
 id: 6,
 name: "Neha Pawar",
 email: "neha@gmail.com",
 course: "Python",
 marks: 88,
 city: "Pune",
 isActive: true,
 },
];
/*-------------------*/
for (let f of students) {
    console.log(f);
}

/*-------------------*/

students.map((f) => {console.log(f.name + " - " + f.course + ' - ' + f.email)})

/*-------------------*/

students.filter((f) => f.course === "MERN Stack").forEach((f) => console.log(f));

/*-------------------*/

    students.filter((f)=> f.marks>75).forEach((f) => console.log(f))

/*-------------------*/

const ele=students.find((f)=> f.id==3);
console.log(ele)

/*-------------------*/


students.sort((a,b)=>b.marks-a.marks).forEach((f)=>console.log(f))



/*-------------------*/

const upperstudents = students.map((f) => ({ ...f, name: f.name.toUpperCase() }));
console.log(upperstudents);
