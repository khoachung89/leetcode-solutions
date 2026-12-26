#!/usr/bin/env node
/* Build, test and look at animations.

   node check.js 1313 1331 ...        build each page (runs its tests), check the layout, make a contact sheet
   node check.js --sample=tie 1313    the sheet shows another sample than main
   node check.js --desk 1313          the sheet shows the wide layout, shrunk to a third (the phone layout at actual size otherwise)
   node check.js --audit [1313 ...]   layout check only, of the pages as they are (no numbers = every page)

   A short form in build/anim-src/NNNN.txt that is newer than tools/anim/NNNN.js is expanded first (short.md).
   Results go to build/anim-check/ (ignored by git): NNNN.png is the contact sheet (with Chrome 9 steps each,
   the next ones in NNNN-2.png, NNNN-3.png), NNNN.ok says this exact version passed. ship.sh refuses an animation without it. Exit code 1 = something is wrong.
   Chrome or lite.js (jsdom, estimated letter widths)? The first line that fits decides:
     LITE=1 -> lite, LITE=0 -> Chrome
     no Chrome in the usual places nor in CHROME -> lite
     Chrome does not start (remembered for 6 hours in build/anim-check/no-chrome) -> lite, if its tools are there
     otherwise -> Chrome
   --engine prints the choice, --tools tells by its exit code whether lite.js has what it needs (setup.sh uses both). */
const fs = require("fs"), path = require("path"), crypto = require("crypto"), { spawn, spawnSync } = require("child_process"), { pathToFileURL } = require("url");
const git = spawnSync("git", ["rev-parse", "--show-toplevel"], { encoding: "utf8" });
const ROOT = path.resolve(git.stdout.trim()), OUT = path.join(ROOT, "build", "anim-check"), TMP = path.join(OUT, "tmp-" + process.pid);
const flags = process.argv.slice(2).filter((a) => a.startsWith("--")), audit = flags.includes("--audit"), phoneSheet = !flags.includes("--desk"), sample = (flags.find((f) => f.startsWith("--sample=")) || "=main").split("=")[1];
let ids = process.argv.slice(2).filter((a) => /^\d+$/.test(a)).map((a) => a.padStart(4, "0"));
const CHROME = [process.env.CHROME, "C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser"].find((p) => p && fs.existsSync(p));
const TOOLS = path.resolve(process.env.ANIM_TOOLS || path.join(ROOT, "build", "anim-tools")), ROOT_USER = process.getuid && process.getuid() === 0 ? ["--no-sandbox"] : []; // Chrome refuses root otherwise
const DEAD = path.join(OUT, "no-chrome"), hasTools = () => ["jsdom", "@resvg/resvg-js"].every((m) => fs.existsSync(path.join(TOOLS, "node_modules", m)));
let lite = false;

const folders = {};
for (const d of ["easy", "medium", "hard"]) for (const f of fs.readdirSync(path.join(ROOT, d))) folders[f.slice(0, 4)] = path.join(ROOT, d, f);
const page = (id) => path.join(folders[id], "animation.html"), source = (id) => path.join(ROOT, "tools", "anim", id + ".js");
if (audit && !ids.length) ids = Object.keys(folders).filter((id) => fs.existsSync(page(id)) && fs.existsSync(source(id))).sort();
if (!ids.length && !flags.includes("--engine") && !flags.includes("--tools")) { console.error("give at least one problem number"); process.exit(1); }
const hash = (id) => crypto.createHash("sha1").update([source(id), page(id)].map((f) => fs.readFileSync(f, "utf8").replace(/\r\n/g, "\n")).join("\0")).digest("hex");

