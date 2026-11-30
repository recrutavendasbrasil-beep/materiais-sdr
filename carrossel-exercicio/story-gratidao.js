// Story de gratidão · 1080x1920 · node carrossel-exercicio/story-gratidao.js
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const fd = path.join(__dirname, '..', 'carrossel-gestor', 'fonts');
const body = `<div class="k">EXERCÍCIO DO GESTOR</div>
<div class="t">Antes de dormir, escolha <span class="hl">3 motivos</span> de gratidão do seu dia e escreva:</div>
<div class="q">“Chego ao final desse dia sendo grato porque:</div>
<ol><li>______________</li><li>______________</li><li>______________</li></ol>
<div class="e">E isso pra mim é suficiente para <span class="hl">dormir em paz.”</span></div>`;
const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:M;font-weight:600;src:url('file://${fd}/montserrat-latin-600-normal.woff2')}
@font-face{font-family:M;font-weight:900;src:url('file://${fd}/montserrat-latin-900-normal.woff2')}
@font-face{font-family:M;font-weight:700;src:url('file://${fd}/montserrat-latin-700-normal.woff2')}
*{margin:0;padding:0;box-sizing:border-box}html,body{width:1080px;height:1920px;overflow:hidden}
body{font-family:M;background:#0B1530;color:#fff;position:relative}
.box{position:absolute;left:100px;right:100px;top:260px;bottom:300px;display:flex;flex-direction:column;justify-content:center;gap:44px}
.t{font-weight:700;font-size:50px;line-height:1.15;text-wrap:balance}.hl{color:#FEA400}
ol{list-style:none;counter-reset:n;display:grid;gap:34px}
li{counter-increment:n;display:grid;grid-template-columns:70px 1fr;font-weight:600;font-size:44px;line-height:1.3;color:#e3e7f0}
li::before{content:counter(n)".";font-weight:900;color:#FEA400}
.k{font-weight:700;font-size:30px;letter-spacing:.14em;color:#FEA400}
.q{font-weight:900;font-size:56px;line-height:1.2}
.e{font-weight:900;font-size:56px;line-height:1.2;text-wrap:balance}
.h{position:absolute;left:100px;bottom:120px;font-weight:700;font-size:28px;color:#7f8aa6;letter-spacing:.04em}
</style></head><body><div class="box">${body}</div><div class="h">@marciogestaocomercial</div></body></html>`;
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  const f = path.join(__dirname, '.tmp.html'); fs.writeFileSync(f, html); await p.goto('file://' + f); await p.evaluate(() => document.fonts.ready);
  const ov = await p.evaluate(() => { const b = document.querySelector('.box'); return b.scrollHeight > b.clientHeight; }); console.log('overflow', ov);
  await p.screenshot({ path: path.join(__dirname, 'stories', 'story-3-gratidao-exercicio.jpg'), type: 'jpeg', quality: 92 }); fs.unlinkSync(f); await b.close(); })();
