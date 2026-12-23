const mysql=require('mysql2/promise')
const dotenv=require('dotenv')
let db;
dotenv.config()

async function getAllUsers(){

try{
        
        const[rows,cols]=await db.execute("Select * from users")
        console.log(rows)
        console.log("-----------------------------")
        console.log(cols)
    }
    catch(err){
        console.log("Error",err.message)
    }
}



async function getUserById(user_Id){

try{

    const sql="Select * from users where user_id=?"
    const[rows]=await db.execute(sql,[user_Id])
    return rows[0] || null
    
}
catch(err){
            console.log("Error",err.message)
          }
}


async function getUserByEmail(email){
try{
    const sql="Select * from users where email=?"
    const[rows]=await db.execute(sql,[email])
    return rows[0]||null

}
catch(err)
{
    console.log("Error",err.message)
}
}


async function main(){
try{
 db= await mysql.createConnection({
            host:process.env.DB_HOST,
            port:process.env.DB_PORT ||3306 ,
            user:process.env.DB_USER,
            password:process.env.DB_PASSWORD,
            database:process.env.DB_APPDB,
            connectionLimit:100,
            waitForConnections:true
        })
/*const user_Id=1
const user= await getUserById(user_Id)
if(user!=null){
console.log('User found',user)
}
else{
console.log('No user found')
}*/

const email='aslam@gmail.com'
const user=await getUserByEmail(email)
if(user!=null)
{
    console.log('User found',email)
}
else{
console.log('User not found')
}}

catch(err){
console.log("Error",err.message)
}

finally {
        if (db) {
            await db.end();
        }
    }
}
main()