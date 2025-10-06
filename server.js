import express from "express";
import fs from "fs";
import path from "path";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.static("public"));

const dbPath = "./scanCount.json";

if (!fs.existsSync(dbPath)) {
  fs.writeFileSync(dbPath, JSON.stringify({ count: 0 }));
}

app.get("/api/scan", (req, res) => {
  const data = JSON.parse(fs.readFileSync(dbPath));
  data.count += 1;
  fs.writeFileSync(dbPath, JSON.stringify(data));
  res.json({ count: data.count });
});

app.get("/", (req, res) => {
  res.sendFile(path.resolve("public/index.html"));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🔥 Servidor en http://localhost:${PORT}`));
