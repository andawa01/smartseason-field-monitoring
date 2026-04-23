import mysql from "mysql2";

const db = mysql.createPool(process.env.DATABASE_URL);

export default db.promise();