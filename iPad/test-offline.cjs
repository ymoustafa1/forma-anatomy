// Requires Playwright with WebKit. Run with node iPad/test-offline.cjs /path/to/Forma-Anatomy-2.0.zip
const { webkit } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const http = require('node:http');
const path = require('node:path');
const { once } = require('node:events');

const types = { '.html':'text/html', '.js':'text/javascript', '.css':'text/css', '.webmanifest':'application/manifest+json', '.png':'image/png', '.webp':'image/webp' };
const scope = '/forma-anatomy/';
const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  const file = url.pathname.slice(scope.length) || 'index.html';
  if (!url.pathname.startsWith(scope) || !/^(viewer\/)?[a-z0-9-]+\.[a-z]+$/.test(file)) return res.writeHead(404).end();
  try {
    const bytes = await fs.readFile(path.join(__dirname, '../docs', file));
    res.writeHead(200, { 'Content-Type': types[path.extname(file)] }).end(bytes);
  } catch { res.writeHead(404).end(); }
});

async function test() {
  const zip = path.resolve(process.argv[2]);
  assert.equal((await fs.stat(zip)).size, 1415880914);
  const browser = await webkit.launch();
  try {
    server.listen(0,'127.0.0.1');
    await once(server,'listening');
    const base = 'http://127.0.0.1:' + server.address().port + scope;
    const page = await browser.newPage({viewport:{width:820,height:1140},hasTouch:true});
    await page.goto(base);
    await page.waitForFunction(() => !document.querySelector('#pick').disabled);
    await page.goto(base+'viewer/index.html');
    await page.waitForURL(base+'?setup');
    await page.waitForFunction(() => !document.querySelector('#pick').disabled);
    await page.evaluate(() => document.querySelector('#instead').click());
    await page.setInputFiles('#file',{name:'short.zip',mimeType:'application/zip',buffer:Buffer.alloc(42)});
    await page.locator('#status').filter({hasText:'1.42'}).waitFor();
    await page.setInputFiles('#file',zip);
    await page.waitForFunction(() => document.querySelector('#bar').value >= 10);
    await page.reload();
    await page.locator('#pickText').filter({hasText:'Resume'}).waitFor();
    await page.setInputFiles('#file',zip);
    await page.locator('#open').waitFor({timeout:180000});
    await new Promise(resolve => { server.close(resolve); server.closeAllConnections(); });
    console.log('Import resumed and completed. HTTP server stopped.');
    const ready = () => page.waitForFunction(() => document.documentElement.dataset.ready === 'true');
    await page.goto(base+'viewer/index.html?test');
    await ready();
    assert.equal(await page.evaluate(() => Object.keys(window.atlasTest.v.scenes).length),330);
    await page.setViewportSize({width:1180,height:820});
    for (const id of ['S26','S11','S40','X11M','X04D','S19']) {
      const loaded = await page.evaluate(async id => {
        const a = window.atlasTest;
        await a.openScene(id);
        return a.s.scene === id && a.v.active().length > 0;
      },id);
      assert.ok(loaded,id);
    }
    const video = await page.evaluate(async () => {
      const r = await fetch('assets/tour.mp4',{headers:{Range:'bytes=14-33'}});
      return [r.status,(await r.arrayBuffer()).byteLength,r.headers.get('Content-Range')];
    });
    assert.deepEqual(video,[206,20,'bytes 14-33/21897328']);
    await page.evaluate(async () => {
      const {ScanData} = await import('./scan-data.js');
      const volume = new ScanData();
      await volume.open('ctf',()=>{});
      volume.close?.();
    });
    await page.goto(base);
    await page.click('#open');
    await ready();
    console.log('Passed offline launch, 330-view catalog, six scene changes, video byte range, CT and reopen.');
  } finally {
    if (server.listening) server.close();
    await browser.close();
  }
}
test().catch(err => {console.error(err); process.exitCode=1;});
