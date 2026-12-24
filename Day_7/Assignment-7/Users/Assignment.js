//users table
const mysql = require("mysql2/promise")
const dotenv = require("dotenv")

dotenv.config()

const db =  mysql.createPool({
    host:process.env.DB_HOST,
    port:process.env.DB_PORT,
    user:process.env.DB_USER,
    password:process.env.DB_PASSWORD,
    database:process.env.DB_NAME,
    connectionLimit:10,
    waitForConnections:true,
    allowPublicKeyRetrieval:true
})


async function getAllUsers() {
    try{
        const [rows, cols] = await db.execute("SELECT * FROM users")
        console.log(rows);
    }catch(err)
    {
        console.log("Error : - ",err)
    }
}
// console.log("Displaying All users : \n")
// getAllUsers()

async function getUserById(userId) {
    try{
        const sql = "SELECT * FROM users WHERE user_id = ?"
        const [rows] = await db.execute(sql,[userId])
        console.log(rows)
    }catch(err)
    {
        console.log("Error : - ",err)
    }
}

// console.log("Displaying user by user id  : \n")
// getUserById(3)

async function getUserByEmail(email) {
    try{
        const sql = "SELECT * FROM users WHERE email = ?"
        const rows = await db.execute(sql,[email])
        console.log(rows)
    }catch(err)
    {
        console.log("ERROR : ",err)
    }
}

// console.log("Display user by his email : ")
// getUserByEmail("priya.k@cms.edu")

async function createUser(name, email, password, phone,designation, role, status) {
    try{
        const sql = "INSERT INTO users(name, email, password, phone, designation, role, status) VALUES(?,?,?,?,?,?,?)"
        const [rows] = await db.execute(sql,[name,email,password,phone,designation,role,status])
        console.log(rows.insertId)
        
    }catch(err)
    {
        console.log("ERROR:",err)
    }
}

// console.log("Inserting a user : ")
// createUser('Nilu Naikwade','nilu567@gmail.com','nilu@567','3405500200','Senior Faculty','Staff','Inactive')

async function updateUser(userId, name, phone, designation)
{
    try{
        const sql = "UPDATE users SET name = ?, phone = ?,designation = ? WHERE user_Id = ?"
        const [rows] = await db.execute(sql,[name,phone, designation,userId])
        console.log(rows.affectedRows)
    }catch(err)
    {
        console.log("ERROR:",err)
    }
}

// console.log("updated user count :")
// updateUser(8,'Veda Patil','1234554321','Senior Faculty')

async function updateUserStatus(userId, status){
    try{
        const sql = "UPDATE users SET status = ? WHERE user_Id = ?"
        const [rows] = await db.execute(sql,[status,userId])
        console.log(rows.affectedRows)
    }catch(err)
    {
        console.log(err)
    }
}

// console.log("updateUserStatus : ")
// updateUserStatus(2,'Inactive')

async function deleteUser(userId)
{
    try{
        const sql = "DELETE FROM users WHERE user_Id = ?"
        const [rows] = await db.execute(sql,[userId])
        console.log(rows.affectedRows) 
    }catch(err)
    {
        console.log(err)
    }
}

// console.log("deleteing user by his userid deleted count:")
//  deleteUser(10)

//***************************************************************************************

//course table

async function getAllCourses()
{
    try{
        const [rows] = await db.execute("SELECT * FROM courses")
        console.log(rows)
    }catch(err)
    {
        console.log(err)
    }
}

// console.log("diaplying all courses : ")
// getAllCourses()

async function getCourseById(courseId)
{
    try{
        const sql = "SELECT * FROM courses WHERE course_id = ?"
        const [rows] = await db.execute(sql,[courseId])
        console.log(rows)
    }catch(err)
    {
        console.log(err)
    }
}

// console.log("diaplying courses by id: ")
// getCourseById(2)

async function createCourse(courseName, description, startDate,endDate, totalPlannedHours,status) {
    try{
        const sql = "INSERT INTO courses (course_name, description, start_date, end_date, total_planned_hours, status) VALUES (?,?,?,?,?,?)"
        const [rows] = await db.execute(sql,[courseName, description, startDate,endDate, totalPlannedHours,status])
        console.log("new course inserted id - ",rows.insertId)
    }catch(err){
        console.log(err)
    }
}

// console.log("creating a new course deatials")
// createCourse('IOT','Emerging Devices and Internet to each other','2026-12-14','2027-01-14',70.00,'Active')

async function updateCourse(courseId, courseName, description,startDate, endDate, totalPlannedHours)
{
    try{
        const sql = "UPDATE courses SET course_name = ?, description = ?, start_date = ?, end_date = ?, total_planned_hours = ? WHERE course_Id = ?"
        const [rows] = await db.execute(sql,[courseName,description, startDate,endDate,totalPlannedHours,courseId])
        console.log(rows.affectedRows)
    }catch(err)
    {
        console.log("ERROR:",err)
    }
}

// console.log("updating existing course deatials")
// updateCourse(3,'Mern Stack with Python','Mern,Flask,Express,Node','2026-12-20','2027-01-20',80.00)

async function updateCourseStatus(courseId, status) {
    try{
        const sql = "UPDATE courses SET status = ? WHERE course_Id = ?"
        const [rows] = await db.execute(sql,[status,courseId])
        console.log(rows.affectedRows) 
    }catch(err)
    {
        console.log(err)
    }
}

// console.log("updating existing course status")
// updateCourseStatus(1,'Completed')

async function deleteCourse(courseId) {
    try{
        const sql = "DELETE FROM courses WHERE course_Id = ?"
        const [rows] = await db.execute(sql,[courseId])
        console.log(rows.affectedRows)
    }catch(err){
        console.log(err)
    }
}

console.log("ddeleting existing course ")
deleteCourse(3)











