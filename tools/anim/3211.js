const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3211, Generate Binary Strings Without Adjacent Zeros. Build the word one digit at a time. A 1 always fits, a 0 only fits at the start or after a 1, so every branch of the tree ends in a valid word and nothing has to be thrown away. Viewers play, pause, step or scrub, switch language, change speed and try random lengths up to 4.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [4] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [3] },
    ex1: { name: ["Chỉ một chữ số", "A single digit"], input: [1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, 5)];
  },
  code: [
    ["xây(vị trí i):", "build(position i):"],
    ["    đã đủ n chữ số:   ghi lại chuỗi", "    n digits placed:   record the word"],
    ["    i = 0   hoặc   chữ số trước là 1:   đặt 0,   xây(i + 1)", "    i = 0   or   previous digit is 1:   put 0,   build(i + 1)"],
    ["    luôn được:   đặt 1,   xây(i + 1)", "    always allowed:   put 1,   build(i + 1)"],
  ],

  record([n]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const sm = n <= 5, P = [-1], D = [""], F = [], answer = [], skip = []; const go = (id, w) => { if (w.length === n) { answer.push(w); F.push(id); return; } for (const d of "01") { if (d === "0" && w.endsWith("0")) { continue; } let k = id; if (sm) { k = P.length; P.push(id); D.push(d); } go(k, w + d); } }; go(0, "");
    const path = (v) => { const a = []; while (v >= 0) { a.push(v); v = P[v]; } return a; }, cnt = answer.length;
    push(0, [`Chuỗi 0 và 1 dài ${num(n)}, không có 00`, `Words of ${numE(n)} digit${es(n)} without 00`], ["Liệt kê mọi chuỗi <b>không có hai số 0 cạnh nhau</b>.", "List every word with <b>no two zeros side by side</b>."], {});
    push(0, [`Có ${num(cnt)} chuỗi`, `There are ${numE(cnt)} words`], ["Chuỗi 010 vẫn được, vì số 1 ngăn cách hai số 0.", "010 is fine, since a 1 keeps the zeros apart."], { k: sm ? cnt : 0 });
    push(1, ["Sinh hết rồi lọc?", "Generate all, then filter?"], [`Có <b>2^${n} = ${num(2 ** n)}</b> chuỗi, chỉ ${num(cnt)} chuỗi được giữ. Với n = 18 thì bỏ đi hơn 97%.`, `There are <b>2^${n} = ${numE(2 ** n)}</b> words and only ${numE(cnt)} stay. For n = 18, over 97% are wasted.`], {});
    push(2, ["Kiểm tra ngay khi đặt chữ số", "Check while placing each digit"], ["Số 1 <b>luôn đặt được</b>. Số 0 chỉ đặt được ở <b>đầu chuỗi</b> hoặc <b>ngay sau số 1</b>.", "A 1 <b>always fits</b>. A 0 fits only at <b>the start</b> or <b>right after a 1</b>."], { k: 0, tr: true, hot: [0], lines: [0] });
    if (sm) answer.forEach((w, i) => { const z = w.length > 1 && w.slice(0, -1).includes("0"); push(2, [`Tới lá: ${w}`, `Reached a leaf: ${w}`], z ? ["Sau mỗi số 0 <b>chỉ có một nhánh</b>: số 1.", "After each 0 there is <b>only one branch</b>: a 1."] : ["Không có nhánh cụt: lá nào cũng <b>hợp lệ</b>.", "No dead ends: every leaf is <b>valid</b>."], { k: i + 1, tr: true, hot: path(F[i]), lines: [1, 2, 3] }); }); else push(2, ["Mỗi nhánh đều tới một chuỗi hợp lệ", "Every branch ends in a valid word"], ["Không phải bỏ đi chuỗi nào.", "Nothing is thrown away."], { lines: [1, 2, 3] });
    end([`Có <b>${num(cnt)}</b> chuỗi.`, `<b>${numE(cnt)}</b> words.`], ["Số chuỗi là số Fibonacci, mỗi chuỗi tốn n bước: <b>O(n · F(n + 2))</b>.", "The count is a Fibonacci number, n steps each: <b>O(n · F(n + 2))</b>."], ["Liệt kê có ràng buộc? <b>Cắt nhánh sai ngay khi nó xuất hiện</b>.", "Listing under a rule? <b>Cut a bad branch as soon as it appears</b>."], { k: sm ? cnt : 0, lines: [1] });
    return { answer, steps, n, sm, P, D, F, words: sm ? answer : [], cnt };
  },

  draw(st, g, { n, sm, P, D, F, words, cnt }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const tree = (k, par, f = () => "", o = {}) => { const n = par.length, r = o.r || 16, kids = par.map(() => []), dep = Array(n).fill(0), px = Array(n), root = par.findIndex((p) => p < 0); par.forEach((p, i) => { if (p >= 0) kids[p].push(i); }); let leaf = 0; const go = (u, d) => { dep[u] = d; if (!kids[u].length) px[u] = leaf++; else { kids[u].forEach((v) => go(v, d + 1)); px[u] = (px[kids[u][0]] + px[kids[u].at(-1)]) / 2; } }; go(root, 0); const ww = Math.min(o.w || W - 10, leaf * (o.gap || 64)), dy = o.dy || 54, X = (i) => (o.x || W / 2) - ww / 2 + (px[i] + .5) * ww / leaf, y0 = y + r + 3, Y = (i) => y0 + dep[i] * dy; par.forEach((p, i) => { if (p >= 0) { const s = look(o.e ? o.e(i) : ""); g.line(k + "e" + i, X(p), Y(p), X(i), Y(i), { c: s.c, w: s.on ? 4 : 2, dim: s.dim, dash: s.dash }); } }); par.forEach((p, i) => { g.box(k + i, X(i), Y(i), 2 * r, 2 * r, { t: o.t ? o.t(i) : i, size: o.size || 15, bold: true, r, ...look(f(i)) }); const s = o.sub && o.sub(i); if (s || s === 0) g.box(k + "s" + i, X(i), Y(i) + r + 11, String(g.t(s)).length * 7.6 + 8, 18, { t: s, size: 13, bold: true, r: 5, layer: 2, edge: 0, ink: o.subc || "ink" }); }); y = y0 + Math.max(...dep) * dy + r + (o.sub ? 22 : 8); return { X, Y, kids, dep }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(cây quá lớn để vẽ)", "(tree too large to draw)"]); else { const H = new Set(st.hot || []), last = st.k ? F[st.k - 1] : 0, L = new Set(F); tree("t", P, (v) => { const seen = st.tr ? v <= last : true; return !seen ? "-" : (v === 0 ? "soft" : D[v] === "0" ? "g1" : "g0") + (H.has(v) ? "!" : ""); }, { t: (v) => (v ? D[v] : "●"), r: n === 5 ? 9.5 : 14, dy: 44, e: (v) => (H.has(v) ? "g2!" : "") }); if (st.k) chips("w", words.slice(0, st.k), (_, i) => (st.tr && i === st.k - 1 ? "g2!" : "g2"), { size: n === 5 ? 12 : 13 }); }
    if (st.done) ans([`${cnt} chuỗi`, `${cnt} words`]);
    g.text("floor", 0, y, "");
  },
};
