const mysql = require("mysql2/promise")
const dotenv = require("dotenv")

dotenv.config()

const db = mysql.createPool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    connectionLimit: 10,
    waitForConnections: true
})

async function getAllUsers() {
    try{
        const [rows] = await db.execute("SELECT * FROM users")
        return rows

    }catch(err){
        console.log('Error :',err)
    }
}

async function getUsersByEmail(email) {
    try{
        const sql = "SELECT * FROM users WHERE email = ?"
        const [rows] = await db.execute(sql, [email])
        console.log("\nuser by email")
        return rows[0] || null

    }catch(err){
        console.log('Error :',err)
    }
}

async function updatePassword(userId, newPassword) {
    try{
        const sql = "UPDATE users SET passwd = ? WHERE Id = ?"
        const [rows] = await db.execute(sql, [newPassword,userId])
        console.log("\nchanging password")
        return rows.affectedRows

    }catch(err){
        console.log('Error :',err)
    }
}

async function main() {
    try{
        const users = await getAllUsers()
        console.log(users)

        const email = 'admin@gmail.com'
        const user = await getUsersByEmail(email)
        if (user != null)
           console.log("Found:", user)
        else
           console.log("User Not Found")

        const count = await updatePassword(0, 'user@1234')
        console.log("Passwords changed:", count)
    } catch(err) {
        console.log("ERROR: ", err)
    } finally {
        await db.end()
    }
}

main()

