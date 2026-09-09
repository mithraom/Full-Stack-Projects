/* =====================================================================
 * 12(b) Client - Demonstrates consuming the streaming file server
 * =====================================================================
 * Downloads a file from the streaming server chunk-by-chunk, writing it
 * to disk with a writable stream while reporting live progress - this
 * is the client-side half of the streaming data model.
 *
 * How to run (with server.js already running in another terminal):
 *   node client.js sample.txt
 * ===================================================================== */

const http = require("http");
const fs = require("fs");
const path = require("path");

const filename = process.argv[2] || "sample.txt";
const SERVER = "http://localhost:3000";
const outputPath = path.join(__dirname, "downloaded_" + filename);

console.log(`Requesting stream for: ${filename}`);
console.log(`Server: ${SERVER}/stream/${filename}\n`);

const outputStream = fs.createWriteStream(outputPath);
let receivedBytes = 0;

http
  .get(`${SERVER}/stream/${filename}`, (res) => {
    if (res.statusCode !== 200 && res.statusCode !== 206) {
      console.error(`Server responded with status: ${res.statusCode}`);
      res.resume();
      return;
    }

    const totalBytes = parseInt(res.headers["content-length"], 10) || 0;

    res.on("data", (chunk) => {
      receivedBytes += chunk.length;
      if (totalBytes) {
        const percent = ((receivedBytes / totalBytes) * 100).toFixed(1);
        process.stdout.write(`\rDownloading... ${percent}% (${receivedBytes}/${totalBytes} bytes)`);
      } else {
        process.stdout.write(`\rReceived ${receivedBytes} bytes`);
      }
    });

    res.pipe(outputStream);

    outputStream.on("finish", () => {
      console.log(`\n\nDownload complete. Saved as: ${outputPath}`);
    });
  })
  .on("error", (err) => {
    console.error("Request failed:", err.message);
    console.error("Make sure the server is running: node server.js");
  });
