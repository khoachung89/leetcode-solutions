const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1267, Count Servers that Communicate. A server is alone only if its row count and its column count are both 1. Count rows and columns first, then look at each server once. Viewers play, pause, step or scrub, switch language, change speed and try random small server rooms.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 0, 1, 0, 0], [0, 0, 0, 1, 0], [0, 1, 0, 0, 0], [0, 0, 0, 1, 0]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 1, 0, 0], [0, 0, 1, 0], [0, 0, 1, 0], [0, 0, 0, 1]]] },
    ex1: { name: ["Không ai liên lạc được", "All alone"], input: [[[1, 0], [0, 1]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 6); return [arr(r(1, 5), () => arr(n, () => (r(0, 3) ? 0 : 1)))];
  },
  code: [
    ["đếm số máy trên mỗi hàng và mỗi cột", "count the servers in each row and each column"],
    ["với từng máy ở ô (i, j):", "for each server at (i, j):"],
    ["    hàng i > 1 hoặc cột j > 1:     có bạn,     kết quả tăng 1", "    row i > 1 or column j > 1:     has a partner,     answer goes up by 1"],
    ["    cả hai đều là 1:     máy cô lập", "    both are 1:     it is alone"],
    ["trả về kết quả", "return the answer"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = A.length, n = A[0].length, R = A.map((x) => x.reduce((a, b) => a + b, 0)), C = A[0].map((_, j) => A.reduce((a, x) => a + x[j], 0)), Q = []; A.forEach((x, i) => x.forEach((v, j) => { if (v) Q.push([i, j, R[i] > 1, C[j] > 1]); })); const answer = Q.filter((q) => q[2] || q[3]).length, sm = m <= 7 && n <= 8, al = Q.length - answer;
    push(0, ["Máy nào liên lạc được với máy khác?", "Which servers can talk to another?"], ["Hai máy liên lạc được nếu <b>cùng hàng hoặc cùng cột</b>. Đếm số máy có ít nhất một bạn.", "Two servers can talk if they share <b>a row or a column</b>. Count those with at least one partner."], { u: 0, q: 0 });
    push(0, [`${num(answer)} trong ${num(Q.length)} máy`, `${numE(answer)} of ${numE(Q.length)} server${es(Q.length)}`], [al ? `${num(al)} máy còn lại đứng một mình.` : "Không máy nào đứng một mình.", al ? `The other ${numE(al)} stand${al === 1 ? "s" : ""} alone.` : "None stands alone."], { u: 0, q: Q.length });
    push(1, ["Mỗi máy lại quét cả hàng và cả cột?", "Scan the whole row and column for each?"], [`Mỗi máy nhìn tới ${num(m + n - 2)} ô khác. Lưới 250 × 250 đầy máy: khoảng <b>31 triệu</b> lần nhìn, mà toàn đếm lại cùng một hàng.`, `Each looks at up to ${numE(m + n - 2)} other cells. A full 250 × 250 room: about <b>31 million</b> looks, counting the same rows again and again.`], { u: 0, q: 0 });
    push(2, ["Chỉ cần hai con số", "Two numbers are enough"], ["Máy cô lập khi nó là <b>máy duy nhất của hàng</b> và cũng là <b>máy duy nhất của cột</b>.", "A server is alone when it is the <b>only one in its row</b> and also the <b>only one in its column</b>."], { u: 0, q: 0 });
    push(2, ["Đếm máy trên từng hàng", "Count each row"], [sm ? R.join(", ") + "." : "Một lượt qua lưới.", sm ? R.join(", ") + "." : "One pass over the grid."], { u: 1, q: 0, lines: [0] });
    push(2, ["Cùng lượt đó, đếm từng cột", "In the same pass, each column"], [sm ? C.join(", ") + "." : "Vẫn cùng lượt ấy.", sm ? C.join(", ") + "." : "Still the same pass."], { u: 2, q: 0, lines: [0] });
    if (sm) { const lim = Q.length <= 10 ? Q.length : 7; for (let z = 0; z < lim; z++) { const [i, j, a, b] = Q[z]; push(2, [`Hàng có ${R[i]}, cột có ${C[j]}`, `Row has ${R[i]}, column has ${C[j]}`], a || b ? [`${a && b ? "Có bạn ở cả hai chiều" : a ? "Có bạn cùng hàng" : "Có bạn cùng cột"}. Đếm được ${Q.slice(0, z + 1).filter((q) => q[2] || q[3]).length}.`, `${a && b ? "Partners both ways" : a ? "A partner in the row" : "A partner in the column"}. Count: ${Q.slice(0, z + 1).filter((q) => q[2] || q[3]).length}.`] : ["Chỉ có mình nó: <b>cô lập</b>, không đếm.", "Just itself: <b>alone</b>, not counted."], { u: 2, q: z + 1, i, j, lines: a || b ? [1, 2] : [1, 3] }); } if (lim < Q.length) push(2, ["Các máy còn lại cũng vậy", "The rest go the same way"], [`Đếm được ${answer}.`, `The count is ${answer}.`], { u: 2, q: Q.length, lines: [1, 2, 3] }); } else push(2, ["Nhìn từng máy một lần", "Look at each server once"], [`${num(answer)} máy có bạn.`, `${numE(answer)} have a partner.`], { u: 2, q: Q.length, lines: [1, 2, 3] });
    end([`<b>${num(answer)}</b> máy liên lạc được.`, `<b>${numE(answer)}</b> server${es(answer)} can communicate.`], ["Hai lượt qua lưới: <b>O(m · n)</b>.", "Two passes over the grid: <b>O(m · n)</b>."], ["Câu hỏi là \"có ai khác không\", không phải \"nhóm nào\". Vậy <b>đếm trước</b> là đủ, khỏi cần tìm nhóm.", "The question is \"is anyone else there\", not \"which group\". So <b>counting ahead</b> is enough, no grouping needed."], { u: 2, q: Q.length });
    return { answer, steps, A: sm ? A : [[0]], R: sm ? R : [], C: sm ? C : [], Q: sm ? Q : [], sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, R, C, Q, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(lưới quá lớn để vẽ)", "(the grid is too large to draw)"]); else { const m = A.length, n = A[0].length, c = Math.min(44, (W - 60) / n), x0 = W / 2 - (n * c) / 2 - 18, y0 = y + 4, X = (j) => x0 + (j + 0.5) * c, Y = (i) => y0 + (i + 0.5) * c; if (st.i != null) { g.box("hr", x0 + (n * c) / 2, Y(st.i), n * c, c - 2, { t: "", r: 7, c: R[st.i] > 1 ? "g2" : "line", fill: "tint", layer: 0 }); g.box("hc", X(st.j), y0 + (m * c) / 2, c - 2, m * c, { t: "", r: 7, c: C[st.j] > 1 ? "g2" : "line", fill: "tint", layer: 0 }); } A.forEach((row, i) => row.forEach((v, j) => { const z = Q.findIndex((q) => q[0] === i && q[1] === j), k = z >= 0 && z < st.q, ok = z >= 0 && (Q[z][2] || Q[z][3]); if (v) g.box("s" + i + "_" + j, X(j), Y(i), c - 12, c - 12, { t: k ? (ok ? "✓" : "✗") : "", size: 16, bold: true, r: (c - 12) / 2, c: k ? (ok ? "g2" : "red") : "g0", fill: k ? "tint" : "solid", on: st.i === i && st.j === j }); else g.box("s" + i + "_" + j, X(j), Y(i), 7, 7, { t: "", r: 3.5, c: "line", fill: "solid" }); })); R.forEach((v, i) => g.box("r" + i, x0 + n * c + 24, Y(i), 32, 26, { t: st.u >= 1 ? String(v) : "", size: 14.5, bold: true, r: 7, c: st.u < 1 ? "line" : v > 1 ? "g2" : "g3", fill: st.u >= 1 ? "tint" : "pane", dash: st.u < 1, on: st.i === i })); C.forEach((v, j) => g.box("k" + j, X(j), y0 + m * c + 20, Math.min(32, c - 6), 26, { t: st.u >= 2 ? String(v) : "", size: 14.5, bold: true, r: 7, c: st.u < 2 ? "line" : v > 1 ? "g2" : "g3", fill: st.u >= 2 ? "tint" : "pane", dash: st.u < 2, on: st.j === j })); y = y0 + m * c + 42; }
    if (st.done) ans([`${out} máy`, `${outE} server${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
