/* =====================================================================
 * Module: csvRenderer  -  renders .csv files as an aligned ASCII table
 * ===================================================================== */

const fs = require("fs").promises;

async function render(filePath) {
  const raw = await fs.readFile(filePath, "utf-8");
  const rows = raw
    .trim()
    .split("\n")
    .map((r) => r.split(","));

  const colWidths = rows[0].map((_, colIndex) =>
    Math.max(...rows.map((row) => (row[colIndex] || "").trim().length))
  );

  const formatRow = (row) =>
    row.map((cell, i) => (cell || "").trim().padEnd(colWidths[i])).join(" | ");

  const separator = colWidths.map((w) => "-".repeat(w)).join("-+-");

  let table = formatRow(rows[0]) + "\n" + separator + "\n";
  for (let i = 1; i < rows.length; i++) {
    table += formatRow(rows[i]) + "\n";
  }

  return {
    type: "csv",
    contentType: "text/csv",
    rendered: table,
  };
}

module.exports = { render };
