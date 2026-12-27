"""Generate the Home Screen app's trusted inventory from the unmodified GitHub release."""
import hashlib
import json
from pathlib import Path
import struct
import sys
from zipfile import ZipFile

repo = Path(__file__).resolve().parents[1]
out = repo / 'docs'
path = Path(sys.argv[1])
expected, name = (repo / 'SHA256SUMS.txt').read_text().split()
prefix = 'Forma Anatomy/Forma Anatomy.app/Contents/Resources/Web/'
block_size = 4 * 1024 * 1024
files = {}
with path.open('rb') as data, ZipFile(path) as archive:
    digest = hashlib.sha256()
    for chunk in iter(lambda: data.read(block_size), b''):
        digest.update(chunk)
    if digest.hexdigest() != expected:
        sys.exit('Unrecognized release. Keep the original GitHub ZIP intact.')
    for entry in archive.infolist():
        if entry.is_dir() or not entry.filename.startswith(prefix):
            continue
        key = entry.filename[len(prefix):]
        assert key not in files and '..' not in key and not key.startswith('/')
        assert entry.compress_type in (0, 8) and entry.file_size > 0
        data.seek(entry.header_offset)
        header = data.read(30)
        assert header[:4] == b'PK\x03\x04'
        data.seek(sum(struct.unpack_from('<HH', header, 26)), 1)
        offset = data.tell()
        hashes = [hashlib.sha256(data.read(min(block_size, entry.compress_size-i))).hexdigest()
                  for i in range(0, entry.compress_size, block_size)]
        files[key] = [offset, entry.compress_size, entry.file_size, entry.compress_type, hashes]
    assert len(files) == 617 and sum(p.endswith('.glb') for p in files) == 138
    for source, target in [('assets/forma.webp','portrait.webp'),('assets/mark.png','icon.png')]:
        (out / target).write_bytes(archive.read(prefix+source))
    # The viewer and its controls still come from the verified archive.
    html = archive.read(prefix+'index.html').decode()
    html = html.replace('<title>', '''<link rel="manifest" href="../app.webmanifest">
  <link rel="apple-touch-icon" href="../icon.png">
  <meta name="mobile-web-app-capable" content="yes">
  <meta name="apple-mobile-web-app-capable" content="yes">
  <link rel="stylesheet" href="../bridge.css">
  <script src="../bridge.js"></script>
  <title>''')
    (out / 'viewer/index.html').write_text(html)
    ui = archive.read(prefix+'ui.js').decode()
    needle = 'export function download(data,name){'
    assert ui.count(needle) == 1
    (out/'viewer/ui.js').write_text(ui.rstrip().replace(needle, needle+'\n  if(window.formaSave)return window.formaSave(data,name);') + '\n')
    info = dict(name=name, size=path.stat().st_size, block=block_size, hash=expected, files=files)
    (out / 'archive.js').write_text('const archive = '+json.dumps(info, separators=(',', ':'))+';\n')
print(len(files),'resources,',sum(len(f[4]) for f in files.values()),'verified blocks')
