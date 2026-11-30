// Carrossel "exercício do gestor" · 5 slides 1080x1350 · node carrossel-exercicio/gerar.js
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const fd = path.join(__dirname, '..', 'carrossel-gestor', 'fonts');
const slides = [
  'Antes de fechar o dia, faça <span class="hl">isso</span> com o seu time.',
  'Escreva <span class="hl">3 coisas</span> que cada vendedor fez bem hoje.',
  '“Hoje o ______ acertou porque:<br>1. ______<br>2. ______<br>3. ______”',
  'Amanhã cedo, fale uma delas para ele. <span class="hl">Pessoalmente.</span>',
  'Gestor que só aponta erro forma vendedor com medo. Gestor que reconhece forma vendedor que <span class="hl">repete o acerto.</span>',
];
const html = (t, i) => `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:M;font-weight:700;src:url('file://${fd}/montserrat-latin-700-normal.woff2')}
@font-face{font-family:M;font-weight:900;src:url('file://${fd}/montserrat-latin-900-normal.woff2')}
*{margin:0;padding:0;box-sizing:border-box}html,body{width:1080px;height:1350px;overflow:hidden}
body{font-family:M;background:#0B1530;color:#fff;position:relative}
.box{position:absolute;left:110px;right:110px;top:200px;bottom:240px;display:flex;align-items:center}
.t{font-weight:900;line-height:1.2;letter-spacing:-.01em;text-wrap:pretty}.hl{color:#FEA400}
.n{position:absolute;right:80px;top:80px;background:rgba(255,255,255,.12);border-radius:30px;padding:10px 22px;font-weight:700;font-size:28px;color:#d6dbe7}
.f{position:absolute;left:110px;right:110px;bottom:80px;display:flex;justify-content:space-between;font-weight:700;font-size:26px;color:#7f8aa6;letter-spacing:.04em}
.f b{color:#FEA400}
</style></head><body><div class="n">${i + 1}/${slides.length}</div>
<div class="box"><div class="t" id="t">${t}</div></div>
<div class="f"><span>@marciogestaocomercial</span><span>${i < slides.length - 1 ? '<b>arraste →</b>' : 'RECRUTA VENDAS BRASIL'}</span></div></body></html>`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  for (const [i, t] of slides.entries()) {
    const f = path.join(__dirname, '.tmp.html'); fs.writeFileSync(f, html(t, i)); await p.goto('file://' + f); await p.evaluate(() => document.fonts.ready);
    const s = await p.evaluate(() => { const bx = document.querySelector('.box'), t = document.getElementById('t'); let lo = 40, hi = 96;
      while (hi - lo > 1) { const m = (lo + hi) >> 1; t.style.fontSize = m + 'px'; if (t.scrollHeight <= bx.clientHeight && t.scrollWidth <= t.clientWidth) lo = m; else hi = m; }
      t.style.fontSize = lo + 'px'; return lo; });
    await p.screenshot({ path: path.join(__dirname, 'png', `exercicio-${i + 1}.jpg`), type: 'jpeg', quality: 92 }); console.log(i + 1, s); fs.unlinkSync(f);
  }
  await b.close();
})();
