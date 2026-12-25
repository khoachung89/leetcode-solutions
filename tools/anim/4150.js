const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4150, Count Good Arrays. Fill the positions from the left and remember only the last value: every new value v can follow v − 1, v or v + 1, so each table cell is the sum of three cells to its left. Viewers play, pause, step or scrub, switch language, change speed and try random limits.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 5, 2, 4]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 100, 3]] },
    ex1: { name: ["Chỉ một mảng", "Only one array"], input: [[1, 1, 1, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 6), () => r(1, 6))];
  },
  code: [
    ["dp[v] = 1 với 1 ≤ v ≤ nums[0]", "dp[v] = 1 for 1 ≤ v ≤ nums[0]"],
    ["với mỗi vị trí tiếp theo, giới hạn cap:", "for each next position, with limit cap:"],
    ["    với v = 1 … cap:", "for v = 1 … cap:"],
    ["        mới[v] = dp[v−1] + dp[v] + dp[v+1]", "        new[v] = dp[v−1] + dp[v] + dp[v+1]"],
    ["    dp = mới", "    dp = new"],
    "return sum(dp) % (10⁹ + 7)",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const M = 1000000007, n = A.length, T = []; A.forEach((cap, i) => { const p = T[i - 1], d = [0]; for (let v = 1; v <= cap; v++) d[v] = i ? ((p[v - 1] || 0) + (p[v] || 0) + (p[v + 1] || 0)) % M : 1; T.push(d); });
    const answer = T[n - 1].reduce((a, b) => (a + b) % M, 0), all = A.reduce((a, b) => a * b, 1), one = []; let last = 0; A.forEach((c, i) => { last = i ? Math.min(c, last + 1) : Math.min(c, 1); one.push(last); });
    const used = Math.max(...T.map((d) => d.length - 1 - [...d].reverse().findIndex((x) => x)));
    push(0, ["Điền số theo giới hạn", "Fill in numbers under limits"], [`Ô i nhận một số từ 1 đến <b>nums[i]</b>, và hai ô kề nhau chỉ được <b>chênh tối đa 1</b>.`, `Cell i takes a number from 1 to <b>nums[i]</b>, and two neighbours may <b>differ by at most 1</b>.`], { one });
    push(0, ["Có bao nhiêu mảng?", "How many arrays?"], [`Đếm được <b>${num(answer)}</b> mảng (lấy dư cho 10⁹ + 7).`, `There ${answer === 1 ? "is" : "are"} <b>${numE(answer)}</b> array${es(answer)} (modulo 10⁹ + 7).`], { one });
    push(1, ["Liệt kê mọi cách điền?", "List every filling?"], [`Bỏ qua luật chênh 1 thì đã có <b>${num(all)}</b> cách ở đây. Với 100.000 ô, con số đó dài hàng trăm nghìn chữ số.`, `Ignoring the differ-by-1 rule there are already <b>${numE(all)}</b> fillings here. With 100,000 cells the count has hundreds of thousands of digits.`]);
    push(1, ["Nhân số lựa chọn của từng ô?", "Multiply the choices per cell?"], ["Không được: số lựa chọn của một ô <b>tùy vào số ngay trước nó</b>. Sau 1 chỉ có 2 lựa chọn, sau 2 có thể có 3.", "No: a cell's choices <b>depend on the number just before it</b>. After 1 there are only 2, after 2 there may be 3."]);
    push(2, ["Chỉ cần nhớ số cuối", "Only the last number matters"], ["Đã điền xong phần đầu thì phần sau chỉ hỏi <b>số cuối là mấy</b>. Vậy gom mọi cách điền có cùng số cuối vào một ô của bảng.", "Once the front is filled, the rest only asks <b>what the last number is</b>. So group all fillings with the same last number into one table cell."], { row: -1 });
    push(2, [`Vị trí 0: giới hạn ${A[0]}`, `Position 0: limit ${A[0]}`], [`Mỗi số từ 1 đến ${A[0]} có đúng <b>1</b> cách.`, `Each number from 1 to ${A[0]} has exactly <b>1</b> way.`], { row: 0, lines: [0] });
    for (let i = 1; i < n; i++) {
      const v = Math.min(A[i], 2), p = T[i - 1], s = [v - 1, v, v + 1].filter((x) => x > 0).map((x) => p[x] || 0);
      if (i === 1 || n < 5) push(2, [`Vị trí ${i}, số ${v}`, `Position ${i}, number ${v}`], [`Trước số ${v} có thể là ${[v - 1, v, v + 1].filter((x) => x > 0).join(", ")}: ${s.join(" + ")} = <b>${T[i][v]}</b>.`, `Before a ${v} there can be ${[v - 1, v, v + 1].filter((x) => x > 0).join(", ")}: ${s.join(" + ")} = <b>${T[i][v]}</b>.`], { row: i, cell: v, lines: [1, 2, 3] });
      push(2, [`Vị trí ${i}: giới hạn ${A[i]}`, `Position ${i}: limit ${A[i]}`], [`Điền cả hàng theo cùng quy tắc. Số lớn hơn ${A[i]} không được dùng.`, `Fill the whole row with the same rule. Numbers above ${A[i]} are not allowed.`], { row: i, lines: [2, 3, 4] });
    }
    const L = T[n - 1].slice(1).filter((x) => x);
    end([`Cộng hàng cuối: ${L.length > 6 ? "" : L.map(num).join(" + ") + " = "}<b>${num(answer)}</b>.`, `Add up the last row: ${L.length > 6 ? "" : L.map(numE).join(" + ") + " = "}<b>${numE(answer)}</b>.`],
      ["Mỗi vị trí chỉ điền tối đa 100 ô: 100.000 × 100 = <b>10 triệu</b> phép cộng, và chỉ cần giữ một hàng.", "Each position fills at most 100 cells: 100,000 × 100 = <b>10 million</b> additions, keeping a single row."],
      ["Khi luật chỉ nối hai ô <b>kề nhau</b>, hãy gom các cách điền theo <b>số cuối cùng</b>.", "When a rule only links <b>neighbours</b>, group the fillings by their <b>last value</b>."], { row: n - 1, lines: [5] });
    return { answer, steps, A, T, used };
  },

  draw(st, g, { A, T, used, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    note("cap", ["giới hạn của từng vị trí", "limit of each position"]);
    cells("a", A, (v, i) => (st.row === i ? "g0!" : ""));
    if (st.one) { cells("o", st.one, () => "g2", { idx: false }); note("on", ["một mảng hợp lệ", "one valid array"], { c: "g2" }); }
    if (st.row !== undefined) {
      const m = Math.min(6, used), rows = A.map((c, i) => Array.from({ length: m }, (_, j) => (i > st.row || (st.cell && i === st.row && j + 1 !== st.cell) ? "" : j < c ? T[i][j + 1] : "×")));
      note("tc", ["số cách, theo số cuối cùng", "ways, by last number"]);
      const from = (i, j) => st.cell && i === st.row - 1 && Math.abs(j + 1 - st.cell) <= 1;
      table("t", rows, (v, i, j) => (v === "×" ? "-" : from(i, j) ? "g1!" : i === st.row && (!st.cell || j + 1 === st.cell) ? (st.done ? "g2" : "g0") + (st.cell ? "!" : "") : i > st.row ? "-" : ""), { top: Array.from({ length: m }, (_, j) => j + 1), side: A.map((_, i) => [`ô ${i}`, `cell ${i}`]), sw: 48, max: 56 });
      if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    }
    g.text("floor", 0, y, "");
  },
};
