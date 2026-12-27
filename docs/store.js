'use strict';
// Keep model storage separate from the viewer's bookmarks, scores and annotations.
const storeName = 'library';
let connection;
function database() {
  if (connection) return connection;
  connection = new Promise((resolve, reject) => {
    const request = indexedDB.open('forma.offline.' + archive.hash.slice(0,16), 1);
    request.onupgradeneeded = () => request.result.createObjectStore(storeName);
    request.onerror = () => { connection = null; reject(request.error); };
    request.onsuccess = () => {
      const db = request.result;
      db.onclose = () => { connection = null; };
      db.onversionchange = () => { db.close(); connection = null; };
      resolve(db);
    };
  });
  return connection;
}
async function access(mode, operation) {
  const db = await database();
  return new Promise((resolve,reject) => {
    const tx = db.transaction(storeName, mode);
    const req = operation(tx.objectStore(storeName));
    tx.oncomplete = () => resolve(req.result);
    tx.onabort = () => reject(tx.error || Error('The iPad stopped writing to storage.'));
  });
}
const readBlock = key => access('readonly', table => table.get(key));
const allKeys = async () => new Set(await access('readonly', table => table.getAllKeys()));
const writeBlock = (key,data) => access('readwrite', table => table.put(data,key));
const isComplete = keys => Object.values(archive.files).every(info => info[4].every(hash => keys.has(hash)));

