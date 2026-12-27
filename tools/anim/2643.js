const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2643, Row With Maximum Ones. With only 0 and 1 in a row, the number of ones is its sum. Go from top to bottom and replace the best row only when a sum is strictly larger, so the first of the tied rows stays. Viewers play, pause, step or scrub, switch language, change speed and try random small 0/1 matrices.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 0, 1, 0], [1, 1, 0, 1], [0, 1, 0, 0], [1, 0, 1, 1]]] },
    ex1: { name: ["Toàn số 0", "All zeros"], input: [[[0, 0], [0, 0]]] },
    ex2: { name: ["Hàng cuối nhiều nhất", "The last row wins"], input: [[[0, 0, 0], [0, 1, 0], [0, 1, 1]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(2, 5), n = r(2, 5); return [arr(m, () => arr(n, () => r(0, 1)))];
  },
  code: [
    "best_row, best_count = 0, -1",
    "for i, row in enumerate(mat):",
    "    ones = sum(row)",
    "    if ones > best_count:",
    "        best_row, best_count = i, ones",
    "return [best_row, best_count]",
  ],

  record([M]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = M.length, n = M[0].length, C = M.map((v) => v.filter((x) => x === 1).length), top = Math.max(...C), S = []; let b = -1; C.forEach((c, i) => { const o = b; if (o < 0 || c > C[o]) b = i; S.push({ i, c, o, b }); }); const answer = [b, C[b]]; if (C.indexOf(top) !== b || C[b] !== top) throw new Error("the pass differs from the first maximum");
    const lastTop = C.lastIndexOf(top), on = (k) => `${k} one${es(k)}`, sm = (i) => (n > 8 ? "" : M[i].join(" + ") + " = ");
    push(0, ["Hàng nào có nhiều số 1 nhất?", "Which row has the most ones?"], ["Trả về <b>số thứ tự của hàng</b> (đếm từ 0) và <b>bao nhiêu số 1</b> ở hàng đó. Nếu bằng nhau, chọn hàng <b>trên cùng</b>.", "Return <b>the row's index</b> (from 0) and <b>how many ones</b> it has. On a tie, take the <b>topmost</b> row."], { k: 0 });
    push(0, [`Hàng ${b}, có ${top} số 1`, `Row ${b}, with ${on(top)}`], [lastTop !== b ? `Hàng ${lastTop} cũng có ${top}, nhưng hàng ${b} <b>đứng trước</b>.` : "Không hàng nào khác có nhiều bằng.", lastTop !== b ? `Row ${lastTop} has ${top} too, but row ${b} <b>comes first</b>.` : "No other row has as many."], { k: m, b, fin: 1 });
    push(1, ["Bẫy: thay cả khi bằng nhau", "The trap: replacing on a tie"], lastTop !== b ? [`Viết <b>≥</b> thay vì <b>&gt;</b> thì hàng ${lastTop} đẩy hàng ${b} ra: <b>sai</b>, vì phải giữ hàng có số nhỏ hơn.`, `With <b>≥</b> instead of <b>&gt;</b>, row ${lastTop} pushes row ${b} out: <b>wrong</b>, since the smaller index must stay.`] : ["Ở đây không có hàng nào hòa ở vị trí cao nhất. Nếu có, viết <b>≥</b> thay vì <b>&gt;</b> sẽ chọn nhầm hàng dưới.", "Nothing ties for the top here. If it did, <b>≥</b> instead of <b>&gt;</b> would pick the lower row by mistake."], lastTop !== b ? { k: m, bad: lastTop } : { k: m });
    push(1, ["Đếm số 1 chính là tính tổng", "Counting ones is just adding"], ["Mỗi ô là 0 hoặc 1, nên <b>tổng của hàng</b> là số lượng số 1. Các hàng không sắp xếp nên phải đọc hết.", "Every cell is 0 or 1, so <b>the sum of a row</b> is its number of ones. The rows are in no order, so read them all."], { k: 0 });
    push(2, ["Chưa có hàng nào", "No row yet"], ["Số lượng tốt nhất bắt đầu từ <b>−1</b>, để hàng 0 luôn được nhận, kể cả khi toàn số 0.", "The best count starts at <b>−1</b>, so row 0 is always taken, even if it is all zeros."], { k: 0, b: -1, lines: [0] });
    S.forEach((s) => { const o = s.o < 0 ? -1 : C[s.o], up = s.b === s.i; push(2, up ? [`${s.c} > ${m0(o)}: hàng ${s.i} dẫn đầu`, `${s.c} > ${m0(o)}: row ${s.i} leads`] : [`${s.c} ${s.c === o ? "=" : "<"} ${o}: giữ hàng ${s.o}`, `${s.c} ${s.c === o ? "=" : "<"} ${o}: keep row ${s.o}`], [`${sm(s.i)}<b>${s.c}</b>.${s.c === o ? " Bằng nhau thì <b>không thay</b>." : ""}`, `${sm(s.i)}<b>${s.c}</b>.${s.c === o ? " On a tie <b>nothing changes</b>." : ""}`], { k: s.i + 1, now: s.i, b: s.b, lines: up ? [1, 2, 3, 4] : [1, 2, 3] }); });
    function m0(x) { return String(x).replace("-", "−"); }
    push(2, ["Đã đọc hết các hàng", "Every row is read"], [`Trả về <b>[${answer.join(", ")}]</b>.`, `Return <b>[${answer.join(", ")}]</b>.`], { k: m, b, fin: 1, lines: [5] });
    end([`<b>[${answer.join(", ")}]</b>: hàng ${b}, ${top} số 1.`, `<b>[${answer.join(", ")}]</b>: row ${b}, ${on(top)}.`], ["Đọc mỗi ô một lần: <b>O(m · n)</b> thời gian, <b>O(1)</b> bộ nhớ.", "Each cell is read once: <b>O(m · n)</b> time, <b>O(1)</b> memory."], ["Hòa thì giữ cái <b>đầu tiên</b>: so bằng <b>&gt;</b>. Hòa thì lấy cái <b>cuối</b>: so bằng <b>≥</b>.", "To keep the <b>first</b> on a tie, compare with <b>&gt;</b>. To take the <b>last</b>, compare with <b>≥</b>."], { k: m, b, fin: 1 });
    return { answer, steps, M, C, n };
  },

  draw(st, g, { M, C, n, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const h = 40, side = 60, c = Math.min(46, (W - side - 74) / n), x0 = (W - (side + n * c + 62)) / 2 + side, X = (j) => x0 + (j + .5) * c, xs = x0 + n * c + 34;
    g.text("sh", Math.min(W - 26, xs), y + 9, ["số 1", "ones"], { size: 13.5, bold: true, c: "ink" });
    y += 20;
    M.forEach((q, i) => { const yy = y + i * h + h / 2, win = i === st.b, bad = i === st.bad, now = i === st.now, col = bad ? "red" : win ? "g2" : now ? "g1" : "g0"; g.text("r" + i, x0 - 8, yy, [`hàng ${i}`, `row ${i}`], { size: 14, bold: true, a: "end", c: bad ? "red" : win ? "g2" : now ? "g1" : "ink" }); q.forEach((v, j) => g.box("c" + i + "_" + j, X(j), yy, c - 4, h - 6, { t: String(v), size: 17, bold: true, r: 6, c: v ? (st.k || now ? col : "g0") : "line", fill: v ? (now || win && st.fin || bad ? "solid" : "tint") : "pane", ink: v && (now || win && st.fin || bad) ? undefined : "ink" })); g.box("s" + i, xs, yy, 42, h - 6, { t: i < st.k ? String(C[i]) : "", size: 18, bold: true, r: 8, c: i < st.k ? (bad ? "red" : win ? "g2" : "line") : "line", fill: i < st.k && (win || bad) ? "solid" : "pane", ink: i < st.k && (win || bad) ? undefined : "ink", dim: i >= st.k }); });
    y += M.length * h + 6;
    if (st.b !== undefined && !st.done) note("b", st.b < 0 ? ["tốt nhất: hàng 0, số lượng −1", "best: row 0, count −1"] : [`tốt nhất: hàng ${st.b}, số lượng ${C[st.b]}`, `best: row ${st.b}, count ${C[st.b]}`], { size: 15, bold: true, c: "g2" });
    if (st.done) ans("[" + answer.join(", ") + "]");
    g.text("floor", 0, y, "");
  },
};
