/* =====================================================================
 * 12(c) Client - Menu-Based Console Client
 * =====================================================================
 * Presents an interactive text menu to the user, sends the chosen
 * option to the server, and prints the rendered response along with
 * the unique request ID assigned by the server.
 *
 * How to run (with server.js already running in another terminal):
 *   node client.js
 * ===================================================================== */

const http = require("http");
const readline = require("readline");

const SERVER = "http://localhost:4000";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function fetchJSON(url) {
  return new Promise((resolve, reject) => {
    http
      .get(url, (res) => {
        let data = "";
        res.on("data", (chunk) => (data += chunk));
        res.on("end", () => {
          try {
            resolve(JSON.parse(data));
          } catch (e) {
            reject(e);
          }
        });
      })
      .on("error", reject);
  });
}

async function showMenu() {
  let menu;
  try {
    ({ menu } = await fetchJSON(`${SERVER}/menu`));
  } catch (err) {
    console.error("Could not reach server:", err.message);
    console.error("Make sure the server is running: node server.js");
    rl.close();
    return;
  }

  console.log("\n===== FILE RENDERING MENU =====");
  menu.forEach((item) => console.log(`${item.option}. ${item.label}  (${item.fileName})`));
  console.log("0. Exit");
  console.log("================================");

  rl.question("Choose an option: ", async (answer) => {
    if (answer.trim() === "0") {
      console.log("Goodbye!");
      rl.close();
      return;
    }

    try {
      const result = await fetchJSON(`${SERVER}/render/${answer.trim()}`);
      console.log(`\n--- Request ID: ${result.requestId} ---`);
      if (result.error) {
        console.log("Error:", result.error);
      } else {
        console.log(`File: ${result.fileName}  (type: ${result.type})`);
        console.log("--- Rendered Content ---");
        console.log(result.rendered);
      }
      console.log("------------------------\n");
    } catch (err) {
      console.error("Request failed:", err.message);
    }

    showMenu();
  });
}

console.log("Connecting to menu-based file rendering server...");
showMenu();
