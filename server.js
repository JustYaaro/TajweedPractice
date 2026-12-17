// Tajweed Practice — tiny static server (no dependencies).
// Works on Wispbyte / any Node host. Port from env PORT, else 3000.
const http = require("http");
const fs = require("fs");
const path = require("path");

const root = __dirname;
const port = process.env.PORT || process.env.SERVER_PORT || 3000;
const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json",
  ".b64": "text/plain; charset=utf-8",
  ".mp3": "audio/mpeg",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon"
};

const server = http.createServer((req, res) => {
  let urlPath = decodeURIComponent((req.url || "/").split("?")[0]);
  if (urlPath === "/") urlPath = "/index.html";
  const filePath = path.normalize(path.join(root, urlPath));
  if (!filePath.startsWith(root)) {
    res.writeHead(403); return res.end("Forbidden");
  }
  fs.readFile(filePath, (err, data) => {
    if (err) {
      // SPA-style fallback for unknown paths
      return fs.readFile(path.join(root, "index.html"), (e2, index) => {
        if (e2) { res.writeHead(404); return res.end("Not found"); }
        res.writeHead(200, { "Content-Type": types[".html"] });
        res.end(index);
      });
    }
    res.writeHead(200, {
      "Content-Type": types[path.extname(filePath).toLowerCase()] || "application/octet-stream",
      "Cache-Control": urlPath.endsWith(".b64") ? "public, max-age=604800" : "no-cache"
    });
    res.end(data);
  });
});

server.listen(port, "0.0.0.0", () => {
  console.log("Tajweed Practice running on port " + port);
});
