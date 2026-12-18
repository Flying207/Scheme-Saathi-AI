const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());

const DATA_DIR = path.join(__dirname, "..", "data");

app.get("/", (req, res) => {
  res.send("Scheme Saathi AI Backend is running!");
});

app.get("/api/schemes", (req, res) => {
  try {
    const data = JSON.parse(
      fs.readFileSync(path.join(DATA_DIR, "schemes.json"), "utf8")
    );
    res.json({ schemes: data.schemes || [] });
  } catch (error) {
    res.status(500).json({ error: "Could not load schemes" });
  }
});

app.get("/api/states", (req, res) => {
  try {
    const data = JSON.parse(
      fs.readFileSync(path.join(DATA_DIR, "states.json"), "utf8")
    );
    res.json({ states: data.states || [] });
  } catch (error) {
    res.status(500).json({ error: "Could not load states" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Scheme Saathi AI running on port ${PORT}`);
});
