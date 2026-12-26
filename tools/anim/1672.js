const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1672, Richest Customer Wealth. A customer's wealth is the sum of one row. Keep the largest row sum in a single pass. Viewers play, pause, step or scrub, switch language, change speed and try random tables of 2 to 5 customers and 2 to 4 banks.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[2, 8, 7], [7, 1, 3], [1, 9, 5]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 5], [7, 3], [3, 5]]] },
    ex1: { name: ["Hai khách bằng nhau", "Two equal customers"], input: [[[1, 2, 3], [3, 2, 1]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(2, 4); return [arr(r(2, 5), () => arr(n, () => r(1, 9)))];
  },
  code: [
    "best = 0",
    "for row in accounts:",
    "    wealth = sum(row)",
    "    best = max(best, wealth)",
    "return best",
  ],

  record([M]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = M.length, n = M[0].length, R = M.map((q) => q.reduce((a, b) => a + b, 0)), S = []; let best = 0, at = 0; R.forEach((v, i) => { const up = v > best; if (up) { best = v; at = i; } S.push({ i, v, up, best, at }); }); const answer = best, toy = m <= 6 && n <= 6; if ([...R].sort((a, b) => b - a)[0] !== answer) throw new Error("differs from sorting the sums");
    let bi = 0; const mx = M.map((q) => Math.max(...q)); mx.forEach((v, i) => { if (v > mx[bi]) bi = i; }); const bad = R[bi] !== answer;
    push(0, ["Khách nào giàu nhất?", "Who is the richest customer?"], ["Mỗi hàng là một khách, mỗi cột là một ngân hàng. Tài sản của khách là <b>tổng cả hàng</b>.", "Each row is a customer, each column a bank. A customer's wealth is the <b>sum of the row</b>."], {});
    push(0, [`Nhiều nhất là ${num(answer)}`, `The most is ${numE(answer)}`], [`Khách ở hàng ${num(at)}.`, `The customer in row ${numE(at)}.`], { sums: m, best: at, all: true });
    push(1, ["Nhìn số lớn nhất trong bảng?", "Look for the largest single number?"], bad ? [`Số <b>${num(mx[bi])}</b> lớn nhất nằm ở hàng ${num(bi)}, nhưng khách đó chỉ có <b>${num(R[bi])}</b>, ít hơn ${num(answer)}.`, `The largest number, <b>${numE(mx[bi])}</b>, is in row ${numE(bi)}, but that customer has only <b>${numE(R[bi])}</b>, less than ${numE(answer)}.`] : ["Ở đây tình cờ đúng. Nhưng một khoản lớn vẫn có thể thua <b>nhiều khoản vừa</b> cộng lại.", "It happens to work here. But one large deposit can lose to <b>several medium ones</b> added up."], bad ? { bad: bi, cell: M[bi].indexOf(mx[bi]) } : {});
    push(1, ["Gộp mỗi hàng thành một số", "Turn each row into one number"], ["Cộng từng hàng, rồi chỉ giữ <b>tổng lớn nhất</b>. Ô nào cũng có thể đổi đáp án nên phải <b>đọc hết</b>.", "Add up each row and keep only the <b>largest sum</b>. Any cell could change the answer, so <b>all must be read</b>."], {});
    if (toy) S.forEach((e) => { const t = M[e.i].map(num).join(" + "), tE = M[e.i].map(numE).join(" + "); push(2, n > 1 ? [`Hàng ${num(e.i)}: ${t} = ${num(e.v)}`, `Row ${numE(e.i)}: ${tE} = ${numE(e.v)}`] : [`Hàng ${num(e.i)}: ${num(e.v)}`, `Row ${numE(e.i)}: ${numE(e.v)}`], e.up ? [`Lớn nhất tới giờ: <b>${num(e.best)}</b>.`, `The largest so far: <b>${numE(e.best)}</b>.`] : [`Không hơn ${num(e.best)}, bỏ qua.`, `Not more than ${numE(e.best)}, so skip.`], { sums: e.i + 1, now: e.i, best: e.at, lines: e.i ? [1, 2, 3] : [0, 1, 2, 3] }); });
    else push(2, ["Cộng từng hàng", "Add up each row"], [`${num(m)} khách, ${num(n)} ngân hàng.`, `${numE(m)} customer${es(m)}, ${numE(n)} bank${es(n)}.`], { lines: [0, 1, 2, 3] });
    end([`<b>${num(answer)}</b>.`, `<b>${numE(answer)}</b>.`], ["Đọc mỗi ô một lần: <b>O(m × n)</b>, không thể ít hơn. Bộ nhớ O(1).", "Each cell is read once: <b>O(m × n)</b>, which cannot be beaten. Memory O(1)."], ["Mẫu rất hay gặp: <b>gộp mỗi nhóm thành một số</b>, rồi lấy lớn nhất ngay trong một lượt.", "A very common pattern: <b>reduce each group to one number</b> and keep the largest in the same pass."], { sums: m, best: at, all: true });
    return { answer, steps, M, R, m, n, toy };
  },

  draw(st, g, { M, R, m, n, toy, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!toy) note("b", ["(bảng lớn, không vẽ)", "(table too large to draw)"]); else {
      const c = Math.min(48, 190 / m, (W - 110) / n), x0 = W / 2 - (n * c + 74) / 2, X = (j) => x0 + (j + .5) * c, Y = (i) => y + 26 + (i + .5) * c, sx = x0 + n * c + 44, sz = Math.min(18, c * .42);
      g.text("h", sx, y + 12, ["tổng", "sum"], { size: 13.5 });
      M.forEach((q, i) => { const L = i === st.bad ? "red" : st.all && i === st.best ? "g2" : i === st.now ? "g1" : "g0"; q.forEach((v, j) => g.box("c" + i + "-" + j, X(j), Y(i), c - 5, c - 6, { t: v, size: sz, bold: true, r: 6, ...look(L + (i === st.bad && j === st.cell ? "#" : "")) })); if (i < (st.sums || 0) || i === st.bad) g.box("s" + i, sx, Y(i), 54, c - 6, { t: R[i], size: sz, bold: true, r: 6, ...look(i === st.bad ? "red#" : i === st.best ? "g2#" : i === st.now ? "g1#" : "line") }); });
      y += 26 + m * c + 8;
    }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
