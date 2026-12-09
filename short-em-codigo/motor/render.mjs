// MOTOR DO SHORT EM CODIGO (versao 2)
// Desenha a cena (HTML) quadro a quadro num Chromium sem janela, gera os sons por codigo (clique e whoosh) e junta tudo num MP4 com o ffmpeg.
// Nao precisa de placa de video e nao baixa nenhum arquivo de som.
// Uso:
//   node render.mjs cena.html saida.mp4            -> grava o video inteiro (1080x1920, 30 quadros por segundo, com som)
//   node render.mjs cena.html saida.mp4 --sem-som  -> grava sem som
//   node render.mjs cena.html --conferir           -> NAO grava: confere as regras e salva os quadros em conferencia/
// Precisa de: Node 18 ou mais novo, o pacote "playwright" (ou "playwright-core" + um Chromium/Chrome ja' instalado) e o ffmpeg.
// Variaveis opcionais: CHROME_PATH (caminho de um navegador ja' instalado) e FFMPEG_PATH.
import { spawn } from "node:child_process";
import { pathToFileURL } from "node:url";
import path from "node:path"; import fs from "node:fs";

const args = process.argv.slice(2), nomes = args.filter((a) => !a.startsWith("--"));
const cena = nomes[0] || "cena.html";
const soConferir = args.includes("--conferir"), semSom = args.includes("--sem-som");
const saida = soConferir ? null : (nomes[1] || "saida.mp4");
const FPS = 30, LARGURA = 1080, ALTURA = 1920, TAXA = 44100;

let chromium;
try { ({ chromium } = await import("playwright")); }
catch { ({ chromium } = await import("playwright-core")); }
const navegador = await chromium.launch({ headless: true, executablePath: process.env.CHROME_PATH || undefined });
const endereco = pathToFileURL(path.resolve(cena)).href;
async function abre(escala) {
  const pg = await navegador.newPage({ viewport: { width: LARGURA, height: ALTURA }, deviceScaleFactor: escala });
  await pg.goto(endereco); await pg.evaluate(() => document.fonts.ready); return pg;
}
const pagina = await abre(1);
const duracao = await pagina.evaluate(() => window.DURACAO);
if (!duracao) { console.error("A cena precisa definir window.DURACAO (segundos)."); await navegador.close(); process.exit(1); }

if (soConferir) {
  const pasta = path.join(path.dirname(path.resolve(cena)), "conferencia"); fs.mkdirSync(pasta, { recursive: true });
  const r = await pagina.evaluate(() => window.conferir());
  for (const c of r.cenas) { await pagina.evaluate((t) => window.irPara(t), c.meio); await pagina.screenshot({ path: path.join(pasta, `cena-${c.id}.png`) }); }
  await pagina.evaluate(() => window.irPara(0)); await pagina.screenshot({ path: path.join(pasta, "quadro-0-capa.png") });
  await pagina.evaluate((t) => window.irPara(t), duracao - 1 / FPS); await pagina.screenshot({ path: path.join(pasta, "quadro-final.png") });
  // LUPA: o desenho de cada cena, ampliado 2 vezes, no meio e perto do fim da cena. E' nestes quadros que se ve o acabamento.
  const lupa = await abre(2); let zooms = 0;
  for (const c of r.cenas) {
    if (!/^[A-Za-z][\w-]*$/.test(c.id)) continue;
    for (const [nome, t] of [["meio", c.meio], ["fim", c.ini + (c.fim - c.ini) * 0.8]]) {
      await lupa.evaluate((x) => window.irPara(x), t);
      const d = lupa.locator(`#${c.id} .desenho`).first();
      try { if (await d.count()) { await d.screenshot({ path: path.join(pasta, `zoom-${c.id}-${nome}.png`), timeout: 8000 }); zooms++; } } catch { }
    }
  }
  console.log(JSON.stringify(r, null, 1));
  console.log(`Quadros salvos em conferencia/: um por cena, quadro-0-capa.png, quadro-final.png e ${zooms} desenhos ampliados (zoom-*.png).`);
  console.log(r.falhas.length ? `REPROVADO: ${r.falhas.length} falha(s). Corrija a cena e confira de novo.` : "APROVADO na conferencia automatica. Falta a sua parte: abra os zoom-*.png e compare quadro-0-capa.png com quadro-final.png.");
  await navegador.close(); process.exit(r.falhas.length ? 2 : 0);
}

