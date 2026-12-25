const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2024, Maximize the Confusion of an Exam. A stretch can be made uniform when its rarer letter appears at most k times. Slide a window, growing on the right and shrinking on the left only when the rarer letter exceeds k. Viewers play, pause, step or scrub, switch language, change speed and try random answer strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["TFFTTFTTFFF", 1] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["TTFTTFTT", 1] },
    ex1: { name: ["Đổi được hết", "Everything can change"], input: ["TFTFTF", 6] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 12), () => (r(0, 1) ? "T" : "F")).join(""), r(1, 3)];
  },
  code: [
    ["t = f = 0,     trái = 0,     dài nhất = 0", "t = f = 0,     left = 0,     best = 0"],
    ["với phải = 0 … n − 1:     thêm chữ mới vào t hoặc f", "for right = 0 … n − 1:     add the new letter to t or f"],
    ["    khi min(t, f) > k:     bỏ chữ ở trái,     trái += 1", "    while min(t, f) > k:     drop the letter at left,     left += 1"],
    ["    dài nhất = max(dài nhất,   phải − trái + 1)", "    best = max(best,   right − left + 1)"],
    ["trả về dài nhất", "return best"],
  ],

  record([S, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = S.length, sm = n <= 13, T = []; let t = 0, f = 0, l = 0, best = 0, bl = 0, br = -1; for (let i = 0; i < n; i++) { if (S[i] === "T") t++; else f++; const l0 = l, bad = Math.min(t, f) > k, t0 = t, f0 = f; while (Math.min(t, f) > k) { if (S[l] === "T") t--; else f--; l++; } const up = i - l + 1 > best; if (up) { best = i - l + 1; bl = l; br = i; } if (sm) T.push({ i, l, l0, bad, t, f, t0, f0, best, up }); } const answer = best; const ct = (a, b) => { let x = 0; for (let i = a; i <= b; i++) if (S[i] === "T") x++; return x; }, bt = ct(bl, br), rare = bt <= best - bt ? "T" : "F";
    push(0, ["Đoạn giống nhau dài nhất", "The longest uniform stretch"], [`Được đổi tối đa <b>${num(k)}</b> chữ (T thành F hoặc ngược lại). Đoạn liền nhau toàn một chữ dài nhất là bao nhiêu?`, `We may flip at most <b>${numE(k)}</b> letter${es(k)} (T to F or back). How long can a stretch of one letter get?`], {});
    push(0, [`Dài nhất ${num(answer)}`, `The longest is ${numE(answer)}`], [`Đổi ${num(Math.min(bt, best - bt))} chữ ${rare} trong đoạn tô đậm.`, `Flip ${numE(Math.min(bt, best - bt))} ${rare} inside the marked stretch.`], { l: bl, r: br, win: true, rare });
    push(1, ["Xét mọi đoạn?", "Check every stretch?"], ["Có cỡ n² đoạn. Mà đoạn nào đã hỏng thì <b>mọi đoạn chứa nó cũng hỏng</b>.", "There are about n² of them. And once one fails, <b>every stretch containing it fails too</b>."], {});
    push(2, ["Đoạn nào sửa được?", "Which stretches can be fixed?"], [`Đổi <b>chữ ít hơn</b> là rẻ nhất, nên cần min(số T, số F) ≤ ${num(k)}.`, `Flipping <b>the rarer letter</b> is cheapest, so we need min(T, F) ≤ ${numE(k)}.`], { l: 0, r: -1, c: [0, 0, 0], lines: [0] });
    if (sm) T.forEach((q) => { push(2, [`Thêm ${S[q.i]}: ${q.t0} T, ${q.f0} F`, `Add ${S[q.i]}: ${q.t0} T, ${q.f0} F`], q.bad ? [`min(${q.t0}, ${q.f0}) = ${Math.min(q.t0, q.f0)} > ${k}: cửa sổ hỏng.`, `min(${q.t0}, ${q.f0}) = ${Math.min(q.t0, q.f0)} > ${k}: the window is broken.`] : [`min(${q.t0}, ${q.f0}) = ${Math.min(q.t0, q.f0)} ≤ ${k}.${q.up ? ` Dài nhất tới giờ: <b>${q.best}</b>.` : ""}`, `min(${q.t0}, ${q.f0}) = ${Math.min(q.t0, q.f0)} ≤ ${k}.${q.up ? ` Longest so far: <b>${q.best}</b>.` : ""}`], { l: q.l0, r: q.i, bad: q.bad, c: [q.t0, q.f0, q.bad ? q.best : q.best], up: q.up && !q.bad, lines: q.bad ? [1, 2] : [1, 3] }); if (q.bad) push(2, [`Thu đầu trái tới ${q.l}`, `Shrink the left to ${q.l}`], [`Bỏ ${q.l - q.l0} chữ, còn ${q.t} T và ${q.f} F: lại sửa được.`, `Drop ${q.l - q.l0} letter${es(q.l - q.l0)}, leaving ${q.t} T and ${q.f} F: fixable again.`], { l: q.l, r: q.i, dl: q.l0, c: [q.t, q.f, q.best], up: q.up, lines: [2, 3] }); }); else push(2, ["Trượt cửa sổ", "Slide the window"], ["Mỗi chữ vào một lần, ra nhiều nhất một lần.", "Each letter enters once and leaves at most once."], { lines: [1, 2, 3] });
    end([`Dài nhất <b>${num(answer)}</b>.`, `The longest is <b>${numE(answer)}</b>.`], ["Mỗi chữ vào ra một lần: <b>O(n)</b>.", "Each letter enters and leaves once: <b>O(n)</b>."], ["Hỏng rồi thì nới ra vẫn hỏng? <b>Cửa sổ trượt</b>.", "Once broken, always broken when wider? <b>A sliding window</b>."], { l: bl, r: br, win: true, rare, lines: [4] });
    return { answer, steps, X: sm ? S : "", k0: num(k), n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { X, k0, n, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const s = Math.min(44, (W - 8) / n), Xc = (i) => W / 2 + (i - (n - 1) / 2) * s, yc = y + 44; if (st.r != null && st.r >= st.l) { g.box("wn", (Xc(st.l) + Xc(st.r)) / 2, yc, (st.r - st.l + 1) * s, 50, { t: "", r: 8, c: st.bad ? "red" : st.win ? "g2" : "g3", fill: "tint", on: !!(st.bad || st.win), layer: 0 }); g.text("lt", Xc(st.l), yc + 47, st.l === st.r ? "" : "▲", { size: 11, c: "g3" }); } [...X].forEach((c, i) => { const inn = st.r != null && i >= st.l && i <= st.r, fl = st.win && inn && c === st.rare, dr = st.dl != null && i >= st.dl && i < st.l; g.box("a" + i, Xc(i), yc, s - 5, 36, { t: fl ? (c === "T" ? "F" : "T") : c, size: 17, bold: true, r: 6, c: fl ? "red" : dr ? "soft" : c === "T" ? "g0" : "g1", fill: fl ? "solid" : dr ? "none" : inn ? "tint" : "pane", dash: dr, on: inn && i === st.r && !st.win }); g.text("i" + i, Xc(i), yc + 33, String(i), { size: 11, c: "soft" }); }); y = yc + 58; if (st.c) chips("c", [`T: ${st.c[0]}`, `F: ${st.c[1]}`, `k: ${k0}`, [`dài nhất: ${st.c[2]}`, `best: ${st.c[2]}`]], (v, i) => i === 3 ? "g2" + (st.up ? "!" : "") : i === 2 ? "ink" : (i ? "g1" : "g0") + (st.bad && st.c[i] === Math.min(st.c[0], st.c[1]) ? "!" : ""), { size: 14, h: 27 }); }
    if (st.done) ans([`dài ${out}`, `length ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
