/* =====================================================================
 * Module: htmlRenderer  -  renders .html files
 * Produces a tag-stripped plain-text preview (for console clients) while
 * also returning the raw HTML (for browser-based clients).
 * ===================================================================== */

const fs = require("fs").promises;

async function render(filePath) {
  const raw = await fs.readFile(filePath, "utf-8");
  const textOnly = raw
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  return {
    type: "html",
    contentType: "text/html",
    rendered: `[HTML Preview - tags stripped]\n${textOnly}\n\n--- Raw HTML also available in the 'raw' field ---`,
    raw,
  };
}

module.exports = { render };
