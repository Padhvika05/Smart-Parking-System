const mysql = require("mysql2");

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "root",   // MUST match SQL command
    database: "smart_parking"
});

db.connect(err => {
    if (err) {
        console.error("DB Error:", err);
        return;
    }
    console.log("Database connected successfully");
});

module.exports = db;