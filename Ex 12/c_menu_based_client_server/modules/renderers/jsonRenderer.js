/* =====================================================================
 * Module: jsonRenderer  -  renders .json files (pretty-printed)
 * ===================================================================== */

const fs = require("fs").promises;

async function render(filePath) {
  const raw = await fs.readFile(filePath, "utf-8");
  const parsed = JSON.parse(raw);
  return {
    type: "json",
    contentType: "application/json",
    rendered: JSON.stringify(parsed, null, 2),
  };
}

module.exports = { render };
