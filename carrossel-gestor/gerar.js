// Gera os 5 slides do carrossel "post que parece tweet" em PNG 1080x1350.
// Uso: node gerar.js   (requer playwright com chromium)
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

const slides = [
  'Cliente pediu orçamento *ontem* e ninguém ligou hoje. Ele já fechou com outro.',
  'Vendedor que ouve “está caro” e baixa o preço na hora *não negocia.* Desiste.',
  'Elogie na frente de todos. *Corrija a sós.* Cobrar no grupo do WhatsApp é o jeito mais rápido de perder vendedor.',
  'Seu vendedor passa o dia *vendendo* ou preenchendo papel?',
  'Quantas horas por semana você senta com cada vendedor? Se a resposta é nenhuma, o problema *não é ele.*',
];
const CTA = 'Manda para o gerente que precisa ver isso.';

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const markup = (t) => esc(t).replace(/\*([^*]+)\*/g, '<span class="hl">$1</span>');

const fontDir = path.join(__dirname, 'fonts');
const font = (w) => `url('file://${fontDir}/montserrat-latin-${w}-normal.woff2') format('woff2')`;

function html(i) {
  const n = i + 1;
  const last = n === slides.length;
  return `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:M;font-weight:500;src:${font(500)}}
@font-face{font-family:M;font-weight:600;src:${font(600)}}
@font-face{font-family:M;font-weight:700;src:${font(700)}}
@font-face{font-family:M;font-weight:900;src:${font(900)}}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1080px;height:1350px;overflow:hidden}
body{font-family:M,sans-serif;background:#F5F2EC;position:relative;color:#0D2257}
.glow{position:absolute;inset:0;background:
  radial-gradient(820px 700px at 100% 0%, rgba(150,180,235,.38), rgba(150,180,235,.12) 45%, rgba(245,242,236,0) 72%),
  linear-gradient(rgba(13,34,87,.045) 1.5px, transparent 1.5px) 0 0/54px 54px,
  linear-gradient(90deg, rgba(13,34,87,.045) 1.5px, transparent 1.5px) 0 0/54px 54px;}
.kicker{position:absolute;left:80px;right:80px;top:78px;height:60px;display:flex;align-items:center;gap:22px;
  color:#0D2257;font-weight:900;font-size:30px;letter-spacing:.32em}
.kicker .bar{width:56px;height:6px;border-radius:3px;background:#F47A20;flex:none}
.card{position:absolute;left:72px;right:72px;top:${n === 1 ? 172 : 120}px;bottom:150px;background:#fff;border-radius:56px;
  border:1.5px solid rgba(13,34,87,.07);box-shadow:0 34px 70px rgba(13,34,87,.10),0 6px 18px rgba(13,34,87,.06);display:flex;flex-direction:column;padding:64px 68px 0}
.head{display:flex;align-items:center;gap:26px;flex:none}
.av{width:104px;height:104px;border-radius:50%;background:#F47A20;color:#fff;display:flex;align-items:center;justify-content:center;
  font-weight:900;font-size:56px;flex:none}
.name{font-weight:700;font-size:38px;line-height:1.15;color:#0D2257}
.handle{font-weight:500;font-size:31px;line-height:1.2;color:#7A8499;margin-top:4px}
.body{flex:1;display:flex;flex-direction:column;justify-content:center;min-height:0;padding:20px 0}
.txt{font-weight:900;line-height:1.14;letter-spacing:-.012em;text-wrap:pretty;color:#0D2257}
.hl{color:#F47A20;white-space:nowrap}
.cta{margin-top:56px;background:#0D2257;color:#fff;border-radius:28px;padding:38px 44px;display:flex;align-items:center;gap:26px;
  font-weight:700;font-size:38px;line-height:1.25}
.cta .arrow{flex:none;width:64px;height:64px;border-radius:50%;background:#F47A20;display:flex;align-items:center;justify-content:center}
.foot{flex:none;height:112px;border-top:2px solid #E6E9F0;display:flex;align-items:center;justify-content:space-between;
  font-weight:600;font-size:28px;color:#7A8499}
.swipe{display:flex;align-items:center;gap:12px;color:#F47A20;font-weight:700}
.out{position:absolute;left:80px;right:80px;bottom:52px;height:50px;display:flex;align-items:center;justify-content:space-between}
.brand{color:#F47A20;font-weight:900;font-size:28px;letter-spacing:.2em}
.num{color:#0D2257;font-weight:700;font-size:30px;letter-spacing:.06em;display:flex;align-items:center;gap:22px}
.dots{display:flex;gap:8px}
.dots i{display:block;width:22px;height:6px;border-radius:3px;background:rgba(13,34,87,.16)}
.dots i.on{background:#F47A20;width:40px}
</style></head><body>
<div class="glow"></div>
${n === 1 ? '<div class="kicker"><span class="bar"></span>GESTOR PARA GESTOR</div>' : ''}
<div class="card">
  <div class="head"><div class="av">R</div><div><div class="name">Márcio de Paula</div><div class="handle">@marciogestaocomercial</div></div></div>
  <div class="body" id="body">
    <p class="txt" id="txt">${markup(slides[i])}</p>
    ${last ? `<div class="cta"><span class="arrow"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span><span>${esc(CTA)}</span></div>` : ''}
  </div>
  <div class="foot"><span>Recruta Vendas Brasil</span>${last ? '' : '<span class="swipe">arraste<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#F47A20" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>'}</div>
</div>
<div class="out"><span class="brand">RECRUTA VENDAS BRASIL</span>
  <span class="num"><span class="dots">${slides.map((_, k) => `<i class="${k === i ? 'on' : ''}"></i>`).join('')}</span>${n}/${slides.length}</span></div>
</body></html>`;
}

(async () => {
  const outDir = path.join(__dirname, 'png');
  fs.mkdirSync(outDir, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
  for (let i = 0; i < slides.length; i++) {
    const file = path.join(__dirname, `.slide${i + 1}.html`);
    fs.writeFileSync(file, html(i));
    await page.goto('file://' + file);
    await page.evaluate(() => document.fonts.ready);
    // Maior tamanho de letra que cabe: texto ocupa até 88% da área útil, sem estourar a largura.
    const info = await page.evaluate(() => {
      const body = document.getElementById('body');
      const txt = document.getElementById('txt');
      const content = () => { const k = body.children; return k[k.length - 1].getBoundingClientRect().bottom - k[0].getBoundingClientRect().top; };
      const fits = () => txt.scrollWidth <= txt.clientWidth && content() <= (body.clientHeight - 40) * 0.93;
      let lo = 40, hi = 140;
      while (hi - lo > 1) { const m = (lo + hi) >> 1; txt.style.fontSize = m + 'px'; if (fits()) lo = m; else hi = m; }
      txt.style.fontSize = lo + 'px';
      const r = txt.getBoundingClientRect(), b = body.getBoundingClientRect();
      const lines = Math.round(r.height / (lo * 1.14));
      return { size: lo, lines, top: r.top - b.top, bottomGap: b.bottom - body.lastElementChild.getBoundingClientRect().bottom };
    });
    console.log(`slide ${i + 1}:`, JSON.stringify(info));
    await page.screenshot({ path: path.join(outDir, `slide-${i + 1}.png`) });
    fs.unlinkSync(file);
  }
  await browser.close();
})();
