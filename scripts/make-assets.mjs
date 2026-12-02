import { chromium } from 'playwright';
import sharp from 'sharp';
import path from 'node:path';
import fs from 'node:fs';

const root = process.cwd();
const b64 = (f) => fs.readFileSync(f).toString('base64');
const geist = `data:font/woff2;base64,${b64(path.join(root, 'node_modules/geist/dist/fonts/geist-sans/Geist-Variable.woff2'))}`;
const geistMono = `data:font/woff2;base64,${b64(path.join(root, 'node_modules/geist/dist/fonts/geist-mono/GeistMono-Variable.woff2'))}`;
const serif = `data:font/woff2;base64,${b64(path.join(root, 'node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff2'))}`;
const portrait = `data:image/jpeg;base64,${b64(path.join(root, 'public/profile.jpg'))}`;

const fonts = `
@font-face{font-family:Geist;src:url('${geist}') format('woff2');font-weight:100 900;}
@font-face{font-family:GeistMono;src:url('${geistMono}') format('woff2');font-weight:100 900;}
@font-face{font-family:Instrument;src:url('${serif}') format('woff2');font-weight:400;font-style:italic;}
*{box-sizing:border-box;margin:0;padding:0}
`;

const grain = `background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");`;

const hideout = `<!doctype html><html><head><style>${fonts}
body{width:1600px;height:1000px;background:#0b0b0c;color:#f3f0e8;font-family:Geist;overflow:hidden;position:relative;}
.grain{position:absolute;inset:0;opacity:.08;${grain};z-index:5;pointer-events:none}
.grid{position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.05) 1px,transparent 1px);background-size:100px 100px;mask-image:radial-gradient(80% 80% at 50% 40%,#000,transparent)}
.top{position:absolute;left:70px;right:70px;top:54px;display:flex;justify-content:space-between;font-family:GeistMono;font-size:14px;letter-spacing:.22em;text-transform:uppercase;color:#8e8c85}
.hero{position:absolute;left:66px;top:180px;right:66px}
.eyebrow{font-family:GeistMono;font-size:15px;letter-spacing:.28em;text-transform:uppercase;color:#e94a20;margin-bottom:30px}
h1{font-size:286px;line-height:.76;letter-spacing:-.075em;font-weight:600;text-transform:uppercase}
h1 span{display:block}
.outline{color:transparent;-webkit-text-stroke:2px #f3f0e8}
.serif{font-family:Instrument;font-style:italic;text-transform:none;letter-spacing:-.045em;color:#e94a20;font-size:218px;margin-left:28px;line-height:.9}
.bottom{position:absolute;left:70px;right:70px;bottom:55px;display:flex;justify-content:space-between;align-items:flex-end;border-top:1px solid rgba(255,255,255,.15);padding-top:24px}
.meta{font-family:GeistMono;font-size:13px;line-height:1.9;letter-spacing:.14em;text-transform:uppercase;color:#a9a69e}
.pole{position:absolute;right:120px;top:185px;width:88px;height:540px;border-radius:99px;overflow:hidden;border:1px solid rgba(255,255,255,.22);transform:rotate(13deg);box-shadow:0 40px 120px rgba(0,0,0,.6)}
.pole:before{content:"";position:absolute;inset:-40%;background:repeating-linear-gradient(125deg,#f3f0e8 0 26px,#e94a20 26px 52px,#1e2a44 52px 78px);filter:saturate(.9);animation:none}
.orb{position:absolute;right:-120px;top:-160px;width:900px;height:900px;border-radius:50%;background:radial-gradient(circle at 40% 40%,rgba(233,74,32,.22),transparent 60%);filter:blur(10px)}
</style></head><body><div class="orb"></div><div class="grid"></div><div class="grain"></div>
<div class="pole"></div>
<div class="top"><span>Hideout Barber — Milton Keynes</span><span>Brand / Web / 2026</span></div>
<div class="hero"><p class="eyebrow">A digital front door</p><h1><span>Hide</span><span class="outline">out</span></h1><div class="serif">Barber.</div></div>
<div class="bottom"><div class="meta">Design &amp; build<br/>Oloyede Micheal</div><div class="meta" style="text-align:right">Hospitality<br/>Responsive website</div></div>
</body></html>`;

