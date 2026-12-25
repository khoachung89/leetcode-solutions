const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2091, Removing Minimum and Maximum From Array. Only the places of the minimum and the maximum matter. There are three sensible plans, both from the front, both from the back, or one from each side, so price all three. Viewers play, pause, step or scrub, switch language, change speed and try random short lists of distinct numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 10, 7, 5, 4, 6, 1, 8, 3]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[0, -4, 19, 1, 8, -2, -3, 5]] },
    ex1: { name: ["Cả hai gần cuối", "Both near the back"], input: [[4, 5, 6, 7, 1, 9]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(1, 9), s = new Set(); while (s.size < n) s.add(r(-9, 20)); return [[...s]];
  },
  code: [
    ["i, j = vị trí của số nhỏ nhất và lớn nhất,   xếp sao cho i ≤ j", "i, j = places of the minimum and the maximum,   ordered so that i ≤ j"],
    ["cả hai từ đầu:     j + 1", "both from the front:     j + 1"],
    ["cả hai từ cuối:     n − i", "both from the back:     n − i"],
    ["mỗi đầu một số:     (i + 1) + (n − j)", "one from each side:     (i + 1) + (n − j)"],
    ["trả về số nhỏ nhất trong ba", "return the smallest of the three"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, p = A.indexOf(Math.min(...A)), q = A.indexOf(Math.max(...A)), i = Math.min(p, q), j = Math.max(p, q), C = [j + 1, n - i, i + 1 + n - j], answer = Math.min(...C), w = C.indexOf(answer), sm = n <= 11 && Math.max(...A.map(Math.abs)) <= 999, s = (v) => String(v).replace("-", "−"), T = A.map(s);
    const near = [i, j].map((x) => Math.min(x + 1, n - x)), nm = [["cả hai từ đầu", "both from the front"], ["cả hai từ cuối", "both from the back"], ["mỗi đầu một số", "one from each side"]];
    push(0, ["Xoá cả số nhỏ nhất lẫn lớn nhất", "Remove both the minimum and the maximum"], ["Mỗi lần chỉ được xoá một số ở <b>đầu</b> hoặc ở <b>cuối</b>. Ít nhất bao nhiêu lần?", "Each time we may remove only the <b>first</b> or the <b>last</b> number. What is the fewest?"], {});
    push(0, [`Ít nhất ${num(answer)} lần`, `At least ${numE(answer)}`], [`Cách tốt nhất: ${nm[w][0]}.`, `The best plan: ${nm[w][1]}.`], { pl: w });
    push(1, ["Thử mọi cách chia đầu và cuối?", "Try every split of front and back?"], ["Bao nhiêu lần ở đầu, bao nhiêu ở cuối: <b>O(n²)</b> cách, mà hầu hết xoá thừa.", "So many at the front, so many at the back: <b>O(n²)</b> ways, and most remove too much."], {});
    push(2, ["Chỉ hai vị trí quan trọng", "Only two places matter"], n > 1 ? [`Số nhỏ nhất và lớn nhất nằm ở vị trí i = <b>${num(i)}</b> và j = <b>${num(j)}</b>. Các số khác chỉ cản đường.`, `The minimum and maximum sit at i = <b>${numE(i)}</b> and j = <b>${numE(j)}</b>. The others are only in the way.`] : ["Chỉ có một số, vừa nhỏ nhất vừa lớn nhất.", "There is one number, both minimum and maximum."], { c: 0, lines: [0] });
    [[`Xoá tới hết vị trí j: j + 1 = ${num(C[0])}.`, `Remove through place j: j + 1 = ${numE(C[0])}.`], [`Xoá từ cuối về tới i: n − i = ${num(C[1])}.`, `Remove from the back down to i: n − i = ${numE(C[1])}.`], n > 1 ? [`Đầu tới i, cuối về j: ${num(i + 1)} + ${num(n - j)} = ${num(C[2])}.`, `Front through i, back down to j: ${numE(i + 1)} + ${numE(n - j)} = ${numE(C[2])}.`] : ["Một số mà tính hai lần, nên không bao giờ hơn hai cách kia.", "It counts the one number twice, so it never beats the others."]].forEach((t, z) => push(2, [`Cách ${z + 1}: ${nm[z][0]}`, `Plan ${z + 1}: ${nm[z][1]}`], t, { pl: z, c: z + 1, lines: [z + 1] }));
    push(2, ["Lấy cách rẻ nhất", "Take the cheapest"], [`Nhỏ nhất trong ${C.map((v) => num(v)).join(", ")} là <b>${num(answer)}</b>.`, `The smallest of ${C.map((v) => numE(v)).join(", ")} is <b>${numE(answer)}</b>.`], { pl: w, c: 3, w, lines: [4] });
    end([`Ít nhất <b>${num(answer)}</b> lần xoá.`, `At least <b>${numE(answer)}</b> removal${es(answer)}.`], ["Một lượt tìm hai vị trí: <b>O(n)</b>.", "One pass to find the two places: <b>O(n)</b>."], ["Chỉ vài vị trí quyết định? <b>Liệt kê hết</b> các cách tới được chúng.", "Only a few places decide? <b>List every way</b> to reach them."], { pl: w, c: 3, w, lines: [4] });
    return { answer, steps, T: sm ? T : [], n, i, j, p, q, cs: C.map((v) => [num(v), numE(v)]), nm, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { T, n, i, j, p, q, cs, nm, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá lớn để vẽ)", "(array too large to draw)"]); else { const a = st.pl === 0 ? j + 1 : st.pl === 2 ? i + 1 : 0, b = st.pl === 1 ? i : st.pl === 2 ? j : n, s = Math.min(42, (W - 12) / n), X = (k) => W / 2 + (k - (n - 1) / 2) * s, yc = y + 46; T.forEach((v, k) => { const gone = k < a || k >= b, c = k === p ? "g0" : k === q ? "g1" : "line"; g.box("a" + k, X(k), yc, s - 5, 38, { t: v, size: s < 30 ? 13 : 16, bold: true, r: 6, c: gone && c === "line" ? "red" : c, fill: k === p || k === q ? "tint" : "pane", on: k === p || k === q, ink: gone ? "red" : "ink" }); g.text("i" + k, X(k), yc + 28, String(k), { size: 11.5, c: "soft" }); }); if (p === q) g.text("mn", Math.max(60, Math.min(W - 60, X(p))), yc - 30, ["nhỏ và lớn nhất", "min and max"], { size: 12.5, bold: true, c: "g0" }); else { const cl = (x) => Math.max(30, Math.min(W - 30, x)), near = Math.abs(X(p) - X(q)) < 62, sg = X(p) < X(q) ? 1 : -1; let xa = cl(X(p)), xb = cl(X(q)); if (near) { const m = (xa + xb) / 2; xa = cl(m - sg * 33); xb = cl(m + sg * 33); if (Math.abs(xa - xb) < 64) { if (Math.min(xa, xb) <= 31) { if (sg > 0) { xa = 30; xb = 96; } else { xb = 30; xa = 96; } } else { if (sg > 0) { xb = W - 30; xa = W - 96; } else { xa = W - 30; xb = W - 96; } } } } g.text("mn", xa, yc - 30, ["nhỏ nhất", "min"], { size: 12.5, bold: true, c: "g0" }); g.text("mx", xb, yc - 30, ["lớn nhất", "max"], { size: 12.5, bold: true, c: "g1" }); } const yb = yc + 48; const br = (key, u, v, t) => { const x1 = X(u) - s / 2 + 3, x2 = X(v) + s / 2 - 3; g.line(key + "l", x1, yb, x2, yb, { c: "red", w: 4 }); g.text(key, (x1 + x2) / 2, yb + 13, t, { size: 14, bold: true, c: "red" }); }; if (a > 0) br("fr", 0, a - 1, n === 1 && b < n ? "1 + 1" : String(a)); if (b < n && (n > 1 || a === 0)) br("bk", b, n - 1, String(n - b)); y = yb + 34; if (st.c != null) nm.forEach((t, z) => { const on = z < st.c, cur = st.pl === z && st.w == null, win = st.w === z; g.box("p" + z, W / 2 - 24, y + 15, 196, 29, { t: t, size: 13.5, r: 6, c: win ? "g2" : cur ? "red" : on ? "line" : "soft", fill: win || cur ? "tint" : "none", dash: !on, ink: on ? "ink" : "soft" }); g.box("v" + z, W / 2 + 100, y + 15, 44, 29, { t: on ? cs[z] : "", size: 15.5, bold: true, r: 6, c: win ? "g2" : cur ? "red" : on ? "line" : "soft", fill: win ? "solid" : cur ? "tint" : "pane", dash: !on, on: cur }); y += 35; }); y += 6; }
    if (st.done) ans([`${out} lần xoá`, `${outE} removal${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
