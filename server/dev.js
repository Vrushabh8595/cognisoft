// Local server: API + the built site (run `npm run build` first). Usage: npm start
import express from "express";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import app from "./app.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const server = express();
server.use(app);
server.use(express.static(dist, { extensions: ["html"], redirect: false }));
server.use((req, res) => {
  const p = path.join(dist, req.path, "index.html");
  if (fs.existsSync(p)) return res.sendFile(p);
  res.status(404).sendFile(path.join(dist, "404.html"));
});
const port = process.env.PORT || 3001;
server.listen(port, () => console.log(`CogniSoft running on http://localhost:${port}`));
