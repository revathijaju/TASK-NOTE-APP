const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Vidhyareva@2006",
    database: "noteapp"
});

db.connect((err) => {
    if (err) {
        console.log("MySQL connection failed");
        console.log(err);
    } else {
        console.log("MySQL connected successfully");
    }
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});