// Posts comerciais (fundo de funil) · PNG 1080x1350 · node posts-comerciais/gerar.js
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const fd = path.join(__dirname, '..', 'carrossel-gestor', 'fonts'), logo = path.join(__dirname, 'assets', 'logo-recruta.png');
const posts = [
  { file: 'comercial-1', head: 'QUER VENDER *MAIS* SEM CONTRATAR MAIS VENDEDOR?', sub: 'Na maioria das empresas, o problema não é o tamanho do time. É como ele é gerido.' },
  { file: 'comercial-2', head: 'SUA EMPRESA ESTÁ *PERDENDO VENDA* TODO DIA.', sub: 'Orçamento sem retorno, cliente sem follow-up, vendedor sem acompanhamento. Quer descobrir onde está o seu vazamento?' },
  { file: 'comercial-3', head: 'VENDEDOR VOCÊ JÁ TEM. *FALTA GESTÃO.*', sub: 'Eu olho o seu comercial por dentro e mostro onde a venda escapa e o que corrigir primeiro.' },
  { file: 'comercial-4', head: 'QUER VENDER MAIS EM *2027?*', sub: 'Dezembro é o mês de arrumar a casa. A conversa começa agora, não em fevereiro.' },
];
const md = s => s.replace(/\*([^*]+)\*/g, '<span class="hl">$1</span>');
const html = p => `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:M;font-weight:500;src:url('file://${fd}/montserrat-latin-500-normal.woff2')}
@font-face{font-family:M;font-weight:700;src:url('file://${fd}/montserrat-latin-700-normal.woff2')}
@font-face{font-family:M;font-weight:900;src:url('file://${fd}/montserrat-latin-900-normal.woff2')}
@font-face{font-family:A;src:url('file://${fd}/anton-latin-400-normal.woff2')}
*{margin:0;padding:0;box-sizing:border-box}html,body{width:1080px;height:1350px;overflow:hidden}
body{font-family:M;color:#fff;background:linear-gradient(170deg,#13285F 0%,#0D2257 45%,#1A1F30 100%);position:relative}
.glow{position:absolute;inset:0;background:radial-gradient(760px 620px at 100% 0%,rgba(110,150,235,.30),rgba(13,34,87,0) 70%)}
.badge{position:absolute;left:64px;top:64px;height:96px;padding:0 40px 0 10px;border-radius:48px;background:rgba(8,14,32,.55);
 display:flex;align-items:center;gap:18px;font-family:'Liberation Sans',Arial,sans-serif;border:1.5px solid rgba(255,255,255,.08)}
.badge img{width:78px;height:78px;border-radius:50%}
.b1{font-weight:700;font-size:33px}.b1 span{color:#5DB7F5}.b2{color:#c3cad8;font-size:23px;margin-top:5px}
.stage{position:absolute;left:84px;right:84px;top:210px;bottom:350px;display:flex;flex-direction:column;justify-content:center}
.bar{flex:none;width:96px;height:10px;background:#FEA400;border-radius:2px;margin-bottom:30px}
.kick{flex:none;font-weight:700;font-size:30px;letter-spacing:.14em;color:#c3cad8;margin-bottom:22px}
.head{font-family:A;line-height:1.12;letter-spacing:.005em;text-wrap:balance}
.hl{color:#FEA400}
.sub{flex:none;font-weight:500;font-size:38px;line-height:1.35;color:#dfe4ef;margin-top:34px;text-wrap:pretty}
.cta{position:absolute;left:84px;right:84px;bottom:120px}
.btn{display:inline-block;background:#FEA400;color:#01132D;font-weight:900;font-size:46px;padding:22px 34px;border-radius:8px}
.small{margin-top:18px;font-weight:500;font-size:28px;color:#c3cad8}
.handle{position:absolute;left:84px;right:84px;bottom:52px;display:flex;justify-content:space-between;font-weight:700;font-size:26px;color:#8f9bb5;letter-spacing:.04em}
</style></head><body><div class="glow"></div>
<div class="badge"><img src="file://${logo}"><div><div class="b1">RECRUTA VENDAS <span>BRASIL</span></div><div class="b2">Gestão comercial</div></div></div>
<div class="stage" id="stage"><div class="bar"></div><div class="kick">PARA DONOS E GESTORES</div>
<div class="head" id="head">${md(p.head)}</div><div class="sub">${p.sub}</div></div>
<div class="cta"><div class="btn">COMENTA “DIAGNÓSTICO”</div><div class="small">Diagnóstico gratuito. Eu te chamo no direct.</div></div>
<div class="handle"><span>@marciogestaocomercial</span><span>RECRUTA VENDAS BRASIL</span></div>
</body></html>`;
(async () => {
  const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  for (const p of posts) {
    const f = path.join(__dirname, '.tmp.html'); fs.writeFileSync(f, html(p)); await pg.goto('file://' + f); await pg.evaluate(() => document.fonts.ready);
    const size = await pg.evaluate(() => { const st = document.getElementById('stage'), h = document.getElementById('head');
      let lo = 80, hi = 175; while (hi - lo > 1) { const m = (lo + hi) >> 1; h.style.fontSize = m + 'px';
        const sr = st.getBoundingClientRect(), k = st.children; const ok = k[0].getBoundingClientRect().top >= sr.top && k[k.length-1].getBoundingClientRect().bottom <= sr.bottom && h.scrollWidth <= h.clientWidth; if (ok) lo = m; else hi = m; }
      h.style.fontSize = lo + 'px'; return lo; });
    await pg.screenshot({ path: path.join(__dirname, 'png', p.file + '.png') }); console.log(p.file, size); fs.unlinkSync(f);
  }
  await b.close();
})();
