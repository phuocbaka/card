const mysql = require("mysql2");

const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "123123",
  database: "onshop",
  waitForConnections: true,
  connectionLimit: 10,
});

module.exports = db;
