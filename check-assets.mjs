#!/usr/bin/env node
/* ============================================================
   فحص رقم البناء (cache busting)
   - كل ملف محلي (src/href) في أي HTML لازم يكون معاه ?v=
   - الرقم لازم يطابق BUILD_VERSION اللي في assets/js/data.js
   التشغيل:  node check-assets.mjs
   ============================================================ */
import fs from 'fs';
import path from 'path';

const root = path.dirname(new URL(import.meta.url).pathname);
const dataJs = fs.readFileSync(path.join(root, 'assets/js/data.js'), 'utf8');
const build = (dataJs.match(/BUILD_VERSION\s*=\s*'([^']+)'/) || [])[1];

if (!build) {
  console.log('FAIL: BUILD_VERSION مش موجود في assets/js/data.js');
  process.exit(1);
}

const htmls = fs.readdirSync(root).filter(f => f.endsWith('.html'));
let bad = 0, count = 0;

for (const f of htmls) {
  const html = fs.readFileSync(path.join(root, f), 'utf8');
  const re = /(?:src|href)\s*=\s*"([^"]+)"/g;
  let m;
  while ((m = re.exec(html))) {
    const url = m[1];
    if (/^(https?:)?\/\//.test(url) || url.startsWith('#') || url.startsWith('mailto:') ||
        url.startsWith('tel:') || url.startsWith('data:')) continue;
    count++;
    const q = url.match(/[?&]v=([^&"]+)/);
    if (!q) { console.log('FAIL ' + f + ': ' + url + ' — مفيش ?v='); bad++; continue; }
    if (q[1] !== build) { console.log('FAIL ' + f + ': ' + url + ' — الرقم ' + q[1] + ' مش ' + build); bad++; }
  }
}

/* ملفات الـJS كمان: أي صور محلية بتتبني في الكود لازم تعدي على asset() */
const appJs = fs.readFileSync(path.join(root, 'assets/js/app.js'), 'utf8');
const raw = appJs.match(/src="images\/[^"]+"/g) || [];
if (raw.length) { console.log('FAIL app.js: صور من غير asset(): ' + raw.join(', ')); bad += raw.length; }

console.log(bad
  ? '\n' + bad + ' مرجع من ' + count + ' فيه مشكلة'
  : 'OK — ' + count + ' مرجع محلي في ' + htmls.length + ' ملف HTML كلهم ?v=' + build + '، وصور الـJS كلها بتعدي على asset()');
process.exit(bad ? 1 : 0);
