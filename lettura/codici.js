// Lettura dei codici delle scatole dei farmaci (bollino e Data Matrix), fuori dalla pagina: riceve un'immagine, restituisce il farmaco.
// L'immagine e il numero di serie della scatola non si conservano. Archivio: Agenzia Italiana del Farmaco, dati aperti, licenza CC-BY 4.0.
importScripts("zxing.js");
let pronto = null, righe = "", data = "";
const avvia = () => pronto || (pronto = Promise.all([
  ZXingWASM.prepareZXingModule({overrides: {locateFile: () => "zxing.wasm"}, fireImmediately: true}),
  fetch("farmaci.txt").then(r => { if (!r.ok) throw new Error("archivio"); return r.text(); }).then(t => { const i = t.indexOf("\n"); data = t.slice(0, i); righe = t.slice(i); })
]).catch(e => { pronto = null; throw e; }));
// ultima cifra dell'AIC: controllo contro le letture sbagliate
const giusto = a => /^\d{9}$/.test(a) && [...a.slice(0, 8)].reduce((s, c, i) => { const v = i % 2 ? c * 2 : +c; return s + Math.floor(v / 10) + v % 10; }, 0) % 10 === +a[8];
function aicDi(q){
  if (q.format === "Code32"){ const a = q.text.replace(/\D/g, ""); return giusto(a) ? a : ""; }
  if (q.format === "DataMatrix"){ const m = /(?:^|\x1d|<GS>|\()716\)?(\d{9})(?!\d)/.exec(q.text); return m && giusto(m[1]) ? m[1] : ""; }
  return "";
}
// ogni riga: nome, dose, via, principio attivo, forma e tutti gli AIC con questi stessi dati
function cerca(a){ const i = righe.indexOf(a); if (i < 0) return null; const n = righe.lastIndexOf("\n", i) + 1, z = righe.indexOf("\n", i), [nome, dose, via, pa, conf] = righe.slice(n, z < 0 ? undefined : z).split("\t"); return {nome, dose, via, pa, conf}; }
onmessage = async e => {
  try {
    await avvia(); if (!e.data.img) return postMessage({pronto: true, data});
    const l = (await ZXingWASM.readBarcodes(e.data.img, {formats: ["Code39", "Code32", "DataMatrix", "EAN13"], tryHarder: true, maxNumberOfSymbols: 4})).filter(q => q.isValid);
    for (const q of l){ const a = aicDi(q); if (a) return postMessage({aic: a, f: cerca(a)}); }
    postMessage({altro: l.some(q => q.format === "EAN13") ? "ean" : l.some(q => q.format === "DataMatrix") ? "dm" : ""});
  } catch (x){ postMessage({errore: true}); }
};
