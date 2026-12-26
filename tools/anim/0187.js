const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 187, Repeated DNA Sequences. Slide a window of ten letters along the DNA. Each letter fits in two bits, so a window is one 20-bit number that rolls forward in one step, and a set tells at once whether it was seen before. Viewers play, pause, step or scrub, switch language, change speed and try random strands of 11 to 22 letters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["GCAGTTAGCCATCAGTTAGCCA"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["AAAAAAAAAAAAA"] },
    ex1: { name: ["Không có đoạn nào lặp", "Nothing repeats"], input: ["ACGTTGCAACGTTGCA"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const w = arr(10, () => "ACGT"[r(0, 3)]).join(""), x = () => arr(r(0, 2), () => "ACGT"[r(0, 3)]).join(""); return [Math.random() < 0.7 ? (x() + w + x() + w).slice(0, 22) : arr(r(11, 20), () => "AC"[r(0, 1)]).join("")];
  },
  code: [
    ["A = 00,     C = 01,     G = 10,     T = 11", "A = 00,     C = 01,     G = 10,     T = 11"],
    ["với mỗi chữ:", "for each letter:"],
    ["    mã = (mã << 2 | chữ)     & (2²⁰ − 1)", "    code = (code << 2 | letter)     & (2²⁰ − 1)"],
    ["    nếu đủ 10 chữ và mã đã gặp:     ghi lại, mỗi đoạn một lần", "    if 10 letters are in and the code was seen:     report it, once each"],
    ["    nếu chưa gặp:     nhớ mã", "    if not seen:     remember the code"],
    ["trả về các đoạn đã ghi", "return what was reported"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, V = { A: 0, C: 1, G: 2, T: 3 }, M = 2 ** 20 - 1, F = new Map(), done = new Set(), S = [], answer = []; let w = 0; for (let i = 0; i < n; i++) { w = ((w << 2) | V[s[i]]) & M; if (i < 9) continue; const a = i - 9, t = s.slice(a, i + 1), f = F.has(w) ? F.get(w) : -1, nw = f >= 0 && !done.has(w); if (nw) { done.add(w); answer.push(t); } if (f < 0) F.set(w, a); S.push({ a, t, w, f, nw, z: answer.length }); }
    { const c = {}; for (let i = 0; i + 10 <= n; i++) { const t = s.slice(i, i + 10); c[t] = (c[t] || 0) + 1; } if (Object.keys(c).filter((t) => c[t] > 1).sort().join() !== [...answer].sort().join()) throw new Error("dna"); }
    const m = Math.max(0, n - 9), sm = n <= 24, q = answer.length, first = S.find((t) => t.nw), L = answer.slice(0, 3).join(", ") + (q > 3 ? ", …" : "");
    push(0, ["Đoạn 10 chữ nào xuất hiện từ hai lần?", "Which 10-letter parts occur twice or more?"], ["Chuỗi ADN chỉ gồm A, C, G, T. Các lần xuất hiện <b>được phép chồng lên nhau</b>, mỗi đoạn chỉ kể một lần.", "The strand has only A, C, G, T. Occurrences <b>may overlap</b>, and each part is listed once."], {});
    push(0, q ? [`Có ${num(q)} đoạn lặp lại`, `${numE(q)} part${es(q)} repeat${q === 1 ? "s" : ""}`] : ["Không có đoạn nào", "There is none"], q ? [`<b>${L}</b>.`, `<b>${L}</b>.`] : ["Mọi đoạn 10 chữ đều <b>khác nhau</b>.", "All 10-letter parts are <b>different</b>."], first && sm ? { a: first.a, f: first.f, all: 1 } : {});
    push(1, ["So từng đoạn với mọi đoạn khác?", "Compare each part with all others?"], [`Ở đây có ${num(m)} đoạn, tức ${num(m * (m - 1) / 2)} cặp, mỗi cặp tới 10 chữ. Với 100.000 chữ là khoảng <b>năm tỷ cặp</b>.`, `Here ${numE(m)} part${es(m)} make ${numE(m * (m - 1) / 2)} pair${es(m * (m - 1) / 2)}, up to 10 letters each. For 100,000 letters that is about <b>five billion pairs</b>.`], {});
    push(2, ["Mỗi chữ vừa đúng 2 bit", "Each letter fits in 2 bits"], ["Vậy 10 chữ là <b>một số 20 bit</b>, đoạn khác nhau thì số khác nhau. Trượt một ô: dịch trái 2 bit, thêm chữ mới, bỏ chữ cũ.", "So 10 letters are <b>one 20-bit number</b>, different for different parts. To slide: shift left by 2 bits, add the new letter, drop the old one."], { mp: 1, lines: [0] });
    if (n < 10) push(2, ["Chưa đủ 10 chữ", "Fewer than 10 letters"], ["Không có đoạn nào để xét.", "There is no part to look at."], { lines: [1, 2] }); else if (sm) S.forEach((t) => push(2, [t.f < 0 ? `${t.t}: mới gặp` : `${t.t}: đã gặp!`, t.f < 0 ? `${t.t}: new` : `${t.t}: seen before!`], t.f < 0 ? [`Mã <b>${num(t.w)}</b> chưa có, nhớ lại.`, `Code <b>${numE(t.w)}</b> is not there yet, so remember it.`] : t.nw ? [`Mã <b>${num(t.w)}</b> đã gặp ở vị trí ${t.f}. Ghi đoạn này vào đáp án.`, `Code <b>${numE(t.w)}</b> was seen at place ${t.f}. Add this part to the answer.`] : ["Đoạn này <b>đã ghi rồi</b>, không ghi lần nữa.", "This part <b>is reported already</b>, so not again."], { a: t.a, f: t.f, mp: 1, w: [`mã: ${num(t.w)}`, `code: ${numE(t.w)}`], z: t.z, lines: t.f < 0 ? [1, 2, 4] : [1, 2, 3] })); else push(2, ["Trượt cửa sổ hết chuỗi", "Slide the window along"], [`${num(m)} đoạn, ${num(q)} đoạn lặp lại.`, `${numE(m)} parts, ${numE(q)} of them repeated.`], { lines: [1, 2, 3, 4] });
    end(q ? [`Có <b>${num(q)}</b> đoạn lặp lại.`, `<b>${numE(q)}</b> part${es(q)} repeat${q === 1 ? "s" : ""}.`] : ["Không có đoạn nào lặp lại.", "No part repeats."], ["Mỗi chữ chỉ tốn vài phép tính bit: <b>O(n)</b>, không phải cắt chuỗi con.", "Each letter costs a few bit operations: <b>O(n)</b>, with no substrings to cut."], ["Cửa sổ dài cố định trên bảng chữ nhỏ? <b>Gói nó vào một số</b> rồi lăn từng bước.", "A fixed window over a small alphabet? <b>Pack it into one number</b> and roll it along."], first && sm ? { a: first.a, f: first.f, all: 1 } : {});
    return { answer, steps, s: sm ? s : "", n, sm, S: sm ? S : [], as: q === 0 ? "[]" : q === 1 ? answer[0] : null, q, answer };
  },

  draw(st, g, { s, n, sm, S, as, q }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(strand too long to draw)"]); else { y += 30; const top = y, R = cells("c", s.split(""), (v, i) => { const now = st.a != null && i >= st.a && i < st.a + 10, was = st.f >= 0 && i >= st.f && i < st.f + 10; return now && was ? "g2#" : now ? (st.f >= 0 ? "g2" : "g1") : was ? "g2" : "soft"; }, { max: 34, h: 30, idx: false }); if (st.a != null) { const fr = (k, a, c) => g.box(k, (R.X(a) + R.X(a + 9)) / 2, R.y, R.c * 10 + 1, 37, { t: "", r: 6, c, fill: "none", on: true, layer: 0 }); fr("w", st.a, st.f >= 0 ? "g2" : "g1"); if (st.f >= 0) { fr("wf", st.f, "g2"); g.line("ar", R.X(st.f), top - 3, R.X(st.a), top - 3, { c: "g2", w: 2.5, arrow: true, bend: Math.min(22, 8 + (st.a - st.f) * 1.2) }); } } y += 8; if (n >= 10) { const upto = st.a == null ? -1 : st.all ? n : st.a; for (let i = 0; i + 10 <= n; i++) { const t = S[i], on = i <= upto; g.text("d" + i, R.X(i), y + 6, on ? (t.f >= 0 ? "★" : "●") : "·", { size: 13, c: on ? (t.f >= 0 ? "g2" : "g0") : "soft", bold: true }); } y += 18; note("lg", ["● đoạn mới bắt đầu ở đây   ★ đoạn đã gặp", "● a new part starts here   ★ seen before"], { size: 12.5 }); } y += 2; if (st.mp) chips("m", ["A = 00", "C = 01", "G = 10", "T = 11"], (v, i) => "soft", { size: 13, h: 26 }); else y += 36; note("cd", st.w ? st.w : [" ", " "], { size: 14.5, bold: true, c: "g1" }); }
    if (st.done) ans(as || [`${q} đoạn`, `${q} parts`]);
    g.text("floor", 0, y, "");
  },
};
