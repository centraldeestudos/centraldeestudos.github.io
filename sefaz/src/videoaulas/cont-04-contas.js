// Videoaula “Débito e crédito” (aula cont-04-contas). Tempos da narração em `linha`; motor em logic/videoaula.js.
import { linha } from './linha/cont-04-contas.js';

const CSS = `
#folha>div,.c{position:absolute}.cheia{inset:0}
.t{font-family:"Barlow Condensed","Arial Narrow",sans-serif;font-weight:800;line-height:1}
.linha{position:absolute;background:var(--azul)}.deb{color:var(--deb)}.cre{color:var(--cre)}
.ficha{position:absolute;font-family:"Barlow Condensed","Arial Narrow",sans-serif;font-weight:700;font-size:60px;line-height:1;color:#fff;border-radius:14px;width:400px;height:104px;display:grid;place-items:center;text-align:center}
.fd{background:var(--deb)}.fc{background:var(--cre)}.centro{text-align:center;left:0;right:0}
.opc{position:absolute;top:460px;width:400px;height:170px;border-radius:18px;border:5px solid var(--azul);display:grid;place-items:center;font-family:"Barlow Condensed","Arial Narrow",sans-serif;font-weight:800;font-size:76px;color:var(--azul);background:#fff;padding:0;cursor:pointer}
.opc:disabled{cursor:default}.opc.certa{background:var(--ok);border-color:var(--ok);color:#fff}.opc.errada{border-color:var(--cre);color:var(--cre);text-decoration:line-through}.opc:focus-visible{outline:10px solid #f0a020;outline-offset:4px}`;
const HTML = `<div id="e1" class="t centro" style="top:150px;font-size:92px"><span class="deb">Débito</span> = saindo?</div>
 <div id="e2" class="t centro" style="top:300px;font-size:92px"><span class="cre">Crédito</span> = entrando?</div>
 <div id="nao" class="centro" style="top:470px"><span class="t" style="display:inline-block;font-size:210px;color:var(--cre)">Não!</span></div>
 <svg id="risco" class="c" style="left:0;top:0" width="960" height="800"><path id="r1" d="M150 205 L810 190" stroke="#ba3f4b" stroke-width="12" stroke-linecap="round" pathLength="1" stroke-dasharray="1"/><path id="r2" d="M130 355 L830 340" stroke="#ba3f4b" stroke-width="12" stroke-linecap="round" pathLength="1" stroke-dasharray="1"/></svg>
 <div id="T" class="cheia">
  <div id="conta" class="t centro c" style="top:48px;font-size:64px;color:var(--azul)">Conta</div>
  <div id="barra" class="linha" style="left:60px;top:134px;width:840px;height:9px"></div><div id="haste" class="linha" style="left:476px;top:134px;width:9px;height:610px"></div>
  <div id="d" class="c" style="left:30px;width:440px;top:176px;text-align:center"><div class="t deb" style="font-size:112px">Débito</div></div>
  <div id="c" class="c" style="left:490px;width:440px;top:176px;text-align:center"><div class="t cre" style="font-size:112px">Crédito</div></div>
  <div id="le" class="c t deb" style="left:30px;width:440px;top:380px;text-align:center;font-size:72px">lado<br>esquerdo</div>
  <div id="ld" class="c t cre" style="left:490px;width:440px;top:380px;text-align:center;font-size:72px">lado<br>direito</div>
  <div id="qa" class="c t" style="left:0;width:960px;top:400px;text-align:center;font-size:150px;display:flex;justify-content:space-around"><span class="deb">+ ?</span><span class="cre">+ ?</span></div>
  <div id="ma" class="c t deb" style="left:30px;width:440px;top:310px;text-align:center;font-size:54px">aumenta</div>
  <div id="mb" class="c t cre" style="left:490px;width:440px;top:310px;text-align:center;font-size:54px">aumenta</div>
  <div id="f1" class="ficha fd" style="left:50px;top:396px">Ativo</div><div id="f2" class="ficha fd" style="left:50px;top:516px">Despesa</div>
  <div id="f3" class="ficha fc" style="left:510px;top:396px">Passivo</div><div id="f4" class="ficha fc" style="left:510px;top:516px;font-size:50px">Patrimônio líquido</div><div id="f5" class="ficha fc" style="left:510px;top:636px">Receita</div>
 </div>
 <div id="compra" class="centro" style="top:200px"><svg width="460" height="300" viewBox="0 0 460 300"><rect x="20" y="70" width="420" height="34" rx="8" fill="#8a5a2b"/><rect x="50" y="104" width="26" height="180" fill="#6f4620"/><rect x="384" y="104" width="26" height="180" fill="#6f4620"/><rect x="250" y="104" width="134" height="92" fill="#a26c36"/><rect x="298" y="140" width="38" height="12" rx="6" fill="#f2d9b8"/></svg><div class="t" style="font-size:110px;color:var(--azul);margin-top:14px">R$ 1.000 à vista</div></div>
 <div id="m1" class="c" style="left:60px;top:44px;width:840px;height:290px"><div class="t centro c" style="top:0;font-size:62px;color:var(--azul)">Móveis</div><div class="linha" style="left:0;top:74px;width:840px;height:8px"></div><div class="linha" style="left:416px;top:74px;width:8px;height:206px"></div><div class="c t deb" style="left:0;width:416px;top:92px;text-align:center;font-size:46px">débito</div><div class="c t" style="left:424px;width:416px;top:92px;text-align:center;font-size:46px;color:#8b98a5">crédito</div></div>
 <div id="v1" class="ficha fd" style="left:78px;top:206px;font-size:84px;width:380px">1.000</div>
 <div id="m2" class="c" style="left:60px;top:362px;width:840px;height:290px"><div class="t centro c" style="top:0;font-size:62px;color:var(--azul)">Caixa</div><div class="linha" style="left:0;top:74px;width:840px;height:8px"></div><div class="linha" style="left:416px;top:74px;width:8px;height:206px"></div><div class="c t" style="left:0;width:416px;top:92px;text-align:center;font-size:46px;color:#8b98a5">débito</div><div class="c t cre" style="left:424px;width:416px;top:92px;text-align:center;font-size:46px">crédito</div></div>
 <div id="pg" class="cheia" style="background:#fff"><div class="c centro t" style="top:90px;font-size:88px;color:var(--azul)">A empresa pagou à vista.</div><div class="c centro" style="top:240px;font-size:54px;font-weight:600;padding:0 60px;line-height:1.2">O dinheiro saiu do Caixa.<br>Qual é o lançamento em Caixa?</div><button type="button" id="q1" class="opc" style="left:60px">Débito</button><button type="button" id="q2" class="opc" style="left:500px">Crédito</button><div class="c centro" style="top:668px;font-size:52px;font-weight:700;color:var(--azul)">Toque na sua resposta</div></div>
 <div id="v2" class="ficha fc" style="left:502px;top:524px;font-size:84px;width:380px">1.000</div>
 <div id="igual" class="centro t" style="top:684px;font-size:76px"><span class="deb">1.000</span> = <span class="cre">1.000</span></div>
 <div id="peg" class="centro" style="top:70px"><div class="t" style="font-size:112px;color:var(--azul);line-height:.95">Depreciação<br>acumulada</div><div style="font-size:50px;font-weight:600;margin-top:24px">fica no ativo</div></div>
 <button type="button" id="o1" class="opc" style="left:60px">Devedor</button><button type="button" id="o2" class="opc" style="left:500px">Credor</button><div id="toque" class="centro" style="top:668px;font-size:52px;font-weight:700;color:var(--azul)">Toque na sua resposta</div>
 <div id="ret" class="centro" style="top:656px;font-size:50px;font-weight:700;color:var(--ok);line-height:1.15">Conta retificadora:<br>saldo contrário ao do grupo</div>
 <div id="fim" class="centro" style="top:520px"><div class="t" style="font-size:88px;color:var(--azul)">Central de Estudos</div><div style="font-size:42px;font-weight:600;margin-top:18px">centraldeestudos.github.io</div><div style="font-size:26px;font-weight:500;margin-top:34px;color:#5f6670">Copyright © 2026. by Klogan Labs.</div></div>
 <div id="res" class="c" style="left:60px;top:56px;width:840px;height:420px"><div class="linha" style="left:0;top:104px;width:840px;height:8px"></div><div class="linha" style="left:416px;top:104px;width:8px;height:300px"></div>
  <div class="c deb" style="left:0;width:416px;text-align:center"><div class="t" style="font-size:88px;margin-bottom:44px">Débito</div><div class="t" style="font-size:60px;line-height:1.25">Ativo<br>Despesa</div></div>
  <div class="c cre" style="left:424px;width:416px;text-align:center"><div class="t" style="font-size:88px;margin-bottom:44px">Crédito</div><div class="t" style="font-size:60px;line-height:1.25">Passivo<br>Patrimônio líquido<br>Receita</div></div></div>`;

