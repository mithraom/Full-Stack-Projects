/* =====================================================================
 * Module: idGenerator
 * Generates a system-wide unique request ID for every client request.
 * ===================================================================== */

const crypto = require("crypto");

function generateRequestId() {
  return "REQ-" + crypto.randomUUID();
}

module.exports = { generateRequestId };
