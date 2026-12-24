const mysql = require('mysql2/promise')
const dotenv = require('dotenv')
dotenv.config()

// create mysql connection pool
const db = mysql.createPool({
            host: process.env.DB_HOST,
            port: process.env.DB_PORT || 3306,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME,
            connectionLimit: 10,
            waitForConnections: true,
            allowPublicKeyRetrieval:true
        })

//module table

async function getAllModules()
{
    try{
        const [rows] = await db.execute("SELECT * FROM modules")
        console.log(rows)
    }catch(err)
    {
        console.log(err)
    }
}

console.log("diaplying all modules : ")
getAllModules()

async function getModuleById(moduleId)
{
    try{
        const sql = "SELECT * FROM modules WHERE course_id = ?"
        const [rows] = await db.execute(sql,[courseId])
        console.log(rows)
    }catch(err)
    {
        console.log(err)
    }
}

// console.log("diaplying modules by id: ")
// ggetModuleById(1)

async function getModulesByCourse(courseId) {
    try{
        const sql = "SELECT * FROM modules WHERE courseId = ?"
        const [rows] = await db.execute(sql,[])
        console.log(rows.insertId)
    }catch(err){
        console.log(err)
    }
}

// console.log("creating a new module deatials")
// getModulesByCourse(3)

async function createModule(courseId, moduleName,description, plannedHours)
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
// createModule(courseId, moduleName,description, plannedHours)

async function updateModule(moduleId, moduleName,description, plannedHours) {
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
// updateModule(moduleId, moduleName,description, plannedHours)

// async function deleteModule(moduleId) {
//     try{
//         const sql = "DELETE FROM modules WHERE module_Id = ?"
//         const [rows] = await db.execute(sql,[moduleId])
//         console.log(rows.affectedRows)
//     }catch(err){
//         console.log(err)
//     }
// }

// console.log("ddeleting existing course ")
// deleteModule(3)