/* Runs inside the page: plays every sample and some random inputs in both languages and measures each step. */
function probe(names, sheet, randoms, font) {
  const A = window.animation, P = window.PROBLEM_, svg = document.getElementById("scene"), bad = new Set(), cards = [];
  let runs = 0;
  A.stop();
  for (const L of sheet ? ["vi"] : ["vi", "en"]) {
    document.querySelector(`#lang [lang=${L}]`).click();
    for (const nm of names) for (const input of nm === "random" ? Array.from({ length: randoms }, () => P.random()) : [P.samples[nm].input]) {
      try { A.load(input); } catch (e) { bad.add(`[${L} ${nm}] throws: ${e.message}`); continue; }
      runs++;
      for (let i = 0; i < A.run.steps.length; i++) {
        const say = (s) => bad.add(`step ${i + 1} [${L} ${nm}] ${s}`);
        A.show(i); A.stop();
        const B = svg.getBoundingClientRect(), T = [...svg.querySelectorAll("text")].filter((t) => t.textContent && +getComputedStyle(t.parentNode).opacity > 0).map((t) => [t.textContent, t.getBoundingClientRect()]);
        for (const [s, r] of T) if (r.left < B.left - 1 || r.right > B.right + 1 || r.top < B.top - 1 || r.bottom > B.bottom + 3) say("out: " + s);
        for (const r of svg.querySelectorAll("rect")) { const q = r.getBoundingClientRect(); if (q.width && (q.left < B.left - 2 || q.right > B.right + 2 || q.top < B.top - 2)) say("box out"); }
        for (const x of svg.querySelectorAll(".s")) { const r = x.querySelector("rect"), t = x.querySelector("rect+text"); if (r && t && t.textContent && t.getBoundingClientRect().width > r.getBoundingClientRect().width + 1) say("wider than box: " + t.textContent); }
        for (let a = 0; a < T.length; a++) for (let b = a + 1; b < T.length; b++) { const p = T[a][1], q = T[b][1], w = Math.min(p.right, q.right) - Math.max(p.left, q.left), h = Math.min(p.bottom, q.bottom) - Math.max(p.top, q.top); if (w > 2 && h > 5) say(`overlap: ${T[a][0]} / ${T[b][0]}`); }
        if (sheet && i >= (sheet - 1) * 9 && i < sheet * 9) cards.push(`<div style="border:1px solid #999;padding:6px"><b>${i + 1}. ${document.querySelector("#say h2").textContent}</b><div>${document.querySelector("#say p").innerHTML}</div>${document.getElementById("calc").outerHTML.replace("min-height", "x")}${svg.outerHTML}</div>`);
      }
    }
  }
  if (sheet) document.body.innerHTML = `<style>#scene{width:100%}body{width:auto!important;max-width:none!important}</style><div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;font-size:14px">${cards.join("")}</div>`;
  const d = document.createElement("pre");
  if (sheet) return;
  d.textContent = "REPORT" + JSON.stringify({ font, runs, bad: [...bad].slice(0, 12), more: Math.max(0, bad.size - 12) }) + "END";
  document.body.append(d);
}

