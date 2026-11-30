// Stories do carrossel "exercício do gestor" · 1080x1920 · node carrossel-exercicio/stories.js
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const fd = path.join(__dirname, '..', 'carrossel-gestor', 'fonts');
const stories = [
  { file: 'story-1-chamada-carrossel', top: 'Faz esse exercício <span class="hl">hoje à noite</span>, antes de fechar o dia.', mid: 'cole aqui o post do carrossel', bot: 'Leva 5 minutos. Toca no post e arrasta até o fim.' },
  { file: 'story-2-caixinha', top: 'Qual vendedor do seu time merece um <span class="hl">elogio</span> hoje?', mid: 'figurinha de caixinha aqui', bot: 'Me conta o nome e o motivo. Eu leio todas.' },
];
const html = s => `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:M;font-weight:700;src:url('file://${fd}/montserrat-latin-700-normal.woff2')}
@font-face{font-family:M;font-weight:900;src:url('file://${fd}/montserrat-latin-900-normal.woff2')}
*{margin:0;padding:0;box-sizing:border-box}html,body{width:1080px;height:1920px;overflow:hidden}
body{font-family:M;background:#0B1530;color:#fff;position:relative}
.top{position:absolute;left:100px;right:100px;top:300px;font-weight:900;font-size:84px;line-height:1.18;text-wrap:balance}
.hl{color:#FEA400}
.mid{position:absolute;left:150px;right:150px;top:820px;height:560px;border:4px dashed rgba(255,255,255,.18);border-radius:40px;
 display:flex;align-items:center;justify-content:center;color:rgba(255,255,255,.28);font-weight:700;font-size:32px;text-align:center;padding:40px}
.bot{position:absolute;left:100px;right:100px;top:1450px;font-weight:700;font-size:46px;line-height:1.3;color:#d6dbe7}
.h{position:absolute;left:100px;bottom:120px;font-weight:700;font-size:28px;color:#7f8aa6;letter-spacing:.04em}
</style></head><body><div class="top">${s.top}</div><div class="bot">${s.bot}</div><div class="h">@marciogestaocomercial</div></body></html>`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  for (const s of stories) { const f = path.join(__dirname, '.tmp.html'); fs.writeFileSync(f, html(s)); await p.goto('file://' + f); await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: path.join(__dirname, 'stories', s.file + '.jpg'), type: 'jpeg', quality: 92 }); fs.unlinkSync(f); }
  await b.close();
})();
