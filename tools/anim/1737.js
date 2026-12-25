const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1737, Change Minimum Characters to Satisfy One of Three Conditions. Positions do not matter, only how often each letter occurs. One string below the other means a cut between two letters, and there are only 25 cuts to try, plus making everything one letter. Viewers play, pause, step or scrub, switch language, change speed and try random pairs of strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["abcab", "cbdc"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["aba", "caa"] },
    ex1: { name: ["Đã đúng sẵn", "Already fine"], input: ["a", "b"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 7), () => "abcdxz"[r(0, r(0, 5) ? 3 : 5)]).join(""), arr(r(1, 7), () => "abcdxz"[r(0, r(0, 5) ? 3 : 5)]).join("")];
  },
  code: [
    ["đếm số lần mỗi chữ trong a và trong b", "count each letter in a and in b"],
    ["tốt nhất = tổng độ dài − số lần của chữ nhiều nhất          (cả hai thành một chữ)", "best = total length − count of the most frequent letter          (all one letter)"],
    ["với mỗi vạch cắt sau chữ i     (từ a tới y):", "for each cut after letter i     (a to y):"],
    ["    a bên trái, b bên phải:     phí = số chữ a sau vạch + số chữ b trước vạch", "    a left, b right:     cost = a's letters past the cut + b's before it"],
    ["    ngược lại:     phí = số chữ b sau vạch + số chữ a trước vạch", "    the other way:     cost = b's letters past the cut + a's before it"],
    ["    tốt nhất = nhỏ nhất trong ba số", "    best = smallest of the three"],
    ["trả về tốt nhất", "return best"],
  ],

  record([a, b]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const ct = (s) => { const c = Array(26).fill(0); for (const x of s) c[x.charCodeAt(0) - 97]++; return c; }, A = ct(a), B = ct(b), m = a.length, n = b.length; let mc = 0; for (let c = 1; c < 26; c++) if (A[c] + B[c] > A[mc] + B[mc]) mc = c; const c3 = m + n - A[mc] - B[mc]; let answer = c3, pa = 0, pb = 0, win = { all: mc }; const Q = [], used = A.map((v, i) => (v + B[i] ? i : -1)).filter((i) => i >= 0), mn = used[0], mx = used[used.length - 1], L0 = mx === 25 && mn > 0 ? mn - 1 : mn, R0 = Math.min(25, mx + 1), sm = R0 - L0 <= 8 && Math.max(...A, ...B) <= 6; for (let i = 0; i < 25; i++) { pa += A[i]; pb += B[i]; const x = m - pa + pb, z = n - pb + pa; let up = false; if (x < answer) { answer = x; win = { cut: i, side: 0 }; up = true; } if (z < answer) { answer = z; win = { cut: i, side: 1 }; up = true; } if (sm && i >= L0 && i < R0) Q.push({ i, x, z, up, best: answer }); } const ch = (i) => String.fromCharCode(97 + i); const cnt = (C, f) => C.reduce((s, v, i) => s + (f(i) ? v : 0), 0), mi = (C) => C.findIndex((v) => v), ma = (C) => 25 - C.slice().reverse().findIndex((v) => v); const one = Math.min(mi(B) > 0 ? cnt(A, (i) => i >= mi(B)) : 99999999, ma(A) < 25 ? cnt(B, (i) => i <= ma(A)) : 99999999, mi(A) > 0 ? cnt(B, (i) => i >= mi(A)) : 99999999, ma(B) < 25 ? cnt(A, (i) => i <= ma(B)) : 99999999, c3);
    push(0, ["Đổi ít chữ nhất để đạt một trong ba điều", "Fewest changes to reach one of three goals"], ["Mỗi lượt đổi một chữ. Đích: mọi chữ của <b>a nhỏ hơn</b> mọi chữ của b, hoặc <b>ngược lại</b>, hoặc cả hai chỉ gồm <b>một chữ chung</b>.", "One move changes one letter. Goals: every letter of <b>a below</b> every letter of b, or <b>the reverse</b>, or both made of <b>one shared letter</b>."], {});
    push(0, [`Ít nhất ${num(answer)} lượt`, `At least ${numE(answer)} move${es(answer)}`], win.all != null ? [`Đưa hết về chữ “${ch(win.all)}”.`, `Turn everything into “${ch(win.all)}”.`] : [`Cắt sau chữ “${ch(win.cut)}”: ${win.side ? "b ở trước, a ở sau" : "a ở trước, b ở sau"}.`, `Cut after “${ch(win.cut)}”: ${win.side ? "b before, a after" : "a before, b after"}.`], { w: win });
    push(1, ["Chỉ sửa một trong hai chuỗi?", "Change only one of the strings?"], one > answer ? [`Vậy tốn ít nhất <b>${num(one)}</b> lượt. Sửa <b>cả hai</b> quanh một vạch cắt chỉ tốn ${num(answer)}.`, `That needs at least <b>${numE(one)}</b>. Changing <b>both</b> around one cut takes only ${numE(answer)}.`] : ["Ở đây thì đủ, nhưng nhiều khi sửa <b>cả hai</b> quanh một vạch cắt lại rẻ hơn.", "Enough here, but often changing <b>both</b> around one cut is cheaper."], {});
    push(2, ["Chỉ số lần xuất hiện là quan trọng", "Only the counts matter"], ["Điều kiện nào cũng chỉ nói về <b>tập chữ cái</b>, không về vị trí. Trên: chữ của a. Dưới: chữ của b.", "Every goal speaks only of <b>which letters</b> occur, not where. Top: letters of a. Bottom: letters of b."], { lines: [0] });
    push(2, [`Tất cả thành “${ch(mc)}”: ${num(c3)}`, `Everything “${ch(mc)}”: ${numE(c3)}`], [`Chữ “${ch(mc)}” có nhiều nhất, ${num(A[mc] + B[mc])} lần. Đổi phần còn lại.`, `“${ch(mc)}” is the most frequent, ${numE(A[mc] + B[mc])} time${es(A[mc] + B[mc])}. Change the rest.`], { w: { all: mc }, best: c3, lines: [1] });
    if (sm) Q.forEach((q) => push(2, [`Cắt sau “${ch(q.i)}”: ${q.x} hoặc ${q.z}`, `Cut after “${ch(q.i)}”: ${q.x} or ${q.z}`], [`a trước b tốn <b>${q.x}</b>, b trước a tốn <b>${q.z}</b>.${q.up ? " Tốt hơn trước." : ""} Ô đỏ là chữ phải đổi.`, `a before b costs <b>${q.x}</b>, b before a costs <b>${q.z}</b>.${q.up ? " Better than before." : ""} Red letters must change.`], { w: { cut: q.i, side: q.x <= q.z ? 0 : 1 }, best: q.best, lines: [2, 3, 4, 5] })); else push(2, ["Thử 25 vạch cắt", "Try the 25 cuts"], ["Dời vạch thì chỉ cộng thêm số chữ vừa đi qua.", "Moving the cut just adds the letters passed."], { lines: [2, 3, 4, 5] });
    end([`Ít nhất <b>${num(answer)}</b> lượt đổi.`, `At least <b>${numE(answer)}</b> change${es(answer)}.`], ["Đếm một lượt rồi 25 vạch: <b>O(m + n)</b>.", "One count, then 25 cuts: <b>O(m + n)</b>."], ["“Mọi cái này nhỏ hơn mọi cái kia” nghĩa là <b>có một vạch cắt</b>. Thử từng vạch.", "“All of these below all of those” means <b>there is a cut</b>. Try each one."], { w: win, lines: [6] });
    return { answer, steps, A: sm ? A : [], B: sm ? B : [], L0, R0, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, B, L0, R0, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(các chữ cái cách nhau quá xa để vẽ)", "(letters too spread out to draw)"]); else { const N = R0 - L0 + 1, sw = 36, u = Math.min(46, (W - sw - 12) / N), ha = Math.max(1, ...A), hb = Math.max(1, ...B), d = Math.min(24, 170 / (ha + hb)), x0 = (W - sw - u * N) / 2 + sw, X = (i) => x0 + (i - L0 + 0.5) * u, ym = y + 8 + ha * d + 14, w = st.w || {}; g.text("la", 24, ym - 14 - (ha * d) / 2, "a", { size: 18, bold: true, c: "g0" }); g.text("lb", 24, ym + 14 + (hb * d) / 2, "b", { size: 18, bold: true, c: "g3" }); for (let i = L0; i <= R0; i++) { const ba = w.all != null ? i !== w.all : w.cut != null && (w.side ? i <= w.cut : i > w.cut), bb = w.all != null ? i !== w.all : w.cut != null && (w.side ? i > w.cut : i <= w.cut); for (let q = 0; q < A[i]; q++) g.box(`a${i}_${q}`, X(i), ym - 14 - (q + 0.5) * d, u - 8, d - 3, { t: "", r: 4, c: ba ? "red" : "g0", fill: ba ? "solid" : "tint" }); for (let q = 0; q < B[i]; q++) g.box(`b${i}_${q}`, X(i), ym + 14 + (q + 0.5) * d, u - 8, d - 3, { t: "", r: 4, c: bb ? "red" : "g3", fill: bb ? "solid" : "tint" }); g.text("c" + i, X(i), ym, String.fromCharCode(97 + i), { size: 17, bold: true, c: w.all === i ? "g2" : A[i] + B[i] ? "ink" : "soft" }); } if (w.cut != null) { const xc = X(w.cut) + u / 2; g.line("cut", xc, ym - 14 - ha * d, xc, ym + 14 + hb * d, { c: "g1", w: 3, dash: true, layer: 2 }); } y = ym + 14 + hb * d + 14; if (st.best != null) chips("s", [[`tốt nhất: ${st.best}`, `best: ${st.best}`]], () => "g2", { size: 14, h: 27 }); }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
