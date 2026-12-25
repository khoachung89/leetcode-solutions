const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1695, Maximum Erasure Value. Slide a window without repeats. When the new number is already inside, drop numbers from the left until its old copy is gone, and keep the sum up to date all along. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of positive numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 1, 3, 4, 3, 9, 9]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[4, 2, 4, 5, 6]] },
    ex1: { name: ["Toàn số giống nhau", "All numbers equal"], input: [[3, 3, 3, 3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 10), () => r(1, 7))];
  },
  code: [
    ["trong = tập rỗng,     trái = 0,     tổng = 0,     lớn nhất = 0", "inside = empty set,     left = 0,     sum = 0,     best = 0"],
    ["với mỗi số x:", "for each number x:"],
    ["    khi x đã ở trong:     bỏ số[trái],     trừ khỏi tổng,     trái + 1", "    while x is inside:     drop nums[left],     subtract it,     left + 1"],
    ["    thêm x,     tổng + x", "    add x,     sum + x"],
    ["    lớn nhất = max(lớn nhất, tổng)", "    best = max(best, sum)"],
    ["trả về lớn nhất", "return best"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, S = new Set(), T = []; let l = 0, w = 0, answer = 0, bw = [0, 0], lg = 0, ls = 0, lw = [0, 0]; A.forEach((x, i) => { const l0 = l; while (S.has(x)) { S.delete(A[l]); w -= A[l]; l++; } S.add(x); w += x; const up = w > answer; if (up) { answer = w; bw = [l, i]; } if (i - l + 1 > lg) { lg = i - l + 1; ls = w; lw = [l, i]; } if (T.length < 14) T.push({ i, l0, l, w, up, b: answer }); }); const sm = n <= 12 && Math.max(...A) <= 999;
    push(0, ["Đoạn không lặp có tổng lớn nhất", "Largest sum without repeats"], ["Tìm đoạn liền nhau <b>không có số nào lặp lại</b> với tổng lớn nhất. Mọi số đều dương.", "Find a contiguous stretch <b>with no repeated number</b> and the largest sum. All numbers are positive."], {});
    push(0, [`Tổng lớn nhất: ${num(answer)}`, `The largest sum: ${numE(answer)}`], sm ? [`Đoạn ${A.slice(bw[0], bw[1] + 1).join(", ")}.`, `The stretch ${A.slice(bw[0], bw[1] + 1).join(", ")}.`] : [`Đoạn dài ${num(bw[1] - bw[0] + 1)} số.`, `A stretch of ${numE(bw[1] - bw[0] + 1)} numbers.`], { w: bw });
    push(1, ["Lấy đoạn dài nhất không lặp?", "Take the longest without repeats?"], ls < answer ? [`Đoạn dài nhất có ${num(lg)} số nhưng tổng chỉ <b>${num(ls)}</b>. Đoạn ngắn hơn với số lớn lại hơn.`, `The longest has ${numE(lg)} numbers but sums to only <b>${numE(ls)}</b>. A shorter one with big numbers wins.`] : ["Ở đây trùng nhau, nhưng đoạn ngắn hơn với <b>số lớn</b> có thể hơn.", "Same here, but a shorter stretch with <b>big numbers</b> may win."], { w: lw, bad: ls < answer });
    push(2, ["Cửa sổ trượt, mang theo tổng", "A sliding window that carries its sum"], ["Với mỗi đầu phải, đoạn không lặp <b>dài nhất</b> cũng có tổng lớn nhất, vì số nào cũng dương. Đầu trái chỉ tiến, không lùi.", "For each right end, the <b>longest</b> stretch without repeats also has the largest sum, as all are positive. The left end only moves forward."], { lines: [0] });
    if (sm) T.forEach((t) => push(2, [`Thêm ${A[t.i]}: tổng ${t.w}`, `Add ${A[t.i]}: sum ${t.w}`], t.l > t.l0 ? [`Số ${A[t.i]} đã có, <b>bỏ ${A.slice(t.l0, t.l).join(", ")}</b> ở bên trái.`, `${A[t.i]} is already inside, <b>drop ${A.slice(t.l0, t.l).join(", ")}</b> on the left.`] : [t.up ? "Chưa có trong cửa sổ. <b>Lớn nhất mới</b>." : "Chưa có trong cửa sổ.", t.up ? "Not inside yet. <b>A new best</b>." : "Not inside yet."], { w: [t.l, t.i], i: t.i, dr: [t.l0, t.l], s: t.w, b: t.b, up: t.up, lines: [1, ...(t.l > t.l0 ? [2] : []), 3, 4] })); else push(2, ["Hai đầu cùng tiến", "Both ends move forward"], ["Mỗi số vào một lần, ra nhiều nhất một lần.", "Each number enters once and leaves at most once."], { lines: [1, 2, 3, 4] });
    end([`Tổng lớn nhất là <b>${num(answer)}</b>.`, `The largest sum is <b>${numE(answer)}</b>.`], ["Mỗi số vào và ra một lần: <b>O(n)</b>.", "Each number enters and leaves once: <b>O(n)</b>."], ["Điều kiện hỏng khi thêm bên phải, <b>lành lại khi bỏ bên trái</b>? Cửa sổ trượt.", "Broken by adding on the right, <b>fixed by dropping on the left</b>? A sliding window."], { w: bw, lines: [5] });
    return { answer, steps, A: sm ? A : [], n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, n, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá lớn để vẽ)", "(array too large to draw)"]); else { const u = Math.min(50, (W - 12) / n), H = 84, mx = Math.max(...A), X = (i) => W / 2 + (i - (n - 1) / 2) * u, yb = y + 14 + H, w = st.w; A.forEach((v, i) => { const inn = w && i >= w[0] && i <= w[1], now = st.i === i, dr = st.dr && i >= st.dr[0] && i < st.dr[1], c = st.bad && inn ? "red" : now ? "g1" : dr ? "red" : inn ? "g2" : w ? "line" : "g0", h = 8 + (v / mx) * (H - 8); g.box("h" + i, X(i), yb - h / 2, u - 8, h, { t: "", r: 4, c, fill: inn || !w || dr ? "tint" : "pane", dash: dr, on: now }); g.box("a" + i, X(i), yb + 22, u - 5, 32, { t: String(v), size: 17, bold: true, r: 6, c, fill: inn || !w ? "tint" : "pane", on: now, dash: dr }); }); if (w) g.box("win", (X(w[0]) + X(w[1])) / 2, yb + 22, X(w[1]) - X(w[0]) + u - 0.5, 39, { t: "", r: 9, c: st.bad ? "red" : "g2", fill: "none", on: true, layer: 0 }); y = yb + 50; if (st.s != null) chips("c", [[`tổng: ${st.s}`, `sum: ${st.s}`], [`lớn nhất: ${st.b}`, `best: ${st.b}`]], (v, i) => (i && st.up ? "g2#" : "g2"), { size: 14, h: 27 }); }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
