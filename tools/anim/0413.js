const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 413, Arithmetic Slices. Ask how many slices end exactly here. If the step stays the same, every slice that ended one place earlier grows by one and one new slice of three appears; otherwise the count falls back to zero. Viewers play, pause, step or scrub, switch language, change speed and try random five to nine numbers that rise or fall in even steps for a while.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 3, 5, 7, 8, 9, 6]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 4]] },
    ex1: { name: ["Toàn số bằng nhau", "All equal"], input: [[7, 7, 7, 7, 7]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(5, 9), o = [r(0, 9)]; let d = r(-2, 3); while (o.length < n) { if (!r(0, 2)) d = r(-2, 3); o.push(o.at(-1) + d); } return [o];
  },
  code: [
    ["tổng = 0,     ở_đây = 0", "total = 0,     here = 0"],
    ["với i từ 2 tới hết:", "for i from 2 to the end:"],
    ["    A[i] − A[i−1] = A[i−1] − A[i−2]:     ở_đây += 1,     tổng += ở_đây", "    A[i] − A[i−1] = A[i−1] − A[i−2]:     here += 1,     total += here"],
    ["    không thì:     ở_đây = 0", "    otherwise:     here = 0"],
    ["trả về tổng", "return total"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, D = A.map((x, i) => (i ? x - A[i - 1] : 0)), E = Array(n).fill(0), S = []; let answer = 0; for (let i = 2; i < n; i++) { if (D[i] === D[i - 1]) { E[i] = E[i - 1] + 1; answer += E[i]; } S.push({ i, e: E[i], tot: answer }); } const sm = n <= 10, pf = (v) => (v < 0 ? num(v) : "+" + num(v)), pe = (v) => (v < 0 ? numE(v) : "+" + numE(v)), win = Math.max(0, ((n - 1) * (n - 2)) / 2);
    push(0, ["Đếm các đoạn cách đều", "Count the evenly spaced slices"], ["Đoạn <b>liền nhau</b>, từ <b>3 số</b> trở lên, mà mỗi số hơn số trước <b>một lượng như nhau</b>. Có bao nhiêu đoạn?", "An <b>unbroken</b> slice of <b>3 or more</b> numbers in which each exceeds the one before by <b>the same amount</b>. How many are there?"], { k: 0 });
    push(0, [`Có ${num(answer)} đoạn`, `There ${answer === 1 ? "is" : "are"} ${numE(answer)}`], [n < 3 ? "Dãy ngắn hơn 3 số thì không có đoạn nào." : "Các đoạn có thể đè lên nhau.", n < 3 ? "A list shorter than 3 has none." : "The slices may overlap."], { k: n, all: 1 });
    push(1, ["Kiểm tra từng đoạn một?", "Check every slice?"], [`Có ${num(win)} đoạn dài từ 3 trở lên. Với 5.000 số thì hơn <b>12 triệu</b> đoạn, mỗi đoạn lại phải dò: <b>O(n³)</b>.`, `There ${win === 1 ? "is" : "are"} ${numE(win)} slice${es(win)} of 3 or more. With 5,000 numbers that is over <b>12 million</b>, each to be scanned: <b>O(n³)</b>.`], { k: 0 });
    push(2, ["Bao nhiêu đoạn kết thúc đúng ở đây?", "How many slices end exactly here?"], ["Bước nhảy không đổi thì mọi đoạn vừa kết thúc ở ô trước <b>dài thêm một ô</b>, cộng <b>một đoạn mới</b> gồm 3 số. Mỗi đoạn có đúng một chỗ kết thúc nên cộng lại là đủ.", "If the step stays the same, every slice that ended one place earlier <b>grows by one</b>, plus <b>one new slice</b> of 3. Each slice has just one end, so adding up is enough."], { k: 0, lines: [0] });
    if (sm && n > 2) S.forEach((t) => push(2, t.e ? [`Bước ${pf(D[t.i])} như trước: ${t.e} đoạn kết thúc ở ${num(A[t.i])}`, `Step ${pe(D[t.i])} again: ${t.e} end${t.e === 1 ? "s" : ""} at ${numE(A[t.i])}`] : [`Bước đổi từ ${pf(D[t.i - 1])} sang ${pf(D[t.i])}: về 0`, `The step changes from ${pe(D[t.i - 1])} to ${pe(D[t.i])}: back to 0`], t.e ? [t.e > 1 ? `${t.e - 1} đoạn cũ dài thêm, và 1 đoạn mới. Tổng: <b>${t.tot}</b>.` : `Một đoạn mới gồm 3 số. Tổng: <b>${t.tot}</b>.`, t.e > 1 ? `${t.e - 1} old slice${es(t.e - 1)} grow${t.e === 2 ? "s" : ""}, plus 1 new one. Total: <b>${t.tot}</b>.` : `One new slice of 3. Total: <b>${t.tot}</b>.`] : [`Không đoạn nào kết thúc ở ${num(A[t.i])}. Tổng vẫn là <b>${t.tot}</b>.`, `No slice ends at ${numE(A[t.i])}. The total stays <b>${t.tot}</b>.`], { k: t.i, lines: t.e ? [1, 2] : [1, 3] })); else push(2, n < 3 ? ["Chưa đủ 3 số", "Fewer than 3 numbers"] : ["Đi hết dãy", "Go through the list"], [`Tổng: <b>${num(answer)}</b>.`, `Total: <b>${numE(answer)}</b>.`], { k: 0, lines: n < 3 ? [4] : [1, 2, 3] });
    end([`Có <b>${num(answer)}</b> đoạn.`, `There ${answer === 1 ? "is" : "are"} <b>${numE(answer)}</b> slice${es(answer)}.`], ["Đi một lượt, nhớ một số: <b>O(n)</b>, bộ nhớ O(1).", "One pass, one number to remember: <b>O(n)</b>, O(1) memory."], ["Đếm đoạn liền nhau: hỏi <b>“bao nhiêu đoạn kết thúc ở i?”</b> rồi cộng lại.", "To count slices ask <b>“how many end at i?”</b> and add them up."], { k: n, all: 1 });
    return { answer, steps, A: sm ? A : [], D, E, n, sm, as: num(answer), answer };
  },

  draw(st, g, { A, D, E, n, sm, as }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const mi = (v) => String(v).replace("-", "−"); if (!sm) note("b", ["(dãy quá dài để vẽ)", "(list too long to draw)"]); else { const cw = Math.min(56, (W - 6) / n), x0 = (W - n * cw) / 2, X = (i) => x0 + (i + 0.5) * cw, bw = Math.min(36, cw - 12), k = st.all ? n - 1 : st.k, cur = st.all || !st.k ? -1 : st.k, e = cur > 1 ? E[cur] : 0, ya = y + 50; for (let i = 1; i < n; i++) { const on = cur > 1 && (i === cur || i === cur - 1), shown = i <= k || k === 0; g.line("br" + i, X(i - 1) + 3, ya - 22, X(i) - 3, ya - 22, { c: on ? (e ? "g2" : "red") : "soft", w: on ? 2.6 : 1.5, bend: 10 }); g.text("d" + i, (X(i - 1) + X(i)) / 2, ya - 39, (D[i] < 0 ? "" : "+") + mi(D[i]), { size: 13, bold: on, c: on ? (e ? "g2" : "red") : "soft" }); } A.forEach((v, i) => { const ins = e && i >= cur - e - 1 && i <= cur; g.box("a" + i, X(i), ya, bw, 32, { t: mi(v), size: Math.max(11, Math.min(17, ((bw - 4) / mi(v).length) * 1.6)), bold: true, r: 6, c: i === cur ? "g1" : ins ? "g2" : "g0", fill: "tint", on: i === cur }); }); const mx = Math.max(1, ...E), yb = ya + 30; for (let q = 0; q < e; q++) { const a = X(cur - 2 - q) - bw / 2, b = X(cur) + bw / 2; g.box("s" + q, (a + b) / 2, yb + q * 12, b - a, 7, { t: "", r: 3.5, c: q === 0 ? "g1" : "g2", fill: "solid" }); } const yc = yb + mx * 12 + 16; g.text("el", W / 2, yc, g.t(["số đoạn kết thúc ở mỗi ô", "slices that end at each place"]), { size: 13, c: "soft" }); E.forEach((v, i) => { const kn = i <= k && k > 0; g.box("e" + i, X(i), yc + 24, bw, 26, { t: kn ? String(v) : "", size: 15, bold: true, r: 5, c: !kn ? "line" : v ? "g3" : "soft", fill: kn ? (v ? "tint" : "pane") : "none", on: i === cur && cur > 0 }); }); y = yc + 44; }
    if (st.done) ans([as, as.replace(/\./g, ",")]);
    g.text("floor", 0, y, "");
  },
};