const og = `<!doctype html><html><head><style>${fonts}
body{width:1200px;height:630px;background:#f1efe9;color:#111113;font-family:Geist;overflow:hidden;position:relative}
.grain{position:absolute;inset:0;opacity:.05;${grain};z-index:8}
.grid{position:absolute;inset:0;background-image:linear-gradient(rgba(17,17,19,.055) 1px,transparent 1px),linear-gradient(90deg,rgba(17,17,19,.055) 1px,transparent 1px);background-size:80px 80px;mask-image:radial-gradient(85% 85% at 20% 30%,#000,transparent)}
.wrap{position:absolute;inset:46px;border:1px solid rgba(17,17,19,.16);padding:42px 46px;display:flex;flex-direction:column;justify-content:space-between}
.top{display:flex;justify-content:space-between;align-items:center;width:760px;font-family:GeistMono;font-size:11px;letter-spacing:.18em;text-transform:uppercase;color:#55534d}
.roleline{font-family:GeistMono;font-size:10px;letter-spacing:.18em;text-transform:uppercase;color:#706e67;margin-bottom:18px}
.logo{display:flex;align-items:center;gap:14px}.mark{width:48px;height:48px;border-radius:14px;background:#111113;color:#f1efe9;display:grid;place-items:center;font-size:19px;letter-spacing:-.08em}.mark i{color:#e94a20;font-style:normal}
h1{font-family:Geist, sans-serif;font-size:82px;line-height:.91;letter-spacing:-.055em;font-weight:500;max-width:760px}
h1 em{font-family:Instrument;font-style:italic;font-weight:400;letter-spacing:-.03em;color:#4c4a45}
h1 .dot{color:#e94a20}
.bottom{display:flex;flex-direction:column;justify-content:flex-start;align-items:flex-start;width:700px;border-top:1px solid rgba(17,17,19,.16);padding-top:20px;gap:12px}
.role{font-size:15px;color:#3c3b38;max-width:450px;line-height:1.55}
.badge{font-family:GeistMono;font-size:10px;letter-spacing:.16em;text-transform:uppercase;color:#2d7d55;display:flex;align-items:center;gap:8px}
.badge:before{content:"";width:6px;height:6px;border-radius:50%;background:#2d7d55;box-shadow:0 0 0 4px rgba(45,125,85,.12)}
.portrait{position:absolute;right:46px;top:46px;width:310px;height:538px;border-radius:180px 180px 18px 18px;overflow:hidden;border:1px solid rgba(17,17,19,.16)}
.portrait img{width:100%;height:100%;object-fit:cover;object-position:50% 20%;filter:saturate(.92)}
.portrait:after{content:"";position:absolute;inset:0;background:linear-gradient(to top,rgba(10,10,10,.5),transparent 55%)}
.p-cap{position:absolute;z-index:3;left:20px;right:20px;bottom:20px;color:#fff;font-family:GeistMono;font-size:9px;letter-spacing:.16em;text-transform:uppercase;display:flex;justify-content:space-between}
</style></head><body><div class="grid"></div><div class="grain"></div>
<div class="portrait"><img src="${portrait}"/><div class="p-cap"><span>Lagos, Nigeria</span><span>OM / 2026</span></div></div>
<div class="wrap"><div class="top"><div class="logo"><span class="mark">OM<i>.</i></span><span>Oloyede Micheal</span></div><span>Portfolio / 2026</span></div>
<div><p class="roleline">Product Designer · AI Product Engineer</p><h1>I design what <em>matters.</em><br/>I build what <em>works</em><span class="dot">.</span></h1></div>
<div class="bottom"><div class="role">Product Designer and AI Product Engineer working across fintech, enterprise software and AI-powered products.</div><div class="badge">Open to ambitious work</div></div></div>
</body></html>`;

const browser = await chromium.launch();
async function shot(html, width, height, output, quality = 88) {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 2 });
  await page.setContent(html, { waitUntil: 'load' });
  await page.waitForTimeout(900);
  const png = await page.screenshot({ type: 'png' });
  await sharp(png).resize(width).webp({ quality }).toFile(output);
  await page.close();
}
await shot(hideout, 1600, 1000, 'public/shots/hideout-cover.webp', 88);
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await page.setContent(og, { waitUntil: 'load' });
await page.waitForTimeout(900);
await page.screenshot({ path: 'public/og.png', type: 'png' });
await page.close();
await browser.close();
console.log('assets done');
