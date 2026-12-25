const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1156, Swap For Longest Repeated Character Substring. One swap can only make a block one longer, or weld two blocks with a single letter between them. Neither can exceed how many of that letter exist. Viewers play, pause, step or scrub, switch language, change speed and try random short strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["aabaacab"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["aaabaaa"] },
    ex1: { name: ["Hết chữ để mượn", "Nothing to borrow"], input: ["ababa"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [Array.from({ length: r(1, 11) }, () => "aaabbc"[r(0, 5)]).join("")];
  },
  code: [
    ["đếm tổng số mỗi chữ,     chia chuỗi thành các khối chữ giống nhau", "count each letter,     split the string into blocks of equal letters"],
    ["với mỗi khối (chữ c, dài L):", "for each block (letter c, length L):"],
    ["    ứng viên = nhỏ nhất(L + 1,     tổng số c)          (nối dài thêm 1)", "    candidate = min(L + 1,     total of c)          (one longer)"],
    ["    L = 1 và hai bên cùng là chữ d:", "    L = 1 and both sides are the same letter d:"],
    ["        ứng viên = nhỏ nhất(trái + phải + 1,     tổng số d)          (hàn hai khối)", "        candidate = min(left + right + 1,     total of d)          (weld two blocks)"],
    ["trả về ứng viên lớn nhất", "return the largest candidate"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, C = {}, R = []; [...s].forEach((c, i) => { C[c] = (C[c] || 0) + 1; const t = R[R.length - 1]; if (t && t.c === c) t.L++; else R.push({ c, L: 1, i }); }); const T = []; let answer = 0; R.forEach((t, z) => { const v = Math.min(t.L + 1, C[t.c]); answer = Math.max(answer, v); const e = { z, c: t.c, L: t.L, v, k: 0, a: answer }; T.push(e); const p = R[z - 1], q = R[z + 1]; if (p && q && t.L === 1 && p.c === q.c) { const w = Math.min(p.L + q.L + 1, C[p.c]); answer = Math.max(answer, w); T.push({ z, c: p.c, L: p.L + q.L, v: w, k: 1, a: answer }); } }); const lr = (a) => { let b = 0, bs = 0, l = 0; for (let i = 0; i < a.length; i++) { if (i && a[i] !== a[i - 1]) l = i; if (i - l + 1 > b) { b = i - l + 1; bs = l; } } return [b, bs]; }, L0 = lr(s)[0]; let sw = null, wn = null; if (n <= 13) { if (L0 === answer) wn = lr(s); else for (let i = 0; i < n && !sw; i++) for (let j = i + 1; j < n; j++) { const a = [...s]; [a[i], a[j]] = [a[j], a[i]]; const q = lr(a); if (q[0] === answer) { sw = [i, j]; wn = q; break; } } if (!wn) throw new Error("swap"); } const sm = n <= 12, sh = T.length <= 11 ? T : T.filter((t, i) => t.k || i === 0 || t.a !== T[i - 1].a).slice(0, 11);
    push(0, ["Đổi chỗ nhiều nhất hai chữ", "Swap at most two letters"], ["Sau <b>tối đa một lần đổi chỗ</b>, đoạn liền nhau gồm <b>một loại chữ</b> dài nhất là bao nhiêu?", "After <b>at most one swap</b>, how long can a run of <b>one letter</b> be?"], {});
    push(0, [`Dài nhất ${num(answer)}`, `The longest is ${numE(answer)}`], sw ? [`Đổi vị trí ${sw[0]} với ${sw[1]}. Lúc chưa đổi chỉ dài ${num(L0)}.`, `Swap positions ${sw[0]} and ${sw[1]}. Without a swap it is just ${numE(L0)}.`] : [`Không đổi gì đã dài ${num(L0)}.`, `Without any swap it is ${numE(L0)} already.`], sm ? { fin: 1 } : {});
    push(1, ["Thử đổi mọi cặp vị trí?", "Try swapping every pair?"], [`Ở đây ${num((n * (n - 1)) / 2)} cặp. Với 20.000 chữ là <b>200 triệu</b> cặp, mỗi cặp lại phải đo cả chuỗi.`, `${numE((n * (n - 1)) / 2)} pair${es((n * (n - 1)) / 2)} here. With 20,000 letters it is <b>200 million</b>, and each needs the string measured again.`], {});
    push(2, [`Nhìn theo khối: ${num(R.length)} khối`, `Think in blocks: ${numE(R.length)}`], ["Một lần đổi chỉ giúp được hai kiểu: <b>nối dài một khối thêm 1</b>, hoặc <b>hàn hai khối</b> cách nhau đúng một chữ.", "One swap helps in just two ways: make <b>a block one longer</b>, or <b>weld two blocks</b> with a single letter between."], { b: 1, lines: [0] });
    if (sm) sh.forEach((t) => push(2, t.k ? [`Hàn hai khối ${t.c}: ${t.v}`, `Weld two ${t.c} blocks: ${t.v}`] : [`Khối ${t.c.repeat(Math.min(t.L, 8))}: ${t.v}`, `Block ${t.c.repeat(Math.min(t.L, 8))}: ${t.v}`], [t.v < t.L + 1 ? `Muốn ${t.L + 1}, nhưng cả chuỗi chỉ có <b>${C[t.c]} chữ ${t.c}</b>. Lớn nhất: ${t.a}.` : `${t.L} + 1 chữ ${t.c} mượn từ chỗ khác. Lớn nhất: ${t.a}.`, t.v < t.L + 1 ? `We want ${t.L + 1}, but the string has just <b>${C[t.c]} ${t.c}</b>. Largest: ${t.a}.` : `${t.L} + 1 ${t.c} borrowed from elsewhere. Largest: ${t.a}.`], { b: 1, z: t.z, k: t.k, lc: t.c, v: t.v, lines: t.k ? [3, 4] : [1, 2] })); else push(2, ["Xét từng khối một", "Go through the blocks"], [`Lớn nhất: ${num(answer)}.`, `Largest: ${numE(answer)}.`], { b: 1, lines: [1, 2, 3, 4] });
    end([`Dài nhất <b>${num(answer)}</b>.`, `The longest is <b>${numE(answer)}</b>.`], ["Đếm một lượt, xét mỗi khối một lần: <b>O(n)</b>.", "One counting pass, each block once: <b>O(n)</b>."], ["Hỏi một thao tác <b>giúp được những kiểu nào</b>. Ít kiểu thì xét hết từng kiểu.", "Ask in <b>which ways one operation can help</b>. If there are few, check each."], sm ? { fin: 1 } : {});
    return { answer, steps, s: sm ? s : "", R: sm ? R : [], C, sw, wn, n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { s, R, C, sw, wn, n, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(the string is too long to draw)"]); else { const u = Math.min(42, (W - 14) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * u, y0 = y + 26, P = [...s].map((_, i) => i); if (st.fin && sw) { P[sw[0]] = sw[1]; P[sw[1]] = sw[0]; } const cl = { a: "g0", b: "g1", c: "g3", d: "g4" }; if (st.fin) g.box("wn", (X(wn[1]) + X(wn[1] + wn[0] - 1)) / 2, y0, wn[0] * u + 2, 44, { t: "", r: 9, c: "g2", fill: "tint", on: true, layer: 0 }); if (st.b) R.forEach((t, z) => { const on = st.z != null && (st.k ? z === st.z - 1 || z === st.z + 1 : z === st.z), md = st.k && z === st.z; g.box("rb" + z, (X(t.i) + X(t.i + t.L - 1)) / 2, y0, t.L * u - 2, 42, { t: "", r: 9, c: on ? "g2" : md ? "red" : "line", fill: on || md ? "tint" : "none", on, dash: md, layer: 0 }); g.text("rl" + z, (X(t.i) + X(t.i + t.L - 1)) / 2, y0 + 32, String(t.L), { size: 13, bold: on, c: on ? "g2" : "soft" }); }); [...s].forEach((c, i) => g.box("c" + i, X(P[i]), y0, u - 9, 29, { t: c, size: 16.5, bold: true, r: 6, c: cl[c] || "g2", fill: "tint", on: !!(st.fin && sw && sw.includes(i)), layer: 2 })); if (st.fin && sw) g.line("sw", X(sw[0]), y0 + 24, X(sw[1]), y0 + 24, { c: "g1", w: 2.4, bend: -16 }); y = y0 + 48; const ks = Object.keys(C).sort(); if (st.b) chips("tt", ks.map((c) => g.t(["tổng ", "total "]) + c + ": " + C[c]), (v, i) => (cl[ks[i]] || "g2") + (st.lc === ks[i] ? "!" : ""), { size: 13.5, h: 26 }); if (st.v != null) chips("cv", [g.t(["được ", "gives "]) + st.v], () => "g2", { size: 14, h: 27 }); }
    if (st.done) ans([`dài ${out}`, `length ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
