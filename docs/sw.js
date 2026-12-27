'use strict';
importScripts('./archive.js','./store.js');
const cachePrefix = 'forma-installer-' + self.registration.scope;
const cacheID = cachePrefix + 'v2';
const shell = ['index.html','app.webmanifest','icon.png','icon-192.png','icon-512.png','portrait.webp','install.css','install.js',
  'archive.js','store.js','bridge.js','bridge.css','viewer/index.html','viewer/ui.js'];
const root = new URL(self.registration.scope);
self.addEventListener('install', event => event.waitUntil((async () => {
  const cache = await caches.open(cacheID);
  await cache.addAll(shell.map(file => new Request(new URL(file,root), {cache:'reload'})));
  await self.skipWaiting();
})()));
self.addEventListener('activate', event => event.waitUntil((async () => {
  await self.clients.claim();
  for (const name of await caches.keys())
    if (name.startsWith(cachePrefix) && name !== cacheID) await caches.delete(name);
})()));

const mime = {
  glb:'model/gltf-binary',bin:'application/octet-stream',json:'application/json',
  js:'text/javascript',css:'text/css',jpg:'image/jpeg',png:'image/png',webp:'image/webp',
  svg:'image/svg+xml',mp4:'video/mp4',txt:'text/plain'
};
function inflate(info) {
  // Pull one verified block at a time, including for the 200 MB CT studies.
  let i = 0;
  const source = new ReadableStream({
    async pull(out) {
      const data = await readBlock(info[4][i++]);
      if (!data) throw Error('Missing library data. Reopen the installer.');
      out.enqueue(new Uint8Array(data));
      if (i === info[4].length) out.close();
    }
  });
  return info[3] === 8 ? source.pipeThrough(new DecompressionStream('deflate-raw')) : source;
}
let film;
async function resource(path, info, req) {
  const length = info[2], type = mime[path.split('.').pop()] || 'application/octet-stream';
  const headers = new Headers({'Content-Type':type, 'Content-Length':length, 'Cache-Control':'no-store',
    'X-Content-Type-Options':'nosniff', 'Cross-Origin-Resource-Policy':'same-origin'});
  if (req.method === 'HEAD') return new Response(null,{headers});
  if (type !== 'video/mp4') return new Response(inflate(info),{headers});
  // Safari requests byte ranges for local MP4 playback as well as seeking.
  headers.set('Accept-Ranges','bytes');
  const range = req.headers.get('Range');
  if (!range) return new Response(inflate(info),{headers});
  const match = /^bytes=(\d*)-(\d*)$/.exec(range);
  if (match && (match[1] || match[2])) {
    const start = match[1] ? Number(match[1]) : Math.max(0,length-Number(match[2]));
    const end = match[1] && match[2] ? Math.min(length-1,Number(match[2])) : length-1;
    if (start <= end) {
      film ||= new Response(inflate(info)).blob().catch(err => { film=null; throw err; });
      headers.set('Content-Length',end-start+1);
      headers.set('Content-Range',`bytes ${start}-${end}/${length}`);
      return new Response((await film).slice(start,end+1,type), {status:206, headers});
    }
  }
  return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+length}});
}
self.addEventListener('fetch', event => {
  const req = event.request, url = new URL(req.url);
  if (!['GET','HEAD'].includes(req.method) || url.origin !== root.origin || !url.pathname.startsWith(root.pathname)) return;
  const path = decodeURIComponent(url.pathname.slice(root.pathname.length)) || 'index.html';
  if (shell.includes(path)) {
    const file = new URL(path,root);
    event.respondWith(caches.open(cacheID).then(async cache => {
      if (path === 'viewer/index.html' && req.mode === 'navigate' && !isComplete(await allKeys()))
        return Response.redirect(new URL('?setup',root));
      return (await cache.match(file)) || fetch(file);
    }));
    return;
  }
  if (!path.startsWith('viewer/')) return;
  const key = path.slice(7);
  if (Object.hasOwn(archive.files,key)) event.respondWith(resource(key,archive.files[key],req));
});