export const CENA = {
  aula: 'cont-04-contas', voz: 'videoaulas/cont-04-contas/voz.mp3', linha, css: CSS, html: HTML, capa: 28.6,
  personagens: [{ id: 'lara', x: 280, altura: 540 }, { id: 'beto', x: 750, altura: 620 }],
  montar({ $, F, mostrar, resp, L }) {
    const e = { nao: F.nao.quando('não'), deb: F.esq.quando('débito'), esq: F.esq.quando('esquerdo'), cre: F.dir.quando('crédito'), dir: F.dir.quando('direito'), entra: F.entra.quando('débito'), vem: F.vem.quando('crédito'), resp: F.resp.ini + 0.05 };
    const fT = F.mesa.ini - 0.1, fC = F.entra.ini - 0.1, fL = F.quiz.ini - 0.1, fQ = F.ufa.ini - 0.1;
    const caixa = { id: 'caixa', texto: 'A empresa pagou à vista: o dinheiro saiu do Caixa. O lançamento em Caixa é a débito ou a crédito?', para: F.entra.fim + 0.2, volta: F.vem.ini - 0.05, opcoes: [{ el: 'q1' }, { el: 'q2', certo: true }] };
    const depr = { id: 'depr', texto: 'O saldo da depreciação acumulada é devedor ou credor?', para: F.quiz.fim + 0.25, volta: F.resp.ini - 0.05, opcoes: [{ el: 'o1' }, { el: 'o2', certo: true }] };
    const marcar = (p, ver) => p.opcoes.forEach((o) => { $(o.el).classList.toggle('certa', ver && !!o.certo); $(o.el).classList.toggle('errada', ver && !o.certo && resp[p.id] === o.el); });
    return {
      perguntas: [caixa, depr],
      gestos: { lara: [{ m: 'pensar', ini: F.quiz.quando('depreciação'), fim: depr.para }], beto: [{ m: 'acenar', ini: F.fim.fim + 0.2, fim: L.total + 1 }] },
      setT(t, espera) {
        const a1 = F.esq.ini - 0.1;
        mostrar('e1', t, F.gancho.quando('débito') - 0.1, a1); mostrar('e2', t, F.gancho.quando('crédito') - 0.1, a1); mostrar('nao', t, e.nao, a1, { dy: 0, pop: true });
        $('risco').style.opacity = 1 - (t > a1 ? 1 : 0);
        ['r1', 'r2'].forEach((r, i) => { const k = Math.min(1, Math.max(0, (t - e.nao - i * 0.12) / 0.3)); $(r).style.strokeDashoffset = 1 - k; $(r).style.visibility = k > 0 ? 'visible' : 'hidden'; });
        const cresce = (id, ini, eixo) => { const k = 1 - (1 - Math.min(1, Math.max(0, (t - ini) / 0.6))) ** 3; $(id).style.transform = `scale${eixo}(${k})`; };
        mostrar('T', t, a1, fT, { dy: 0 }); cresce('barra', a1, 'X'); cresce('haste', a1 + 0.35, 'Y'); $('haste').style.transformOrigin = 'top';
        mostrar('d', t, e.deb, 1e9, { dx: -80, dy: 0 }); mostrar('c', t, e.cre, 1e9, { dx: 80, dy: 0 });
        mostrar('le', t, e.esq - 0.35, F.qual.ini); mostrar('ld', t, e.dir - 0.35, F.qual.ini);
        mostrar('qa', t, F.qual.quando('aumenta') - 0.2, F.ade.ini, { dy: 0, pop: true });
        mostrar('ma', t, F.ade.quando('ativo') - 0.2); mostrar('mb', t, F.resto.quando('passivo') - 0.2);
        [['f1', F.ade.quando('ativo')], ['f2', F.ade.quando('despesa')], ['f3', F.resto.quando('passivo')], ['f4', F.resto.quando('patrimônio')], ['f5', F.resto.quando('receita')]].forEach(([id, q]) => mostrar(id, t, q - 0.05, 1e9, { dy: -70 }));
        mostrar('compra', t, F.mesa.quando('mesa') - 0.15, fC);
        mostrar('m1', t, fC + 0.1, fL); mostrar('m2', t, F.vem.ini - 0.1, fL); mostrar('v1', t, e.entra, fL, { dx: -160, dy: 0 }); mostrar('v2', t, e.vem, fL, { dx: 160, dy: 0 });
        mostrar('igual', t, F.fecha.ini, fL);
        // pergunta 1: coberta enquanto espera; depois da resposta, a própria narração mostra o lançamento
        const naCaixa = espera === 'caixa'; $('pg').style.visibility = naCaixa ? 'visible' : 'hidden'; $('pg').style.opacity = naCaixa ? 1 : 0;
        mostrar('peg', t, F.quiz.quando('depreciação') - 0.1, fQ); mostrar('o1', t, F.quiz.quando('devedor') - 0.1, fQ); mostrar('o2', t, F.quiz.quando('credor') - 0.1, fQ);
        $('toque').style.visibility = espera === 'depr' ? 'visible' : 'hidden'; marcar(depr, t >= e.resp && t < fQ + 0.3);
        mostrar('ret', t, F.resp.quando('retificadora') - 0.3, fQ);
        mostrar('res', t, fQ + 0.2); mostrar('fim', t, F.fim.ini);
      },
    };
  },
};
