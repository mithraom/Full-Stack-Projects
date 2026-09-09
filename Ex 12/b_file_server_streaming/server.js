/* =====================================================================
 * 12(b) Node.js - File Server with Streaming Data Model (using Express)
 * =====================================================================
 * Demonstrates streaming files to a client using fs.createReadStream()
 * piped directly into the HTTP response instead of loading the whole
 * file into memory. Supports HTTP Range requests so clients (e.g.
 * video/audio players, download managers, resumable downloads) can
 * stream/seek content in chunks - the standard streaming data model.
 *
 * How to run:
 *   npm install
 *   node server.js
 * ===================================================================== */

const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;
const FILES_DIR = path.join(__dirname, "files");

if (!fs.existsSync(FILES_DIR)) fs.mkdirSync(FILES_DIR);

const MIME_TYPES = {
  ".txt": "text/plain",
  ".json": "application/json",
  ".html": "text/html",
  ".csv": "text/csv",
  ".mp4": "video/mp4",
  ".mp3": "audio/mpeg",
  ".pdf": "application/pdf",
  ".png": "image/png",
  ".jpg": "image/jpeg",
};

// ---- List available files ----
app.get("/files", (req, res) => {
  const files = fs.readdirSync(FILES_DIR);
  res.json({ availableFiles: files });
});

// ---- Stream a file to the client (supports Range requests) ----
app.get("/stream/:filename", (req, res) => {
  const filePath = path.join(FILES_DIR, req.params.filename);

  if (!fs.existsSync(filePath)) {
    return res.status(404).json({ error: "File not found" });
  }

  const stat = fs.statSync(filePath);
  const fileSize = stat.size;
  const range = req.headers.range;
  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || "application/octet-stream";

  if (range) {
    // ---- Partial content: stream only the requested byte range ----
    const [startStr, endStr] = range.replace(/bytes=/, "").split("-");
    const start = parseInt(startStr, 10);
    const end = endStr ? parseInt(endStr, 10) : fileSize - 1;
    const chunkSize = end - start + 1;

    const fileStream = fs.createReadStream(filePath, { start, end });

    res.writeHead(206, {
      "Content-Range": `bytes ${start}-${end}/${fileSize}`,
      "Accept-Ranges": "bytes",
      "Content-Length": chunkSize,
      "Content-Type": contentType,
    });

    fileStream.pipe(res);
    fileStream.on("error", (err) => res.destroy(err));
  } else {
    // ---- Full file streamed in chunks ----
    res.writeHead(200, {
      "Content-Length": fileSize,
      "Content-Type": contentType,
      "Accept-Ranges": "bytes",
    });

    const fileStream = fs.createReadStream(filePath);
    fileStream.pipe(res);
    fileStream.on("error", (err) => {
      console.error("Stream error:", err.message);
      res.status(500).end("Error streaming file");
    });
  }
});

// ---- Bonus: upload endpoint using a writable stream ----
app.post("/upload/:filename", (req, res) => {
  const filePath = path.join(FILES_DIR, req.params.filename);
  const writeStream = fs.createWriteStream(filePath);

  req.pipe(writeStream);

  writeStream.on("finish", () => {
    res.json({ message: "File uploaded successfully via stream", filename: req.params.filename });
  });
  writeStream.on("error", (err) => res.status(500).json({ error: err.message }));
});

app.listen(PORT, () => {
  console.log(`File streaming server running at http://localhost:${PORT}`);
  console.log(`  List files : GET  http://localhost:${PORT}/files`);
  console.log(`  Stream file: GET  http://localhost:${PORT}/stream/<filename>`);
  console.log(`  Upload file: POST http://localhost:${PORT}/upload/<filename>`);
});
