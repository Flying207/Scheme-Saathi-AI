const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());

const databasePath = path.join(__dirname, "../data/schemes.json");

app.get("/", (req, res) => {
  res.send("Scheme Saathi AI Backend is running!");
});

app.get("/api/schemes", (req, res) => {
  try {
    const data = JSON.parse(
      fs.readFileSync(databasePath, "utf8")
    );
    res.json(data);
  } catch (error) {
    res.status(500).json({
      error: "Unable to load scheme database"
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
