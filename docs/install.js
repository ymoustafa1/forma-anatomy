'use strict';
const el = id => document.getElementById(id);
const standalone = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
const onTablet = /iPad|iPhone/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const total = Object.values(archive.files).reduce((n,file) => n+file[1],0);
let working = false;
function showPicker() {
  el('steps').hidden = true;
  el('install').hidden = false;
  el('headline').innerHTML = 'Install your<br><em>offline library</em>';
}
function ready() {
  showPicker();
  el('headline').innerHTML = 'Ready to<br><em>explore</em>';
  el('prompt').textContent = 'All 330 views, 3D models and scans are on this device.';
  el('extra').textContent = 'Save a backup from My bookmarks before clearing website data or removing this app.';
  el('open').hidden = false;
  el('help').hidden = el('transfer').hidden = el('pick').hidden = true;
  el('status').textContent = '';
}
function render(done) {
  const n = Math.min(100, Math.floor(100*done/total));
  el('bar').value = n;
  el('percent').textContent = n+'%';
  el('stage').textContent = 'Checking and saving '+Math.round(done/1000000).toLocaleString()+' of '+Math.round(total/1000000).toLocaleString()+' MB';
}
async function init() {
  if (standalone) showPicker();
  if (!isSecureContext || !('serviceWorker' in navigator) || !('indexedDB' in window) || !crypto.subtle) {
    throw Error('Open the original HTTPS link in a regular Safari tab. Private browsing and in-app browsers can prevent offline storage.');
  }
  try { new DecompressionStream('deflate-raw'); } catch {
    throw Error('Update iPadOS and open this page in Safari. This browser cannot read the offline library.');
  }
  const sw = navigator.serviceWorker;
  const controller = new Promise(resolve => {
    if (sw.controller) resolve();
    else sw.addEventListener('controllerchange',resolve,{once:true});
  });
  if (!sw.controller) await sw.register('./sw.js', {updateViaCache:'none'});
  await Promise.race([
    Promise.all([sw.ready, controller]),
    new Promise((_,reject)=>setTimeout(()=>reject(Error('Setup needs a connection the first time. Reconnect, then reload.')),45000))
  ]);
  const keys = await allKeys();
  if (isComplete(keys)) {
    ready();
    if (standalone && !location.search) location.replace('viewer/index.html');
    return;
  }
  if (keys.size) {
    showPicker();
    el('prompt').textContent = 'Part of your library is saved. Choose the same ZIP in Files to pick up where you left off.';
    el('pickText').textContent = 'Resume with ZIP';
  }
  if (!standalone && !onTablet) el('instead').hidden = false;
  el('pick').disabled = false;
}
function report(error) {
  if (error.name === 'QuotaExceededError') return 'Storage is full. Free space on your iPad, then choose the same ZIP to resume.';
  if (['NotReadableError','NotFoundError'].includes(error.name))
    return 'The file is unavailable. In Files, download the ZIP to On My iPad and select it again.';
  return error.message || 'Unable to save the library. Choose the ZIP to retry.';
}
async function install(file) {
  if (!file || working) return;
  working = true;
  let wake;
  try {
    el('status').textContent = '';
    if (file.size !== archive.size) throw Error('Choose the original 1.42 GB Forma-Anatomy-2.0.zip. Wait for the entire download to finish first.');
    el('pick').hidden = el('help').hidden = true;
    el('transfer').hidden = false;
    el('extra').textContent = 'Keep the app open. Your ZIP stays on this device.';
    render(0);
    try { wake = await navigator.wakeLock?.request('screen'); } catch {}
    try { await navigator.storage?.persist?.(); } catch {}
    const keys = await allKeys();
    let done = 0, lastPaint = 0;
    for (const [offset,size,,,hashes] of Object.values(archive.files)) {
      for (const [i,hash] of hashes.entries()) {
        const count = Math.min(archive.block,size-i*archive.block);
        if (!keys.has(hash)) {
          const start = offset+i*archive.block;
          const block = await file.slice(start,start+count).arrayBuffer();
          const digest = new Uint8Array(await crypto.subtle.digest('SHA-256',block));
          if (block.byteLength !== count || Array.from(digest,v=>v.toString(16).padStart(2,'0')).join('') !== hash)
            throw Error('The library does not match version 2.0. Download a fresh ZIP, then choose it again. Verified parts are already saved.');
          await writeBlock(hash,block);
          keys.add(hash);
        }
        done += count;
        if (performance.now()-lastPaint > 80) { render(done); lastPaint=performance.now(); }
      }
    }
    if (!isComplete(await allKeys())) throw Error('The library was interrupted. Choose the same ZIP to resume.');
    ready();
  } catch (error) {
    el('pick').hidden = el('help').hidden = false;
    el('transfer').hidden = true;
    el('status').textContent = report(error);
    el('extra').textContent = 'You can choose the same file again. Verified blocks are kept.';
  } finally {
    try { await wake?.release(); } catch {}
    working = false;
  }
}
el('instead').onclick = showPicker;
el('retry').onclick = () => location.reload();
el('pick').onclick = () => el('file').click();
el('file').onchange = async event => {
  const input=event.target;
  await install(input.files[0]);
  input.value = '';
};
init().catch(error => {
  el('status').textContent = report(error)+' Use a regular Safari window with internet access for the initial setup.';
  el('retry').hidden = false;
  el('pick').hidden = true;
});