// ---------- SOM: tudo gerado aqui, por codigo. Clique = estalo curto. Whoosh = sopro de ruido que abre e fecha. ----------
function trilha(sons, dur) {
  const n = Math.round(dur * TAXA), x = new Float32Array(n);
  let s = 20260101;
  const rnd = () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  for (const som of sons) {
    const i0 = Math.round(som.t * TAXA);
    if (som.tipo === "whoosh") {
      const m = Math.round(0.5 * TAXA), w = new Float32Array(m); let a = 0, b = 0, pico = 0;
      for (let k = 0; k < m; k++) {
        const u = k / m, corte = 500 + 4500 * Math.sin(Math.PI * u);
        const ca = 1 - Math.exp(-2 * Math.PI * corte / TAXA), cb = 1 - Math.exp(-2 * Math.PI * corte * 0.25 / TAXA);
        const r = rnd() * 2 - 1; a += ca * (r - a); b += cb * (r - b);
        w[k] = (a - b) * Math.sin(Math.PI * u) ** 2; pico = Math.max(pico, Math.abs(w[k]));
      }
      const ini = i0 - Math.round(0.2 * TAXA), g = pico ? 0.4 / pico : 0;
      for (let k = 0; k < m; k++) { const j = ini + k; if (j >= 0 && j < n) x[j] += w[k] * g; }
    } else {
      const m = Math.round(0.07 * TAXA);
      for (let k = 0; k < m; k++) {
        const t = k / TAXA, env = Math.exp(-t / 0.011);
        const v = env * (0.55 * Math.sin(2 * Math.PI * 1850 * t) + 0.3 * Math.sin(2 * Math.PI * 2780 * t)) + (k < 90 ? (rnd() * 2 - 1) * 0.25 * (1 - k / 90) : 0);
        const j = i0 + k; if (j >= 0 && j < n) x[j] += v * 0.5;
      }
    }
  }
  let pico = 0; for (let i = 0; i < n; i++) pico = Math.max(pico, Math.abs(x[i]));
  const g = pico > 0.7 ? 0.7 / pico : 1, wav = Buffer.alloc(44 + n * 2);
  wav.write("RIFF", 0); wav.writeUInt32LE(36 + n * 2, 4); wav.write("WAVE", 8); wav.write("fmt ", 12); wav.writeUInt32LE(16, 16); wav.writeUInt16LE(1, 20); wav.writeUInt16LE(1, 22);
  wav.writeUInt32LE(TAXA, 24); wav.writeUInt32LE(TAXA * 2, 28); wav.writeUInt16LE(2, 32); wav.writeUInt16LE(16, 34); wav.write("data", 36); wav.writeUInt32LE(n * 2, 40);
  for (let i = 0; i < n; i++) wav.writeInt16LE(Math.round(Math.max(-1, Math.min(1, x[i] * g)) * 32767), 44 + i * 2);
  return wav;
}

let arqSom = null, nSons = 0;
if (!semSom) {
  const sons = await pagina.evaluate(() => window.listaDeSons ? window.listaDeSons() : []);
  nSons = sons.length;
  if (nSons) { arqSom = path.resolve(saida).replace(/\.[^.]+$/, "") + "-som.wav"; fs.writeFileSync(arqSom, trilha(sons, duracao)); }
}

const total = Math.round(duracao * FPS), t0 = Date.now();
const ffArgs = ["-y", "-loglevel", "error", "-f", "image2pipe", "-c:v", "png", "-framerate", String(FPS), "-i", "-"];
if (arqSom) ffArgs.push("-i", arqSom);
ffArgs.push("-c:v", "libx264", "-preset", "medium", "-crf", "17", "-pix_fmt", "yuv420p");
if (arqSom) ffArgs.push("-c:a", "aac", "-b:a", "160k", "-shortest");
ffArgs.push("-movflags", "+faststart", saida);
const ff = spawn(process.env.FFMPEG_PATH || "ffmpeg", ffArgs, { stdio: ["pipe", "inherit", "inherit"] });
for (let i = 0; i < total; i++) {
  await pagina.evaluate((t) => window.irPara(t), i / FPS);
  const png = await pagina.screenshot({ type: "png" });
  if (!ff.stdin.write(png)) await new Promise((ok) => ff.stdin.once("drain", ok));
  if (i % 30 === 0) console.log(`quadro ${i} de ${total} (${Math.round((Date.now() - t0) / 1000)} s)`);
}
ff.stdin.end();
const codigo = await new Promise((ok) => ff.on("close", ok));
await navegador.close();
console.log(codigo === 0 ? `PRONTO: ${saida} (${total} quadros, ${nSons} sons gerados por codigo, ${Math.round((Date.now() - t0) / 1000)} s de desenho)` : "ERRO no ffmpeg, codigo " + codigo);
process.exit(codigo);
