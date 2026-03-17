const mysql = require("mysql2");

const connection = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "NodeReact_student",
    port: 3308,
});

connection.connect((err) => {
    if (err) {
        console.error('DB Connection failed:', err.message);
        return;
    }
    console.log("Connected to MySQL!");
});

// Handle unexpected MySQL disconnects
connection.on('error', (err) => {
    console.error('MySQL error:', err.message);
});

module.exports = connection;
