#!/usr/bin/env node
// Serves build/client the way S3 + CloudFront serve the live site, for checking a production build
// locally. `vite preview` is not a good stand-in here: it answers every path with the home page's
// HTML, so the prerendered pages would not show.
//
//   /properties/pbgh-garden -> build/client/properties/pbgh-garden/index.html  (CloudFront function)
//   missing paths           -> build/client/404/index.html with a 404 status   (CloudFront error page)
//
// Usage: npm run build && npm run preview   (PORT=4173 by default)

import fs from 'node:fs'
import http from 'node:http'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'build', 'client')
const port = Number(process.env.PORT ?? 4173)

const CONTENT_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.mp4': 'video/mp4',
  '.json': 'application/json',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml',
}

if (!fs.existsSync(path.join(root, 'index.html'))) {
  console.error('No build found in build/client. Run `npm run build` first.')
  process.exit(1)
}

function resolveFile(uri) {
  if (uri.endsWith('/')) uri += 'index.html'
  else if (!path.extname(uri)) uri += '/index.html'
  const file = path.normalize(path.join(root, uri))
  if (!file.startsWith(root)) return null
  return fs.existsSync(file) && fs.statSync(file).isFile() ? file : null
}

http
  .createServer((req, res) => {
    const uri = decodeURIComponent(new URL(req.url ?? '/', 'http://localhost').pathname)
    let file = resolveFile(uri)
    let status = 200
    if (!file) {
      file = path.join(root, '404', 'index.html')
      status = 404
    }
    res.writeHead(status, { 'Content-Type': CONTENT_TYPES[path.extname(file)] ?? 'application/octet-stream' })
    fs.createReadStream(file).pipe(res)
  })
  .listen(port, () => {
    console.log(`Serving build/client like CloudFront at http://localhost:${port}`)
  })
