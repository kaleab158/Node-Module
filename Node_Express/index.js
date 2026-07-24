const express = require("express"); // 1️⃣ import express
const path = require("path");
const app = express(); // 2️⃣ create app (server)

// 3️⃣ middleware (we'll explain this)
app.use(express.json());

// 4️⃣ route
app.get("/", (req, res) => {
res.sendFile(path.join(__dirname, "pages", "main.html"));
});
app.get("/home", (req, res) => {
  res.sendFile(path.join(__dirname, "pages", "home.html"));
});
app.get("/about", (req, res) => {
  res.sendFile(path.join(__dirname, "pages", "about.html"));
});
app.get("/kaleb", (req, res) => {
  res.sendFile(path.join(__dirname, "pages", "kaleb.html"));
});


// 5️⃣ start server
app.listen(1002, () => {
  console.log("Server listening on http://localhost:1002");
});
