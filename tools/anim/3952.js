const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3952, Maximum Total Value of Covered Indices. A block of neighbouring tokens can cover every cell from one place to its left up to its end, except exactly one, so each block simply leaves its cheapest cell empty. Viewers play, pause, step or scrub, switch language, change speed and try random tokens.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[6, 4, 8, 2, 5, 9, 3], "0011010"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[9, 2, 6, 1], "0101"] },
    ex1: { name: ["Khối đứng ở đầu mảng", "A block at the very start"], input: [[3, 8, 2, 9], "1101"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 9); return [arr(n, () => r(1, 12)), arr(n, () => "0011"[r(0, 3)]).join("")];
  },
  code: [
    ["tổng = 0", "total = 0"],
    ["với mỗi khối thẻ liền nhau i..j:", "for each block of neighbouring tokens i..j:"],
    ["    nếu i = 0:   tổng += tổng(nums[0..j])        (không lùi được)", "    if i = 0:   total += sum(nums[0..j])        (cannot step left)"],
    ["    ngược lại:   tổng += tổng(nums[i−1..j]) − min(nums[i−1..j])", "    otherwise:   total += sum(nums[i−1..j]) − min(nums[i−1..j])"],
    ["return tổng", "return total"],
  ],

  record([A, S]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, B = []; let tot = 0; for (let i = 0; i < n;) { if (S[i] !== "1") { i++; continue; } let j = i; while (S[j + 1] === "1") j++; const lo = i ? i - 1 : 0, w = A.slice(lo, j + 1), sum = w.reduce((s, v) => s + v, 0), mn = i ? Math.min(...w) : 0, p = i ? lo + w.lastIndexOf(mn) : -1; tot += sum - mn; B.push({ i, j, lo, sum, mn, p, add: sum - mn, tot }); i = j + 1; }
    const answer = tot, stay = [...S].reduce((s, c, i) => s + (c === "1" ? A[i] : 0), 0), greedy = (() => { const at = new Set(); [...S].forEach((c, i) => { if (c === "1") at.add(i && A[i - 1] > A[i] ? i - 1 : i); }); return [...at].reduce((s, i) => s + A[i], 0); })(), T = [...S].filter((c) => c === "1").length;
    push(0, ["Thẻ được lùi sang trái một ô", "Tokens may step left once"], [`Có <b>${T}</b> thẻ. Mỗi thẻ đứng yên hoặc lùi một ô. Tổng là giá trị các ô có thẻ, mỗi ô tính <b>một lần</b>.`, `There ${T === 1 ? "is" : "are"} <b>${T}</b> token${es(T)}. Each stays or steps left once. The total adds the values under tokens, each cell <b>once</b>.`], {});
    push(0, ["Tổng lớn nhất", "The largest total"], [`Đứng yên hết thì được ${num(stay)}. Lớn nhất có thể là <b>${num(answer)}</b>.`, `Staying put gives ${numE(stay)}. The best possible is <b>${numE(answer)}</b>.`], { mv: B.length });
    push(1, ["Mỗi thẻ tự chọn ô lớn hơn?", "Each token takes its better cell?"], greedy < answer ? [`Hai thẻ có thể <b>đứng chung một ô</b>, chỉ được tính một lần: vậy chỉ được ${num(greedy)}, kém ${num(answer)}.`, `Two tokens may <b>land on one cell</b>, which counts once: that gives only ${numE(greedy)}, short of ${numE(answer)}.`] : ["Ở đây tình cờ đúng, nhưng hai thẻ có thể <b>đứng chung một ô</b> và chỉ được tính một lần.", "It works here by luck, but two tokens may <b>land on one cell</b>, which counts only once."], {});
    push(1, ["Thử mọi lựa chọn?", "Try every choice?"], ["Mỗi thẻ hai lựa chọn: 100.000 thẻ là <b>2¹⁰⁰⁰⁰⁰</b> cách.", "Two choices per token: 100,000 tokens make <b>2¹⁰⁰⁰⁰⁰</b> ways."], {});
    push(2, ["Gom thẻ liền nhau thành khối", "Group neighbouring tokens"], [B.length ? `Có <b>${B.length}</b> khối. Giữa hai khối luôn có ô trống, nên vùng chúng với tới <b>không chạm nhau</b>: tính riêng từng khối.` : "Không có thẻ nào, nên tổng là <b>0</b>.", B.length ? `There ${B.length === 1 ? "is" : "are"} <b>${B.length}</b> block${es(B.length)}. An empty cell separates blocks, so their reaches <b>never meet</b>: solve each alone.` : "There are no tokens, so the total is <b>0</b>."], { blk: true, lines: [0, 1] });
    if (B.length) push(2, ["k thẻ, k + 1 ô: bỏ đúng một ô", "k tokens, k + 1 cells: skip exactly one"], ["Ô bị bỏ là ô nào cũng được: thẻ bên trái nó <b>lùi hết</b>, thẻ bên phải <b>đứng yên</b>. Vậy bỏ ô rẻ nhất.", "Any cell can be the empty one: tokens left of it <b>all step back</b>, those right of it <b>stay</b>. So skip the cheapest."], { blk: true, lines: [3] });
    B.slice(0, 5).forEach((b, q) => { push(2, [`Khối ${b.i === b.j ? `ở ô ${b.i}` : `${b.i} đến ${b.j}`}: với tới đâu?`, `Block ${b.i === b.j ? `at ${b.i}` : `${b.i} to ${b.j}`}: what can it reach?`], b.i ? [`Các ô ${b.lo} đến ${b.j}: ${A.slice(b.lo, b.j + 1).join(", ")}. Rẻ nhất là <b>${num(b.mn)}</b>.`, `Cells ${b.lo} to ${b.j}: ${A.slice(b.lo, b.j + 1).join(", ")}. The cheapest is <b>${numE(b.mn)}</b>.`] : ["Khối đứng ở đầu mảng nên <b>không lùi được</b>, phủ đúng các ô của mình.", "This block is at the very start, so it <b>cannot step left</b> and keeps its own cells."], { mv: q, cur: q, lines: [1] }); push(2, [`Khối này thêm ${num(b.add)}`, `This block adds ${numE(b.add)}`], [`${num(b.sum)}${b.i ? ` − ${num(b.mn)} = ${num(b.add)}` : ""}. Tổng <b>${num(b.tot)}</b>.`, `${numE(b.sum)}${b.i ? ` − ${numE(b.mn)} = ${numE(b.add)}` : ""}. Total <b>${numE(b.tot)}</b>.`], { mv: q + 1, cur: q, tot: b.tot, lines: [b.i ? 3 : 2] }); });
    end([`Tổng lớn nhất là <b>${num(answer)}</b>.`, `The largest total is <b>${numE(answer)}</b>.`], ["Mỗi ô thuộc <b>nhiều nhất một</b> vùng: O(n).", "Each cell lies in <b>at most one</b> reach: O(n)."], ["Tách bài thành những khối <b>không ảnh hưởng nhau</b>, rồi giải từng khối.", "Split the problem into parts that <b>do not affect each other</b>, then solve each."], { mv: B.length, lines: [4] });
    return { answer, steps, A, S, B, n };
  },

  draw(st, g, { A, S, B, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const pos = [...S].map((c, i) => (c === "1" ? i : -1)), done = (i) => B.slice(0, st.mv || 0).find((b) => i >= b.i && i <= b.j), at = pos.map((i) => { if (i < 0) return -1; const b = done(i); return b && b.p >= 0 && i <= b.p ? i - 1 : i; }), cov = new Set(at.filter((x, i) => x >= 0 && done(i))), top = y + 46; y = top;
    const b = st.cur !== undefined ? B[st.cur] : null, c = cells("a", A, (v, i) => { const q = B.findIndex((e) => i >= e.lo && i <= e.j); if (cov.has(i)) return "g2" + (b && i >= b.lo && i <= b.j ? "!" : ""); if (b && i >= b.lo && i <= b.j) return i === b.p ? "red!" : "g0!"; if (st.blk && q >= 0) return "g" + (q % 2 ? 3 : 0); return ""; }, { max: 52 });
    pos.forEach((i, q) => { if (i < 0) return; const x = c.X(at[q]); g.box("k" + q, x, top - 20, 22, 22, { r: 11, c: "g1", fill: "solid" }); if (at[q] !== i) g.line("m" + q, c.X(i), top - 38, x + 2, top - 38, { c: "g1", w: 2.5, arrow: true }); });
    note("n", ["chấm cam: thẻ; xanh lá: ô được tính", "orange dots: tokens; green: cells counted"], { size: 13 }); if (b && b.p >= 0) note("r", ["đỏ: ô rẻ nhất, để trống", "red: the cheapest cell, left empty"], { size: 13 });
    if (st.tot !== undefined) chips("t", [[`tổng ${st.tot}`, `total ${st.tot}`]], () => (st.tot === answer ? "g2" : "")); if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