function chrome(id, tag, width, names, sheet, tries = 2) {
  return new Promise((done) => {
    const f = path.join(TMP, `${id}_${tag}.html`), prof = path.join(TMP, `${id}_${tag}_${tries}`);
    // Headless windows are at least about 500 px wide, so a phone is imitated by narrowing the body.
    const phone = width === 360 || (sheet && phoneSheet) ? "body{width:360px!important}.wrap{max-width:360px!important}" : "";
    fs.writeFileSync(f, fs.readFileSync(page(id), "utf8")
      .replace("<head>", () => `<head><script>try{localStorage.setItem("anim-lang","vi")}catch{}</script><style>*{transition:none!important;animation:none!important}</style>`)
      .replace("</head>", () => `<style>${phone}</style></head>`)
      .replace("window.animation = {", () => "window.PROBLEM_ = PROBLEM; window.animation = {")
      .replace("</body>", () => `<script>{ const font = () => document.fonts.check("16px Literata", "aế"), go = () => (${probe})(${JSON.stringify(names)},${sheet},${audit ? 5 : 25},font()); // widths only mean something in the real font, so wait for it
        Promise.race([Promise.all(["400", "600"].map((w) => document.fonts.load(w + " 16px Literata", "aếđ−"))), new Promise((r) => setTimeout(r, 3000))]).then(go, go); }</script></body>`));
    const args = ["--headless=new", ...ROOT_USER, "--disable-gpu", "--hide-scrollbars", "--no-first-run", `--user-data-dir=${prof}`, "--virtual-time-budget=8000", `--window-size=${width === 360 ? 500 : width},${sheet ? process.env.H || 1700 : 900}`, sheet ? `--screenshot=${path.join(OUT, id + (sheet > 1 ? "-" + sheet : "") + ".png")}` : "--dump-dom", pathToFileURL(f).href];
    const p = spawn(CHROME, args, { stdio: ["ignore", "pipe", "ignore"] }), timer = setTimeout(() => p.kill(), 45000);
    let o = "";
    p.stdout.on("data", (d) => (o += d));
    p.on("close", () => {
      clearTimeout(timer);
      try { fs.rmSync(prof, { recursive: true, force: true, maxRetries: 3 }); } catch {}
      if (sheet) return done(null);
      const m = o.match(/<pre>REPORT([\s\S]*?)END<\/pre>/);
      if (m) return done(JSON.parse(m[1].replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&")));
      if (tries > 1) return done(chrome(id, tag, width, names, sheet, tries - 1));
      done({ runs: 0, bad: ["NO REPORT: draw() throws, or the page did not load in time"], more: 0 });
    });
  });
}

const run = (cmd, args, env = {}) => new Promise((done) => { const p = spawn(cmd, args, { cwd: ROOT, env: { ...process.env, ...env } }); let o = ""; p.stdout.on("data", (d) => (o += d)); p.stderr.on("data", (d) => (o += d)); p.on("close", (code) => done([code, o])); });
/* A Chrome that hangs would cost 90 s per page before it says NO REPORT, so try it on an empty page first. */
const starts = () => new Promise((done) => {
  const p = spawn(CHROME, ["--headless=new", ...ROOT_USER, "--disable-gpu", "--no-first-run", `--user-data-dir=${path.join(TMP, "start")}`, "--dump-dom", "data:text/html,<p>ready</p>"], { stdio: ["ignore", "pipe", "ignore"] }), timer = setTimeout(() => { p.kill("SIGKILL"); p.stdout.destroy(); done(false); }, 15000);
  let o = "";
  p.stdout.on("data", (d) => (o += d));
  p.on("error", () => done(false));
  p.on("close", () => { clearTimeout(timer); done(o.includes("ready")); });
});
async function pickEngine() {
  if (process.env.LITE) return process.env.LITE !== "0" || !CHROME;
  if (!CHROME) return true;
  try { if (fs.readFileSync(DEAD, "utf8") === CHROME && Date.now() - fs.statSync(DEAD).mtimeMs < 6 * 3600e3) return true; } catch {}
  if (await starts()) { fs.rmSync(DEAD, { force: true }); return false; }
  fs.writeFileSync(DEAD, CHROME);
  return true;
}
async function liteCheck(id) {
  const [, text] = await run(process.execPath, [path.join(__dirname, "lite.js"), id, page(id), source(id), audit ? "-" : path.join(OUT, id + ".png"), sample, phoneSheet ? "1" : "0", audit ? "3" : "12"], { ANIM_TOOLS: TOOLS });
  const m = text.match(/REPORT([\s\S]*)END/), none = { runs: 0, bad: ["NO REPORT: " + text.trim().split("\n").slice(0, 6).join(" ")], more: 0 };
  return m ? JSON.parse(m[1]) : [none, none];
}
let failed = 0;
async function one(id) {
  const lines = [], ok = path.join(OUT, id + ".ok"), short = path.join(ROOT, "build", "anim-src", id + ".txt"), time = (f) => (fs.existsSync(f) ? fs.statSync(f).mtimeMs : 0);
  if (!audit && time(short) > time(source(id))) {
    const [code, text] = await run(process.execPath, [path.join(__dirname, "expand.js"), id]);
    if (code) { failed++; return console.log(`${id} FAIL short form\n${text.split("\n").filter((l) => !/^\s+at /.test(l)).slice(0, 10).join("\n")}`); }
  }
  if (!folders[id] || !fs.existsSync(source(id))) { failed++; return console.log(`${id} FAIL no tools/anim/${id}.js or no problem folder`); }
  if (!audit) {
    fs.rmSync(ok, { force: true });
    const [code, text] = await run(process.execPath, ["tools/build_anim.js", id]);
    lines.push(text.split("\n").filter((l) => l.trim() && !/^\s+at |^Node\.js/.test(l)).slice(0, 14).join("\n"));
    if (code) { failed++; return console.log(`${id} FAIL build\n${lines.join("\n")}\n`); }
  }
  const P = new Function(fs.readFileSync(source(id), "utf8") + "\nreturn PROBLEM")(), names = [...Object.keys(P.samples), "random"];
  if (!P.samples[sample]) { failed++; return console.log(`${id} FAIL no sample "${sample}", there are: ${names.slice(0, -1).join(", ")}`); }
  const sheets = audit || lite ? [] : Array.from({ length: Math.ceil(P.record(structuredClone(P.samples[sample].input)).steps.length / 9) }, (_, i) => i + 1), old = (k) => path.join(OUT, `${id}-${k}.png`);
  if (!audit) for (let k = 2; fs.existsSync(old(k)); k++) fs.rmSync(old(k));
  const chromeCheck = () => Promise.all([...[360, 1120].map((w) => chrome(id, w, w, names, 0)), ...sheets.map((k) => chrome(id, "sheet" + k, 1200, [sample], k))]);
  const [phone, desk] = await (lite ? liteCheck(id) : chromeCheck());
  for (const [w, r] of [[360, phone], [1120, desk]]) if (r.bad.length) lines.push(`  ${w}px: ${r.bad.join(" | ")}${r.more ? ` | +${r.more} more` : ""}`);
  if (phone.font === false || desk.font === false) lines.push("  NOTE: the font Literata did not load, widths are those of Georgia. Run it again when the network is back.");
  const bad = phone.bad.length + desk.bad.length;
  if (bad) failed++;
  else if (!audit) fs.writeFileSync(ok, hash(id));
  if (bad || !audit) console.log(`${id} ${bad ? "FAIL layout" : `OK (${phone.runs} + ${desk.runs} runs), sheet build/anim-check/${id}.png${sheets.length > 1 ? ` to ${id}-${sheets.length}.png` : ""}`}\n${lines.join("\n")}`);
}

if (flags.includes("--verify")) { // used by ship.sh: did this exact version pass?
  const stale = ids.filter((id) => { try { return fs.readFileSync(path.join(OUT, id + ".ok"), "utf8") !== hash(id); } catch { return true; } });
  if (stale.length) console.error("not checked since the last change, or the check failed: " + stale.join(" "));
  process.exit(stale.length ? 1 : 0);
}
if (flags.includes("--tools")) process.exit(hasTools() ? 0 : 1);
fs.mkdirSync(TMP, { recursive: true });
(async () => {
  const clean = () => { try { fs.rmSync(TMP, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); } catch {} };
  lite = await pickEngine();
  if (flags.includes("--engine")) { clean(); return console.log(lite ? "lite" : "chrome"); }
  if (lite && !hasTools()) {
    const how = "run setup.sh, or: npm i --prefix build/anim-tools jsdom @resvg/resvg-js";
    if (!CHROME) { clean(); console.error("No Chrome found (set CHROME=/path/to/chrome) and no tools to check without it: " + how); process.exit(1); }
    console.log("Chrome was slow to start, trying it anyway. If every page says NO REPORT, " + how);
    lite = false;
  }
  if (lite) console.log("checking without a browser: letter widths are estimates");
  const queue = [...ids], total = ids.length;
  await Promise.all(Array.from({ length: Number(process.env.JOBS) || (audit ? 6 : 3) }, async () => { while (queue.length) await one(queue.shift()); }));
  clean();
  console.log(`${total - failed} of ${total} clean`);
  process.exit(failed ? 1 : 0);
})();
