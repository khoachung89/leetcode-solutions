const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1725, Number Of Rectangles That Can Form The Largest Square. The largest square inside a rectangle has the shorter side as its side, so each rectangle becomes one number. Keep the largest number and how many times it came up; a new largest one restarts the count at 1. Viewers play, pause, step or scrub, switch language, change speed and try random lists of 3 to 6 rectangles.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[4, 3], [3, 7], [5, 8], [9, 5], [2, 12], [5, 6]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[5, 8], [3, 9], [5, 12], [16, 5]]] },
    ex1: { name: ["Chỉ một hình đạt", "Only one reaches it"], input: [[[2, 3], [6, 7], [4, 9], [5, 8]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 6), () => { const a = r(2, 9), b = r(2, 9); return [a, a === b ? b + 1 : b]; })];
  },
  code: [
    "best = count = 0",
    "for length, width in rectangles:",
    "    side = min(length, width)",
    "    if side > best:",
    "        best, count = side, 1",
    "    elif side == best:",
    "        count += 1",
    "return count",
  ],

  record([R]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = R.length, D = R.map(([a, b]) => Math.min(a, b)), top = Math.max(...D), answer = D.filter((d) => d === top).length, L = R.map(([a, b]) => Math.max(a, b)), li = L.indexOf(Math.max(...L));
    let b = 0, c = 0; const S = D.map((d, i) => { const kind = d > b ? 2 : d === b ? 1 : 0, old = b, oc = c; if (kind === 2) { b = d; c = 1; } else if (kind) c++; return { i, d, kind, old, oc, b, c }; });
    if (c !== answer) throw new Error("one pass differs from two passes");
    push(0, ["Cắt hình vuông lớn nhất từ mỗi hình", "Cut the largest square from each"], ["Tìm cạnh hình vuông lớn nhất cắt được. Hỏi <b>có mấy hình chữ nhật</b> cho được cạnh đó.", "Find the largest square side that can be cut. <b>How many rectangles</b> can give that side?"], {});
    push(0, [`Đáp án: ${num(answer)} hình`, `The answer: ${numE(answer)} rectangle${es(answer)}`], [`Cạnh lớn nhất là <b>${num(top)}</b>. Các hình màu xanh ngọc cắt được hình vuông đó.`, `The largest side is <b>${numE(top)}</b>. The teal ${answer === 1 ? "rectangle gives" : "rectangles give"} such a square.`], { k: n, show: 1 });
    push(1, ["Hình dài nhất thì cắt được to nhất?", "Does the longest one give the most?"], D[li] < top ? [`Hình ${R[li].map(num).join(" × ")} dài nhất, nhưng chỉ được hình vuông cạnh <b>${num(D[li])}</b>: nó quá hẹp.`, `${R[li].map(numE).join(" × ")} is the longest, but its square has side <b>${numE(D[li])}</b> only: it is too narrow.`] : ["Ở đây thì đúng, nhưng một hình 2 × 12 rất dài cũng chỉ cho hình vuông cạnh <b>2</b>.", "It holds here, but even a long 2 × 12 gives a square of side <b>2</b> only."], { trap: li });
    push(1, ["Cạnh ngắn quyết định", "The shorter side decides"], ["Hình vuông không thể to hơn cạnh ngắn. Vậy mỗi hình chỉ còn là <b>một con số</b>: min(dài, rộng).", "A square cannot exceed the shorter side. So each rectangle is just <b>one number</b>: min(length, width)."], { k: n });
    push(2, ["Lớn nhất 0, đếm 0", "Largest 0, count 0"], ["Giữ hai số: cạnh lớn nhất tới giờ, và mấy hình đạt được nó.", "Keep two numbers: the largest side so far, and how many reach it."], { k: 0, b: 0, c: 0, lines: [0] });
    for (const q of S) { const nm = R[q.i].map(num).join(" × "), nE = R[q.i].map(numE).join(" × "); push(2, q.kind === 2 ? [`${nm} → ${num(q.d)}: lớn hơn ${num(q.old)}`, `${nE} → ${numE(q.d)}: more than ${numE(q.old)}`] : q.kind ? [`${nm} → ${num(q.d)}: bằng, đếm ${num(q.c)}`, `${nE} → ${numE(q.d)}: equal, count ${numE(q.c)}`] : [`${nm} → ${num(q.d)}: nhỏ hơn ${num(q.b)}`, `${nE} → ${numE(q.d)}: less than ${numE(q.b)}`], q.kind === 2 ? (q.oc ? [`${num(q.oc)} hình đếm trước đó hết giá trị. <b>Đếm lại từ 1</b>.`, `The ${numE(q.oc)} counted before no longer matter${q.oc === 1 ? "s" : ""}. <b>Restart the count at 1</b>.`] : ["Hình đầu tiên: đếm 1.", "The first rectangle: count 1."]) : q.kind ? ["Thêm một hình cùng đạt mức lớn nhất.", "One more reaches the largest side."] : ["Bỏ qua.", "Skip it."], { k: q.i + 1, i: q.i, b: q.b, c: q.c, lines: q.kind === 2 ? [1, 2, 3, 4] : q.kind ? [1, 2, 3, 5, 6] : [1, 2, 3, 5] }); }
    end([`<b>${num(answer)}</b> hình cho được cạnh lớn nhất ${num(top)}.`, `<b>${numE(answer)}</b> rectangle${es(answer)} can give the largest side, ${numE(top)}.`], ["Một lượt, hai biến: <b>O(n)</b>, bộ nhớ O(1).", "One pass, two variables: <b>O(n)</b>, O(1) memory."], ["Đếm số lần của giá trị lớn nhất: gặp giá trị <b>lớn hơn</b> thì phải <b>đếm lại từ 1</b>.", "Counting how often the maximum occurs: a <b>larger</b> value must <b>restart the count at 1</b>."], { k: n, show: 1, b: top, c: answer, lines: [7] });
    return { answer, steps, R, D, n, top, M: Math.max(...L) };
  },

  draw(st, g, { R, D, n, top, M, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const cols = W > 640 ? 3 : 2, cw = Math.min(230, (W - 8) / cols), u = Math.min(15, (cw - 18) / M), rh = top * u + 32, rows = Math.ceil(n / cols), COL = (s) => look(s);
    R.forEach(([a, b], i) => { const r0 = Math.floor(i / cols), inRow = r0 === rows - 1 ? n - r0 * cols : cols, cx = W / 2 + (i % cols - (cols - 1) / 2) * cw, by = y + 4 + (r0 + 1) * rh - 28, lw = Math.max(a, b) * u, d = D[i], sh = d * u, known = i < (st.k ?? 0) || st.trap === i, win = d === top && st.show, now = i === st.i, key = win ? "g2" : now ? "g1" : st.trap === i ? "red" : "g0";
      g.box("rc" + i, cx, by - sh / 2, lw, sh, { t: "", r: 3, c: key, fill: "tint", on: now || win || st.trap === i });
      if (known) g.box("sq" + i, cx - lw / 2 + sh / 2, by - sh / 2, sh, sh, { t: "", r: 3, c: key, fill: "solid", dim: win || now || st.trap === i ? 0 : .55 });
      g.text("lb" + i, cx, by + 14, `${a} × ${b}` + (known ? ` → ${d}` : ""), { size: 14.5, bold: true, c: win ? "g2" : now ? "g1" : "ink" }); });
    y += rows * rh + 6;
    note("st", st.b === undefined ? [" ", " "] : [`lớn nhất: ${st.b}, đếm: ${st.c}`, `largest: ${st.b}, count: ${st.c}`], { size: 15.5, bold: true, c: "g2" });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
