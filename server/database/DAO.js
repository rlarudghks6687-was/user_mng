//DAO: Database Acess Object
// require("dotenv").config({ path: "dbConfig.env" });
const mysql = require("mysql2/promise");
//DB접근을
const connectionPool = mysql.createPool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  connectionLimit: 5,
});

module.exports = {
  pool: connectionPool,
};
