import mysql from "mysql2/promise";


const db = mysql.createPool({

    host: "localhost",

    user: "root",

    password: "sivashankar@2003",

    database: "temple_management",

    waitForConnections: true,

    connectionLimit: 10,

    queueLimit: 0

});


db.getConnection()
.then(connection => {

    console.log("MySQL Database Connected Successfully");

    connection.release();

})
.catch(error => {

    console.log("Database connection failed:");
    console.log(error);

});


export default db;