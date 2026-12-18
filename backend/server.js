const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());

const DATA_FILE = path.join(__dirname, "..", "data", "schemes.json");

function readDatabase() {
  return JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
}

app.get("/", (req, res) => {
  res.send("Scheme Saathi AI Backend is running!");
});

app.get("/api/schemes", (req, res) => {
  try {
    const data = readDatabase();
    res.json({ schemes: data.schemes || [] });
  } catch (error) {
    res.status(500).json({ error: "Could not load schemes" });
  }
});

app.get("/api/states", (req, res) => {
  try {
    const data = readDatabase();
    res.json({ states: data.states || [] });
  } catch (error) {
    res.status(500).json({ error: "Could not load states" });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Scheme Saathi AI running on port ${PORT}`);
});
