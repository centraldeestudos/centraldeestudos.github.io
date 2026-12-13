// Rede primeiro, cache como reserva: funciona offline sem prender versões antigas.
// Áudios da narração entram no cache quando tocados por inteiro (respostas parciais 206 não são guardadas).
// Só apaga os caches antigos da própria SEFAZ (cde-vN): as outras centrais do site (cde-inss-vN, cde-pmba-vN...) ficam intactas.
const CACHE = 'cde-v86';
const SHELL = ['./', './index.html', './styles.css', './manifest.webmanifest',
  './src/app.js', './src/data/edital-2022.js', './src/data/licoes-bd.js', './src/data/planos.js',
  './src/logic/dates.js', './src/logic/plano.js', './src/logic/parte2.js', './src/data/aulas.js', './src/data/aula-const-02.js', './src/data/aula-port-05.js', './src/data/aula-ti-09.js', './src/data/aula-ti-12.js', './src/data/aula-ti-03.js', './src/data/aula-ti-07.js', './src/data/aula-ti-11.js', './src/data/aula-ti-02.js', './src/data/aula-ti-05.js', './src/data/aula-trib-04.js', './src/data/aula-trib-05.js', './src/data/aula-trib-07.js', './src/data/aula-ti-10.js', './src/data/aulas-ti-lote.js', './src/data/aulas-gest-lote.js', './src/data/aulas-gest-lote2.js', './src/data/aulas-rlm-lote.js', './src/data/aulas-port-lote.js', './src/data/aulas-const-lote.js', './src/data/aulas-adm-lote.js', './src/data/aulas-trib-lote.js', './src/data/aulas-cont-lote.js', './src/data/aulas-est-lote.js', './src/data/aulas-igual-lote.js', './src/data/lote-helper.js', './src/data/aulas-ltba-lote.js', './src/data/aprofundar/ltba.js', './src/data/labs/ltba.js', './src/data/treino/index.js', './src/data/treino/base.js', './src/data/treino/ti-1.js', './src/data/treino/ti-2.js', './src/data/treino/ti-3.js', './src/data/treino/ti-4.js', './src/data/treino/trib-1.js', './src/data/treino/trib-2.js', './src/data/treino/trib-3.js', './src/logic/lab.js', './src/logic/migrar.js', './src/logic/efeitos.js', './src/logic/voz.js', './src/logic/narracao.js', './src/data/narracao.js', './src/logic/turma.js', './fundo-estudo.svg', './turma/draco.webp', './turma/helena.webp', './turma/bolota.webp', './turma/pietra.webp', './turma/beto.webp', './turma/kai.webp', './turma/maya.webp', './turma/pingo.webp', './turma/lara.webp', './turma/rafa.webp', './turma/nino.webp', './turma/clara.webp', './turma/davi.webp', './src/logic/boneco.js', './src/data/poses-turma.js', './src/data/animacoes-turma.js', './src/logic/jogo.js', './src/data/pegadinhas.js', './src/data/videos.js', './src/data/aprofundar/index.js', './src/data/aprofundar/est.js', './src/data/aprofundar/rlm.js', './src/data/aprofundar/cont.js', './src/data/aprofundar/extra-est-rlm-cont.js', './src/data/aprofundar/extra2-est-rlm-cont.js', './src/data/aprofundar/port.js', './src/data/aprofundar/const.js', './src/data/aprofundar/adm.js', './src/data/aprofundar/trib.js', './src/data/aprofundar/igual.js', './src/data/aprofundar/gest.js', './src/data/labs/index.js', './src/data/labs/rlm.js', './src/data/labs/cont.js', './src/data/labs/est.js', './src/data/labs/ti-gest.js', './src/data/labs/port-const.js', './src/data/labs/adm-trib-igual.js', './src/logic/srs.js', './src/logic/scoring.js',
  './src/logic/store.js', './src/logic/state.js', './src/logic/recommend.js',
  './src/data/provas.js', './src/data/espelho/index.js', './src/data/espelho/base.js', './src/data/espelho/gerais-1.js', './src/data/espelho/gerais-2.js', './src/data/espelho/especificos.js', './src/data/espelho/ma2016-ti.js', './src/data/espelho/ma2016-cont.js', './src/data/espelho/ba2022-areas.js', './src/data/espelho/rj2011.js', './src/data/espelho/rj2011-p1-direito-port.js', './src/data/espelho/rj2011-p2.js', './src/data/espelho/ma2016-p1.js', './src/data/espelho/rs2019-ti.js', './src/data/espelho/rs2019-rlm.js', './src/data/espelho/rs2019-port.js', './src/data/espelho/rs2019-b2-cont-dir.js', './src/data/espelho/rs2019-b2-trib.js', './src/data/espelho/sp2010.js',
  './icones/icone-192.png', './icones/icone-512.png', './icones/apple-touch-icon.png', './icones/favicon-32.png'];

self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('cde-v') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then((r) => { if (r.status === 200) { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); } return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true })));
});
// Toque na notificação do lembrete: abre (ou traz para frente) o app na tela Hoje.
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((cs) => {
    const c = cs.find((w) => w.url.includes('/sefaz/') || w.url.startsWith(self.registration.scope));
    return c ? c.focus() : self.clients.openWindow(e.notification.data?.url || './#/hoje');
  }));
});
