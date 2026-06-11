


const express = require("express");
const mysql = require("mysql");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "mapdb"
});

// GET markers
app.get("/markers", (req, res) => {
  db.query("SELECT * FROM markers", (err, result) => {
    res.json(result);
  });
});

// SAVE marker
app.post("/markers", (req, res) => {
  const { lat, lng, text, color } = req.body;

  db.query(
    "INSERT INTO markers (lat, lng, text, color) VALUES (?, ?, ?, ?)",
    [lat, lng, text, color],
    () => res.json({ status: "ok" })
  );
});

// UPDATE marker
app.put("/markers/:id", (req, res) => {
  const { text, color, lat, lng } = req.body;

  db.query(
    "UPDATE markers SET text=?, color=?, lat=?, lng=? WHERE id=?",
    [text, color, lat, lng, req.params.id],
    () => res.json({ status: "updated" })
  );
});

app.listen(3000, () => console.log("Server running"));