/* =====================================================================
 * 12(c) Node.js - Menu-Based Client/Server File Rendering System
 * =====================================================================
 * USE CASE MODEL: "Digital Document Portal"
 *   A client presents a menu of documents (text, JSON, CSV, HTML, image).
 *   The server routes each request to the correct rendering MODULE based
 *   on file type, sends back the rendered content, and records every
 *   request in a separate log file with:
 *     - a system generated unique ID
 *     - the date & time the service was provided
 *     - the requested file name
 *     - the response status returned to the client
 *
 * Modules used:
 *   modules/idGenerator.js          -> unique request IDs
 *   modules/logger.js               -> writes logs/request_log.csv
 *   modules/renderers/textRenderer.js
 *   modules/renderers/jsonRenderer.js
 *   modules/renderers/csvRenderer.js
 *   modules/renderers/htmlRenderer.js
 *   modules/renderers/imageRenderer.js
 *
 * How to run:
 *   npm install
 *   node server.js
 * ===================================================================== */

const express = require("express");
const path = require("path");

const { generateRequestId } = require("./modules/idGenerator");
const { logRequest } = require("./modules/logger");

const textRenderer = require("./modules/renderers/textRenderer");
const jsonRenderer = require("./modules/renderers/jsonRenderer");
const csvRenderer = require("./modules/renderers/csvRenderer");
const htmlRenderer = require("./modules/renderers/htmlRenderer");
const imageRenderer = require("./modules/renderers/imageRenderer");

const app = express();
const PORT = 4000;
const FILES_DIR = path.join(__dirname, "files");

// ---- Menu catalog: option number -> file + module responsible for it ----
const CATALOG = {
  1: { fileName: "document.txt", renderer: textRenderer, label: "Text Document" },
  2: { fileName: "data.json", renderer: jsonRenderer, label: "JSON Data" },
  3: { fileName: "report.csv", renderer: csvRenderer, label: "CSV Report" },
  4: { fileName: "page.html", renderer: htmlRenderer, label: "HTML Page" },
  5: { fileName: "photo.png", renderer: imageRenderer, label: "Image File" },
};

// ---- Expose the menu to clients ----
app.get("/menu", (req, res) => {
  const menu = Object.entries(CATALOG).map(([key, val]) => ({
    option: key,
    label: val.label,
    fileName: val.fileName,
  }));
  res.json({ menu });
});

// ---- Handle a menu selection: render file + log the request ----
app.get("/render/:option", async (req, res) => {
  const requestId = generateRequestId();
  const entry = CATALOG[req.params.option];

  if (!entry) {
    logRequest({ id: requestId, fileName: "UNKNOWN", status: 404 });
    return res.status(404).json({ requestId, error: "Invalid menu option" });
  }

  const filePath = path.join(FILES_DIR, entry.fileName);

  try {
    const result = await entry.renderer.render(filePath);
    logRequest({ id: requestId, fileName: entry.fileName, status: 200 });
    res.json({ requestId, fileName: entry.fileName, ...result });
  } catch (err) {
    logRequest({ id: requestId, fileName: entry.fileName, status: 500 });
    res.status(500).json({ requestId, error: err.message });
  }
});

// ---- View the request log directly from the server (optional helper) ----
app.get("/logs", (req, res) => {
  const fs = require("fs");
  const { LOG_FILE } = require("./modules/logger");
  res.type("text/plain").send(fs.readFileSync(LOG_FILE, "utf-8"));
});

app.listen(PORT, () => {
  console.log(`Menu-based render server running at http://localhost:${PORT}`);
  console.log(`  Menu   : GET http://localhost:${PORT}/menu`);
  console.log(`  Render : GET http://localhost:${PORT}/render/<option>`);
  console.log(`  Logs   : GET http://localhost:${PORT}/logs`);
});
