/* =====================================================================
 * Module: textRenderer  -  renders plain .txt files
 * ===================================================================== */

const fs = require("fs").promises;

async function render(filePath) {
  const content = await fs.readFile(filePath, "utf-8");
  return {
    type: "text",
    contentType: "text/plain",
    rendered: content,
  };
}

module.exports = { render };
