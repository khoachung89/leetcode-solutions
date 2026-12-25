const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3871, Count Commas in Range II. Count comma by comma instead of number by number: the k-th comma appears in every number from 1000ᵏ on, so there are at most five simple subtractions. Viewers play, pause, step or scrub, switch language, change speed and try random limits.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [45678901] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [1002] },
    ex1: { name: ["Chưa có dấu phẩy nào", "No comma yet"], input: [998] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [Math.floor(10 ** (r(0, 150) / 10)) + r(0, 9)];
  },
  code: [
    ["tổng = 0,   mốc = 1000", "total = 0,   mark = 1000"],
    ["khi mốc ≤ n:", "while mark ≤ n:"],
    ["    tổng += n − mốc + 1          (các số có dấu phẩy này)", "    total += n − mark + 1          (numbers having this comma)"],
    ["    mốc = mốc × 1000", "    mark = mark × 1000"],
    ["return tổng", "return total"],
  ],

  record([n]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const cm = (v) => String(v).replace(/\B(?=(\d{3})+$)/g, ","), T = []; let s = 0; for (let t = 1000, k = 1; t <= n; t *= 1000, k++) { s += n - t + 1; T.push({ k, t, c: n - t + 1, s }); } const answer = s, own = T.length;
    push(0, ["Viết số có dấu phẩy", "Write numbers with commas"], [`Viết mọi số từ 1 tới n, cứ ba chữ số một dấu phẩy. Riêng số ${cm(n)} có <b>${own}</b> dấu.`, `Write every number from 1 to n with a comma every three digits. ${cm(n)} itself has <b>${own}</b>.`], { k: 0 });
    push(0, ["Tổng cộng bao nhiêu dấu phẩy?", "How many commas in total?"], [`Đáp án: <b>${num(answer)}</b>.`, `The answer: <b>${numE(answer)}</b>.`], { k: 0 });
    push(1, ["Đếm từng số một?", "Count number by number?"], ["n có thể tới <b>10¹⁵</b>: hàng triệu tỉ bước là quá nhiều.", "n may reach <b>10¹⁵</b>: a million billion steps is far too many."], { k: 0 });
    push(1, ["Chỉ đếm số từ 1000 trở lên?", "Just count numbers from 1000 on?"], ["Chưa đủ. Số từ 1 triệu trở lên có <b>hai dấu phẩy</b>, từ 1 tỉ có ba.", "Not enough. Numbers from a million on have <b>two commas</b>, from a billion on three."], { k: 0 });
    push(2, ["Đếm theo từng dấu phẩy", "Count comma by comma"], ["Dấu phẩy thứ nhất (tính từ phải) có trong mọi số từ <b>1000</b>. Dấu thứ hai có trong mọi số từ <b>1000²</b>, và cứ thế.", "The first comma (from the right) is in every number from <b>1000</b>. The second is in every number from <b>1000²</b>, and so on."], { k: 0, lines: [0] });
    T.forEach((l) => push(2, [`Dấu phẩy thứ ${l.k}: ${num(l.c)} số`, `Comma ${l.k}: ${numE(l.c)} number${es(l.c)}`], [`Có trong mọi số từ ${num(l.t)} tới n: ${num(n)} − ${num(l.t)} + 1. Tổng là <b>${num(l.s)}</b>.`, `In every number from ${numE(l.t)} to n: ${numE(n)} − ${numE(l.t)} + 1. The total is <b>${numE(l.s)}</b>.`], { k: l.k, now: l.k, lines: [1, 2, 3] }));
    push(2, [`Mốc tiếp theo lớn hơn n`, "The next mark is beyond n"], [`${own ? `Mốc 1000${own > 0 ? ["", "²", "³", "⁴", "⁵", "⁶"][own] : ""}` : "Mốc 1000"} vượt quá n: <b>dừng</b>.`, `${own ? `1000${["", "²", "³", "⁴", "⁵", "⁶"][own]}` : "1000"} is more than n: <b>stop</b>.`], { k: own, lines: [1] });
    end([`Tổng cộng <b>${num(answer)}</b> dấu phẩy.`, `<b>${numE(answer)}</b> comma${es(answer)} in total.`], ["Nhiều nhất <b>5 vòng lặp</b> với n = 10¹⁵.", "At most <b>5 rounds</b> for n = 10¹⁵."], ["Đếm theo từng số khó? Đổi lại: với mỗi dấu phẩy, <b>có bao nhiêu số chứa nó</b>.", "Hard to count per number? Swap it: for each comma, <b>how many numbers contain it</b>."], { k: own, lines: [4] });
    return { answer, steps, n, T, txt: cm(n), a: num(answer), aE: numE(answer), F: T.map((l) => [num(l.c), numE(l.c)]) };
  },

  draw(st, g, { n, T, txt, a, aE, F }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    let c = 0; const tot = (txt.match(/,/g) || []).length, id = [...txt].map((ch) => (ch === "," ? tot - c++ : 0));
    note("nn", ["số n, viết có dấu phẩy", "the number n with commas"], { size: 13 }); cells("n", [...txt], (v, i) => (v === "," ? (id[i] === st.now ? "g1#" : id[i] <= st.k ? "g1!" : "g1") : ""), { max: 30, h: 36, idx: false });
    const lg = Math.max(3, Math.log10(n)), x0 = W / 2 - Math.min(W - 44, 480) / 2, w = Math.min(W - 44, 480), X = (v) => x0 + w * Math.log10(Math.max(1, v)) / (lg + .15), y0 = y + 34; note("ax", ["các số từ 1 tới n (mỗi khoảng gấp 1000 lần)", "from 1 to n (each span is ×1000)"], { size: 13 }); y = y0;
    g.box("line", (x0 + X(n)) / 2, y0, Math.max(6, X(n) - x0), 6, { c: "soft", fill: "solid", r: 3 }); g.text("t0", x0, y0 + 16, "1", { size: 13 }); T.forEach((l) => g.text("t" + l.k, X(l.t), y0 + 16, ["", "10³", "10⁶", "10⁹", "10¹²", "10¹⁵"][l.k], { size: 13 })); g.text("tn", X(n) + 10, y0 - 1, "n", { size: 14, bold: true }); y = y0 + 34;
    T.forEach((l, i) => { const on = l.k <= st.k, a = X(l.t), b = Math.max(a + 8, X(n)); if (!on) return; g.box("b" + l.k, (a + b) / 2, y + 10, b - a, 20, { c: "g1", fill: l.k === st.now ? "solid" : "tint", r: 4 }); y += 25; });
    if (st.k) { y += 4; chips("f", F.slice(0, st.k), (v, i) => (i + 1 === st.now ? "g1!" : "g1"), { size: 14 }); } if (st.done) ans([`đáp án ${a}`, `answer ${aE}`]);
    g.text("floor", 0, y, "");
  },
};
