import mysql from "mysql2";

const db = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "58ev@ns4",
    database: "smartseason"
});

export default db.promise();