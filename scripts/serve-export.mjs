#!/usr/bin/env node
/**
 * node scripts/serve-export.mjs : sert le dossier out/ (après `npm run build`) sur
 * http://localhost:3809, comme GitHub Pages — pour vérifier le site compilé tel qu'il
 * sera publié (pages, fichiers .txt de navigation, photos). Outil local, jamais publié.
 *
 * Comme GitHub Pages : textes compressés (gzip), cache de 10 minutes, page 404 du site.
 * Les mesures de vitesse (Lighthouse) faites ici sont donc comparables à celles en ligne.
 */
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import zlib from "node:zlib";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "out");
const PORT = Number(process.env.PORT ?? 3809);
const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".webmanifest": "application/manifest+json",
  ".xml": "application/xml",
  ".avif": "image/avif",
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
  ".mp4": "video/mp4",
};
/** Types compressés par GitHub Pages (les images et vidéos le sont déjà). */
const COMPRESSIBLE = new Set([".html", ".txt", ".js", ".css", ".json", ".webmanifest", ".xml", ".svg"]);

function send(req, res, file, status) {
  const ext = path.extname(file);
  const headers = { "content-type": TYPES[ext] ?? "application/octet-stream", "cache-control": "max-age=600", vary: "Accept-Encoding" };
  if (COMPRESSIBLE.has(ext) && /\bgzip\b/.test(req.headers["accept-encoding"] ?? "")) {
    res.writeHead(status, { ...headers, "content-encoding": "gzip" });
    return fs.createReadStream(file).pipe(zlib.createGzip()).pipe(res);
  }
  res.writeHead(status, { ...headers, "content-length": fs.statSync(file).size });
  fs.createReadStream(file).pipe(res);
}

http
  .createServer((req, res) => {
    let file;
    try {
      file = path.join(ROOT, decodeURIComponent(req.url.split("?")[0]));
    } catch {
      return res.writeHead(400).end(); // adresse mal formée
    }
    if (file !== ROOT && !file.startsWith(ROOT + path.sep)) return res.writeHead(403).end();
    if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, "index.html");
    if (!fs.existsSync(file)) return send(req, res, path.join(ROOT, "404.html"), 404);
    send(req, res, file, 200);
  })
  .listen(PORT, "localhost", () => console.log(`Site compilé servi sur http://localhost:${PORT}`));
