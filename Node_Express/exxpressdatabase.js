const express = require("express");
const mysql = require("mysql2");
const path = require("path");

const app = express();
const PORT = 3000;

// Middleware to parse JSON
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("pages")); // serve your HTML

// MySQL connection
const db = mysql.createConnection({
    host: '127.0.0.1',
    user: "root",
    password: "kaleb1581",
    database: "info"
});

db.connect(err => {
    if (err) throw err;
    console.log("Connected to MySQL database");
});

// Form submission route
app.post("/submit", (req, res) => {
    console.log("Received body:", req.body); // << This should now show your form data

    const { name, contact, message } = req.body;

    if (!name || !contact) {
        return res.status(400).send("Name and contact are required.");
    }

    const sql = "INSERT INTO users (name, contact, message) VALUES (?, ?, ?)";
    db.query(sql, [name, contact, message], (err, result) => {
        if (err) {
            console.error("Database insert error:", err);
            return res.status(500).send("Database error.");
        }
        res.send("Your information has been saved! Thank you.");
    });
});

// Serve form.html
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "/form.html"));
});

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
