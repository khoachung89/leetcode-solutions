const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2348, Number of Zero-Filled Subarrays. Ask how many all-zero pieces end at each position. It is simply the length of the run of zeros up to there, so add that number at every step. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays with runs of zeros.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[0, 0, 3, 0, 0, 0, 5]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 3, 0, 0, 2, 0, 0, 4]] },
    ex1: { name: ["Không có số 0", "No zero at all"], input: [[2, 10, 2019]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 9), () => (r(0, 2) ? 0 : r(-5, 9)))];
  },
  code: [
    ["tổng = 0,     dãy = 0", "total = 0,     run = 0"],
    ["với mỗi số x:", "for each number x:"],
    ["    x = 0:   dãy += 1;     không thì dãy = 0", "    x = 0:   run += 1;     otherwise run = 0"],
    ["    tổng += dãy          (số đoạn toàn 0 kết thúc ở đây)", "    total += run          (all-zero pieces ending here)"],
    ["trả về tổng", "return total"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 11 && A.every((v) => Math.abs(v) < 1e5), T = [], Rr = []; let run = 0, t = 0; A.forEach((x, i) => { run = x === 0 ? run + 1 : 0; t += run; Rr.push(run); if (sm) T.push({ i, run, t, x }); }); const answer = t, L = []; for (let i = 0; i < n; i++) if (Rr[i] && !Rr[i + 1]) L.push(Rr[i]);
    push(0, ["Đếm các đoạn toàn số 0", "Count the pieces made of zeros"], ["Đoạn là các số <b>đứng liền nhau</b>. Đoạn chỉ có một số 0 cũng tính.", "A piece is a stretch of <b>neighbouring</b> numbers. A single 0 counts too."], {});
    push(0, [`Có ${num(answer)} đoạn`, `${numE(answer)} piece${es(answer)}`], L.length ? L.length <= 5 ? [`Các cụm số 0 dài: <b>${L.map((x) => num(x)).join(", ")}</b>.`, `Runs of zeros have length <b>${L.map((x) => numE(x)).join(", ")}</b>.`] : ["Mỗi cụm số 0 cho nhiều đoạn.", "Every run of zeros gives many pieces."] : ["Không có số 0 nào.", "There is no zero."], { gr: true });
    push(1, ["Thử mọi đoạn?", "Try every piece?"], [`Có ${num((n * (n + 1)) / 2)} đoạn ở đây. Với 100.000 số thì <b>5 tỉ</b> đoạn.`, `Here there are ${numE((n * (n + 1)) / 2)}. With 100,000 numbers there are <b>5 billion</b>.`], {});
    push(2, ["Đếm theo chỗ kết thúc", "Count by where they end"], ["Đoạn nào cũng kết thúc ở đúng <b>một vị trí</b>. Hỏi: có mấy đoạn toàn 0 kết thúc ở đây?", "Every piece ends at exactly <b>one place</b>. Ask: how many all-zero pieces end here?"], { k: 0, t: 0, lines: [0] });
    if (sm) T.forEach((q) => push(2, q.x === 0 ? [`Vị trí ${q.i}: thêm ${q.run} đoạn`, `Position ${q.i}: ${q.run} more`] : [`Vị trí ${q.i}: số ${String(q.x).replace("-", "−")}, cắt đứt`, `Position ${q.i}: ${String(q.x).replace("-", "−")} breaks the run`], q.x === 0 ? [`Dãy số 0 tới đây dài ${q.run}, nên có <b>${q.run}</b> chỗ bắt đầu. Tổng ${q.t}.`, `The run of zeros is ${q.run} long, so there ${q.run === 1 ? "is" : "are"} <b>${q.run}</b> starting point${es(q.run)}. Total ${q.t}.`] : [`Không đoạn nào kết thúc ở đây. Tổng vẫn ${q.t}.`, `No piece ends here. The total stays ${q.t}.`], { i: q.i, k: q.i + 1, run: q.run, t: q.t, lines: q.x === 0 ? [1, 2, 3] : [1, 2] })); else push(2, ["Đi một lượt từ trái sang", "One pass from the left"], ["Gặp 0 thì dãy dài thêm 1, gặp số khác thì về 0.", "A 0 makes the run longer; anything else resets it."], { lines: [1, 2, 3] });
    end([`Có <b>${num(answer)}</b> đoạn toàn số 0.`, `<b>${numE(answer)}</b> all-zero piece${es(answer)}.`], ["Đi một lượt, nhớ hai số: <b>O(n)</b>.", "One pass, two numbers to keep: <b>O(n)</b>."], ["Đếm đoạn con? <b>Cố định điểm cuối</b> rồi đếm điểm đầu.", "Counting pieces? <b>Fix the end</b>, then count the starts."], { k: n, gr: true, lines: [4] });
    return { answer, steps, A: sm ? A : [], Rr: sm ? Rr : [], sm, mr: Math.max(1, ...Rr), out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, Rr, sm, mr, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá dài để vẽ)", "(array too long to draw)"]); else { const n = A.length, sw = 62, cw = Math.min(42, (W - sw - 8) / n), x0 = W / 2 - (sw + cw * n) / 2 + sw, X = (i) => x0 + (i + 0.5) * cw, y1 = y + 18; g.text("l0", x0 - sw / 2, y1, ["mảng", "array"], { size: 12.5, c: "soft" }); A.forEach((v, i) => { const inr = st.i != null && st.run && i > st.i - st.run && i <= st.i, z = v === 0 && (st.gr || inr); g.box("a" + i, X(i), y1, cw - 4, 32, { t: String(v).replace("-", "−"), size: Math.min(17, (cw * 1.3) / String(v).length, cw * 0.5) < 11 ? 11 : Math.min(17, (cw * 1.3) / String(v).length, cw * 0.5), bold: true, r: 6, c: z ? "g0" : st.i === i ? "red" : "", fill: z || st.i === i ? "tint" : "pane", on: st.i === i }); }); y = y1 + 26; if (st.k != null) { const y2 = y + 14; g.text("l1", x0 - sw / 2, y2, ["kết thúc", "end here"], { size: 12.5, c: "soft" }); A.forEach((_, i) => { const s = i < st.k; g.box("r" + i, X(i), y2, cw - 4, 26, { t: s ? String(Rr[i]) : "", size: 15, bold: true, r: 5, c: s ? (Rr[i] ? "g1" : "soft") : "line", fill: s ? (Rr[i] ? "tint" : "pane") : "none", dash: !s, on: st.i === i }); }); y = y2 + 24; if (st.t != null) { const y3 = y; for (let q = 0; q < (st.run || 0); q++) { const a = X(st.i - q) - cw / 2 + 4, b = X(st.i) + cw / 2 - 4; g.box("s" + q, (a + b) / 2, y3 + 6 + q * 13, b - a, 9, { c: "g1", fill: "tint", r: 4 }); } y = y3 + mr * 13 + 6; chips("t", [[`tổng: ${st.t}`, `total: ${st.t}`]], () => "g3", { size: 14 }); } } }
    if (st.done) ans([`${out} đoạn`, `${outE} piece${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
