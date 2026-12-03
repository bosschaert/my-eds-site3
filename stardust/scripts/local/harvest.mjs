// Harvest stylesheets, images and fonts the live pages load, through a real browser.
// Usage: node stardust/scripts/local/harvest.mjs <url>… [--out stardust/current/assets]
// Writes: <out>/css/<path>, <out>/media/<path>, <out>/fonts/<path> (path = URL pathname, same-origin
// files keep their tree; off-origin files go under _ext/<host>/), plus <out>/harvest.json (url → file).
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
let out = 'stardust/current/assets';
const urls = [];
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--out') out = args[++i];
  else urls.push(args[i]);
}
const indexFile = path.join(out, 'harvest.json');
const index = fs.existsSync(indexFile) ? JSON.parse(fs.readFileSync(indexFile, 'utf8')) : {};

function target(u, kind) {
  const p = new URL(u);
  let rel = decodeURIComponent(p.pathname).replace(/^\/+/, '');
  if (!rel || rel.endsWith('/')) rel += 'index';
  if (p.hostname !== 'www.mizuhobank.co.jp') rel = path.join('_ext', p.hostname, rel);
  return path.join(out, kind, rel);
}

const browser = await chromium.launch({ channel: 'chrome', headless: true }).catch(() => chromium.launch({ headless: true }));
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: 'ja-JP' });
const page = await ctx.newPage();
const pending = [];
page.on('response', (res) => {
  const type = res.request().resourceType();
  const kind = type === 'stylesheet' ? 'css' : type === 'image' ? 'media' : type === 'font' ? 'fonts' : null;
  if (!kind || res.status() !== 200 || index[res.url()]) return;
  pending.push(res.body().then((buf) => {
    const f = target(res.url(), kind);
    fs.mkdirSync(path.dirname(f), { recursive: true });
    fs.writeFileSync(f, buf);
    index[res.url()] = f;
  }).catch(() => {}));
});
for (const u of urls) {
  try {
    const r = await page.goto(u, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await page.waitForTimeout(2500);
    for (let y = 0; y < 12; y++) { await page.mouse.wheel(0, 900); await page.waitForTimeout(250); }
    await page.setViewportSize({ width: 360, height: 800 });
    await page.waitForTimeout(1200);
    for (let y = 0; y < 16; y++) { await page.mouse.wheel(0, 800); await page.waitForTimeout(200); }
    await page.setViewportSize({ width: 1440, height: 900 });
    console.log(`[harvest] ${r ? r.status() : '?'} ${u}`);
  } catch (e) { console.log(`[harvest] FAIL ${u} ${e.message.split('\n')[0]}`); }
  await page.waitForTimeout(1000);
}
await Promise.all(pending);
fs.writeFileSync(indexFile, JSON.stringify(index, null, 1));
console.log(`[harvest] ${Object.keys(index).length} files indexed → ${indexFile}`);
await browser.close();
