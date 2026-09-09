/* =====================================================================
 * Module: imageRenderer  -  renders image files
 * Since raw image bytes cannot be displayed on a console client, this
 * module reports metadata plus a base64 preview snippet. A browser-based
 * client can instead use the raw base64 to render an <img> tag.
 * ===================================================================== */

const fs = require("fs").promises;
const path = require("path");

async function render(filePath) {
  const stat = await fs.stat(filePath);
  const ext = path.extname(filePath);
  const buffer = await fs.readFile(filePath);
  const base64Full = buffer.toString("base64");

  return {
    type: "image",
    contentType: `image/${ext.replace(".", "")}`,
    rendered:
      `[Image File]\n` +
      `Name  : ${path.basename(filePath)}\n` +
      `Size  : ${stat.size} bytes\n` +
      `Format: ${ext.toUpperCase().replace(".", "")}\n` +
      `Base64 preview (first 80 chars): ${base64Full.slice(0, 80)}...`,
    base64: base64Full,
  };
}

module.exports = { render };
