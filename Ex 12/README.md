# Node.js Assignment 12

This package contains three parts, each in its own folder. Every server part
uses **Express.js**.

Requires **Node.js v16+** (uses `crypto.randomUUID()`, native `fs.promises`).

```
NodeJS_Assignment/
├── a_simple_program/
│   └── hello.js
├── b_file_server_streaming/
│   ├── server.js
│   ├── client.js
│   ├── package.json
│   └── files/sample.txt
├── c_menu_based_client_server/
│   ├── server.js
│   ├── client.js
│   ├── package.json
│   ├── modules/
│   │   ├── idGenerator.js
│   │   ├── logger.js
│   │   └── renderers/
│   │       ├── textRenderer.js
│   │       ├── jsonRenderer.js
│   │       ├── csvRenderer.js
│   │       ├── htmlRenderer.js
│   │       └── imageRenderer.js
│   ├── files/ (document.txt, data.json, report.csv, page.html, photo.png)
│   └── logs/  (request_log.csv is created here at runtime)
└── README.md
```

---

## a) Execution of a Simple Program

```bash
cd a_simple_program
node hello.js
```

Demonstrates basic console output, arithmetic, a recursive factorial
function, array operations, and Node's asynchronous execution model
(`setTimeout` running after the synchronous code finishes).

---

## b) File Server with a Streaming Data Model (Express.js)

Instead of reading an entire file into memory and sending it in one shot,
the server uses `fs.createReadStream()` piped directly into the HTTP
response. It also supports HTTP `Range` headers, the same mechanism
browsers and video players use to stream/seek large media files in
chunks.

**Run the server:**
```bash
cd b_file_server_streaming
npm install
node server.js
```

**Run the client** (in a second terminal, while the server is running):
```bash
node client.js sample.txt
```

The client streams the file from the server and writes it to disk while
printing a live download-progress percentage — demonstrating streaming
on the client side.

**Endpoints:**
| Method | Route                  | Purpose                                |
|--------|-------------------------|-----------------------------------------|
| GET    | `/files`                | List files available to stream          |
| GET    | `/stream/:filename`     | Stream a file (supports `Range` header) |
| POST   | `/upload/:filename`     | Upload a file via a writable stream     |

You can also test it directly with curl:
```bash
curl http://localhost:3000/files
curl http://localhost:3000/stream/sample.txt -o out.txt
curl -H "Range: bytes=0-99" http://localhost:3000/stream/sample.txt -o partial.txt
```

---

## c) Menu-Based Client/Server System with Multiple Modules + Logging

**Use case model:** a "Digital Document Portal" where a client picks a
document type from a menu and the server renders it using a dedicated
module for that file type.

**Modules:**
| Module                          | Responsibility                                   |
|----------------------------------|---------------------------------------------------|
| `modules/idGenerator.js`         | Creates a unique request ID (`crypto.randomUUID`) |
| `modules/logger.js`              | Appends every request to `logs/request_log.csv`   |
| `modules/renderers/textRenderer.js`  | Renders `.txt` files                          |
| `modules/renderers/jsonRenderer.js`  | Renders `.json` files (pretty-printed)        |
| `modules/renderers/csvRenderer.js`   | Renders `.csv` files as an aligned table      |
| `modules/renderers/htmlRenderer.js`  | Renders `.html` files (tag-stripped preview + raw HTML) |
| `modules/renderers/imageRenderer.js` | Reports image metadata + base64 preview       |

**Run the server:**
```bash
cd c_menu_based_client_server
npm install
node server.js
```

**Run the interactive menu client** (in a second terminal):
```bash
node client.js
```

You'll see:
```
===== FILE RENDERING MENU =====
1. Text Document  (document.txt)
2. JSON Data  (data.json)
3. CSV Report  (report.csv)
4. HTML Page  (page.html)
5. Image File  (photo.png)
0. Exit
================================
Choose an option:
```

Pick an option and the server renders that file's content and returns
it along with a unique `requestId`.

**Request logging:**
Every request — whether it succeeds (200), asks for an invalid option
(404), or hits a server error (500) — is appended as one row to
`logs/request_log.csv` in this format:

```
RequestID,DateTime,FileName,ResponseStatus
REQ-3fa9c1de-...,2026-09-09T10:15:32.123Z,document.txt,200
REQ-8b2e77aa-...,2026-09-09T10:16:01.456Z,UNKNOWN,404
```

You can also view the log directly from the server:
```bash
curl http://localhost:4000/logs
```

---

## Notes
- `npm install` in `b_file_server_streaming/` and `c_menu_based_client_server/`
  installs Express — the only external dependency used across the project.
- `a_simple_program/` needs no dependencies at all.
- Run the `server.js` in one terminal and the matching `client.js` in
  another for each part.
