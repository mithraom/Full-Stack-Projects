/* =====================================================================
 * Module: logger
 * Records every client request in a SEPARATE log file (CSV format) with:
 *   - system generated unique request ID
 *   - service provided date & time (ISO timestamp)
 *   - requested file name
 *   - response status (200 = success, 404 = not found, 500 = error)
 * ===================================================================== */

const fs = require("fs");
const path = require("path");

const LOG_DIR = path.join(__dirname, "..", "logs");
const LOG_FILE = path.join(LOG_DIR, "request_log.csv");

if (!fs.existsSync(LOG_DIR)) fs.mkdirSync(LOG_DIR, { recursive: true });

if (!fs.existsSync(LOG_FILE)) {
  fs.writeFileSync(LOG_FILE, "RequestID,DateTime,FileName,ResponseStatus\n");
}

/**
 * Appends one log entry to the log file.
 * @param {{id: string, fileName: string, status: number}} entry
 */
function logRequest({ id, fileName, status }) {
  const timestamp = new Date().toISOString();
  const line = `${id},${timestamp},${fileName},${status}\n`;
  fs.appendFileSync(LOG_FILE, line);
  return { id, timestamp, fileName, status };
}

module.exports = { logRequest, LOG_FILE };
