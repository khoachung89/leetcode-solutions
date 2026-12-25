const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3428, Maximum and Minimum Sums of at Most Size K Subsequences. Do not list the subsequences; ask each number how often it is the largest and how often the smallest. After sorting, that is just choosing a few companions from its left or from its right. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[7, 2, 9, 4, 5], 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3], 2] },
    ex1: { name: ["Chỉ dãy một số", "Singles only"], input: [[5, 0, 6], 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(4, 7); return [arr(n, () => r(0, 12)), r(1, Math.min(4, n))];
  },
  code: [
    ["sắp xếp mảng", "sort the array"],
    ["cách(c) = C(c, 0) + C(c, 1) + … + C(c, k − 1)     (chọn thêm nhiều nhất k − 1 trong c số)", "ways(c) = C(c, 0) + C(c, 1) + … + C(c, k − 1)     (pick at most k − 1 of c companions)"],
    ["với mỗi vị trí i:", "for each position i:"],
    ["    là số lớn nhất:   cách(i) dãy          (bạn đồng hành ở bên trái)", "    as the largest:   ways(i) subsequences          (companions on the left)"],
    ["    là số nhỏ nhất:   cách(n − 1 − i) dãy     (bạn đồng hành ở bên phải)", "    as the smallest:   ways(n − 1 − i) subsequences     (companions on the right)"],
    ["    đáp án += a[i] · (tổng hai số cách)     mod 10⁹ + 7", "    answer += a[i] · (both counts together)     mod 10⁹ + 7"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, Q = 1000000007n, a = [...A].sort((x, z) => x - z), W = []; let row = Array(k).fill(0n); row[0] = 1n; for (let c = 0; c < n; c++) { if (c) for (let j = k - 1; j; j--) row[j] = (row[j] + row[j - 1]) % Q; let s = 0n; row.forEach((v) => (s += v)); W.push(s % Q); } let tot = 0n; const T = [], sm = n <= 8, cb = (c, j) => { let v = 1; for (let i = 0; i < j; i++) v = v * (c - i) / (i + 1); return v; }, tm = (c, f) => Array.from({ length: Math.min(c, k - 1) + 1 }, (_, j) => f(cb(c, j))).join(" + "); a.forEach((x, i) => { const w1 = W[i], w2 = W[n - 1 - i], ct = BigInt(x) * (w1 + w2) % Q; tot = (tot + ct) % Q; if (sm) T.push({ i, x, w1: Number(w1), w2: Number(w2), ct: Number(ct), tot: Number(tot) }); }); const answer = Number(tot); const cs = sm ? Array.from({ length: k }, (_, j) => cb(n, j + 1)).reduce((p, v) => p + v, 0) : 0;
    push(0, [`Mọi dãy con có tối đa ${num(k)} số`, `Every subsequence of at most ${numE(k)} number${es(k)}`], ["Với mỗi dãy, cộng <b>số lớn nhất và số nhỏ nhất</b> của nó. Tính tổng tất cả.", "For each, add <b>its largest and its smallest</b>. Sum over all of them."], { raw: true });
    push(0, [`Tổng: ${num(answer)}`, `Total: ${numE(answer)}`], sm ? [`Có ${num(cs)} dãy con. Dãy một số được cộng <b>hai lần</b> số đó.`, `There ${cs === 1 ? "is" : "are"} ${numE(cs)} subsequence${es(cs)}. A single number counts <b>twice</b>.`] : ["Lấy dư cho 10⁹ + 7.", "Taken modulo 10⁹ + 7."], { raw: true });
    push(1, ["Liệt kê mọi dãy con?", "List every subsequence?"], ["Với n = 100.000 và k = 70, số dãy là <b>khổng lồ</b>.", "For n = 100,000 and k = 70 the count is <b>astronomical</b>."], { raw: true });
    push(1, ["Phải giữ đúng thứ tự trong mảng?", "Must the array order be kept?"], ["Không. Lớn nhất và nhỏ nhất <b>không phụ thuộc vị trí</b>, nên cứ sắp xếp.", "No. Largest and smallest <b>do not depend on position</b>, so sort."], { raw: true });
    push(2, ["Hỏi ngược từng số", "Ask each number instead"], ["Nó là <b>lớn nhất</b> trong bao nhiêu dãy, và <b>nhỏ nhất</b> trong bao nhiêu dãy?", "In how many is it <b>the largest</b>, and in how many <b>the smallest</b>?"], { u: 0, lines: [0, 1] });
    T.forEach((t) => push(2, [`Số ${num(t.x)}: góp ${num(t.ct)}`, `Number ${numE(t.x)}: gives ${numE(t.ct)}`], [`Lớn nhất: chọn thêm từ ${num(t.i)} số bên trái, <b>${tm(t.i, num)}${t.i && k > 1 ? " = " + num(t.w1) : ""}</b> cách. Nhỏ nhất: <b>${num(t.w2)}</b> cách.`, `Largest: companions from ${numE(t.i)} on the left, <b>${tm(t.i, numE)}${t.i && k > 1 ? " = " + numE(t.w1) : ""}</b> way${es(t.w1)}. Smallest: <b>${numE(t.w2)}</b>.`], { u: t.i + 1, cur: t.i, tot: t.tot, lines: [2, 3, 4, 5] })); if (!sm) push(2, ["Cộng phần góp của từng số", "Add up every number's share"], ["Số cách được tính trước cho mọi c.", "The counts are prepared for every c."], { lines: [2, 3, 4, 5] });
    end([`Tổng: <b>${num(answer)}</b>.`, `Total: <b>${numE(answer)}</b>.`], ["Mỗi số cộng k hệ số tổ hợp: <b>O(n · k)</b>.", "Each number adds k binomials: <b>O(n · k)</b>."], ["Tổng trên <b>quá nhiều tập</b>? Hỏi mỗi phần tử đóng góp bao nhiêu lần.", "A sum over <b>far too many sets</b>? Ask how often each element contributes."], { u: 99, lines: [5] });
    return { answer, steps, A, a, k, n, sm, T };
  },

  draw(st, g, { A, a, k, n, sm, T, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá dài để vẽ)", "(array too long to draw)"]); else { const u = st.u || 0, cu = st.cur, sh = (f) => T.map((t) => (t.i < u ? f(t) : "")); table("t", [st.raw ? A : a, sh((t) => t.w1), sh((t) => t.w2), sh((t) => t.ct)], (v, i, j) => { if (!i) return cu == null ? (st.raw ? "" : "g3") : j === cu ? "g3#" : j < cu ? "g0" : "g1"; if (v === "") return "~"; return ["", "g0", "g1", "g2"][i] + (j === cu ? "!" : cu != null ? "-" : ""); }, { side: [st.raw ? "nums" : ["đã xếp", "sorted"], ["lớn nhất", "largest"], ["nhỏ nhất", "smallest"], ["góp", "gives"]], sw: 66, max: 48, h: 34, size: 16 });
    note("n", cu != null ? ["xanh: bạn khi nó lớn nhất; cam: khi nhỏ nhất", "blue: companions as largest; orange: as smallest"] : ["mỗi cột là một số", "each column is one number"], { size: 13 }); if (st.tot != null && !st.done) chips("z", [[`tổng: ${st.tot}`, `total: ${st.tot}`]], () => "g4"); }
    if (st.done) ans([`${answer}`, `${answer}`]);
    g.text("floor", 0, y, "");
  },
};
