const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1310, XOR Queries of a Subarray. XOR undoes itself, since a number XOR itself is 0. So two prefix values cancel everything before the range, and each question is a single operation. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays and ranges.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 3, 6, 1, 4], [[1, 3], [0, 2], [2, 4]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 3, 4, 8], [[0, 1], [1, 2], [0, 3], [3, 3]]] },
    ex1: { name: ["Số giống nhau thì triệt tiêu", "Equal numbers cancel"], input: [[5, 5, 5, 5], [[0, 1], [0, 2], [1, 3], [0, 3]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 8); return [arr(n, () => r(1, 15)), arr(r(1, 5), () => { const a = r(0, n - 1); return [a, r(a, n - 1)]; })];
  },
  code: [
    ["P[0] = 0,     P[i + 1] = P[i] XOR arr[i]          (XOR của i + 1 số đầu)", "P[0] = 0,     P[i + 1] = P[i] XOR arr[i]          (XOR of the first i + 1 numbers)"],
    ["với mỗi câu hỏi [l, r]:", "for each question [l, r]:"],
    ["    trả lời = P[r + 1] XOR P[l]          (phần trước l triệt tiêu)", "    answer = P[r + 1] XOR P[l]          (everything before l cancels)"],
    ["trả về các câu trả lời", "return the answers"],
  ],

  record([A, Q]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, P = [0]; A.forEach((v) => P.push((P[P.length - 1] ^ v) >>> 0)); const answer = Q.map(([l, r]) => (P[r + 1] ^ P[l]) >>> 0), sm = n <= 9 && Q.length <= 7 && A.every((v) => v < 128), wk = Q.reduce((a, [l, r]) => a + r - l + 1, 0), few = Q.length <= 8, tx = answer.map((v) => num(v)).join("; "), te = answer.map((v) => numE(v)).join(", "), W8 = Math.max(...A, 1).toString(2).length, bn = (v) => v.toString(2).padStart(W8, "0");
    push(0, ["XOR của từng đoạn", "The XOR of each range"], ["Mỗi câu hỏi [l, r]: XOR tất cả các số từ vị trí l tới r. XOR so từng bit: <b>khác nhau thì 1, giống nhau thì 0</b>.", "Each question [l, r]: XOR all numbers from place l to r. XOR compares bits: <b>different gives 1, equal gives 0</b>."], { k: 0 });
    push(0, few ? [`Trả lời: ${tx}`, `Answers: ${te}`] : [`${num(Q.length)} câu trả lời`, `${numE(Q.length)} answers`], ["Mỗi câu hỏi một con số.", "One number per question."], { k: Q.length });
    push(1, ["XOR lại từng số cho mỗi câu hỏi?", "XOR the numbers again for each question?"], [`Ở đây đã phải đọc ${num(wk)} số. Với 30.000 số và 30.000 câu hỏi là gần <b>1 tỉ</b>.`, `Here that reads ${numE(wk)} number${es(wk)}. With 30,000 numbers and 30,000 questions it is nearly <b>1 billion</b>.`], { k: 0 });
    push(2, ["XOR tự hủy chính nó", "XOR undoes itself"], ["<b>x XOR x = 0</b>. Nên giống như tổng tiền tố: lấy phần tới r, XOR với phần trước l, thì <b>đoạn chung biến mất</b>.", "<b>x XOR x = 0</b>. So, as with prefix sums: take everything up to r, XOR what lies before l, and the <b>shared part vanishes</b>."], { k: 0, lines: [0] });
    if (sm) { push(2, ["Dựng dãy P", "Build P"], [`Ví dụ: P[1] = 0 XOR ${A[0]} = ${P[1]}${n > 1 ? `, P[2] = ${P[1]} XOR ${A[1]} = <b>${P[2]}</b>` : ""}.`, `For example P[1] = 0 XOR ${A[0]} = ${P[1]}${n > 1 ? `, P[2] = ${P[1]} XOR ${A[1]} = <b>${P[2]}</b>` : ""}.`], { k: 0, p: 1, lines: [0] }); Q.forEach(([l, r], i) => push(2, [`[${l}, ${r}] → ${answer[i]}`, `[${l}, ${r}] → ${answer[i]}`], [`${P[r + 1]} XOR ${P[l]} = <b>${answer[i]}</b>.${l ? ` ${l} số đầu có trong cả hai nên triệt tiêu.` : " Đoạn bắt đầu từ đầu dãy, P[0] = 0."}`, `${P[r + 1]} XOR ${P[l]} = <b>${answer[i]}</b>.${l ? ` The first ${l === 1 ? "number is" : `${l} numbers are`} in both, so ${l === 1 ? "it cancels" : "they cancel"}.` : " The range starts at the beginning, P[0] = 0."}`], { k: i + 1, i, p: 1, l, r, bt: [bn(P[r + 1]), bn(P[l]), bn(answer[i])], lines: [1, 2] })); } else push(2, ["Dựng P một lần, mỗi câu một phép XOR", "Build P once, then one XOR per question"], ["Đoạn dài hay ngắn cũng vậy.", "However long the range is."], { k: 0, lines: [0, 1, 2] });
    end([few ? `<b>${tx}</b>.` : `Đã trả lời ${num(Q.length)} câu.`, few ? `<b>${te}</b>.` : `${numE(Q.length)} answered.`], ["Dựng P một lượt, mỗi câu một phép: <b>O(n + q)</b>.", "One pass for P, one operation per question: <b>O(n + q)</b>."], ["Mẹo tiền tố dùng được cho mọi phép tính <b>đảo ngược được</b>. XOR là phép ngược của chính nó.", "Prefixes work for any operation you <b>can undo</b>. XOR is its own inverse."], { k: Q.length, p: 1, lines: [3] });
    return { answer, steps, A: sm ? A : [], P: sm ? P : [], Q: sm ? Q : [], n, sm, tx: few && tx.length < 30 ? tx : "✓", te: few && te.length < 30 ? te : "✓", answer };
  },

  draw(st, g, { A, P, Q, n, sm, tx, te, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá lớn để vẽ)", "(array too large to draw)"]); else { const sw = 34, u = Math.min(50, (W - sw - 8) / (n + 1)), x0 = Math.max(sw, W / 2 - ((n + 1) * u) / 2 + 12), X = (i) => x0 + (i + 0.5) * u, y1 = y + 30, y2 = y1 + 44; A.forEach((v, i) => { const w = st.l != null && i >= st.l && i <= st.r, c = st.l != null && i < st.l; g.text("i" + i, X(i + 1), y1 - 23, String(i), { size: 12, c: "soft" }); g.box("a" + i, X(i + 1), y1, u - 6, 32, { t: String(v), size: 16.5, bold: true, r: 7, c: w ? "g2" : c ? "soft" : "g0", fill: "tint", on: w, dash: c }); }); if (st.p) { g.text("lp", x0 - 6, y2, "P", { size: 14, bold: true, c: "soft", a: "end" }); P.forEach((v, i) => { const hi = st.r != null && i === st.r + 1, lo = st.l != null && i === st.l; g.box("p" + i, X(i), y2, u - 6, 29, { t: String(v), size: 15, bold: true, r: 7, c: hi ? "g2" : lo ? "g1" : "g3", fill: "tint", on: hi || lo }); }); y = y2 + 24; } else y = y1 + 26; if (st.bt) { const L = st.bt[0].length, w = 23, xb = W / 2 - (L * w) / 2; st.bt.forEach((s, r) => { const yy = y + 12 + r * 25 + (r === 2 ? 5 : 0); [...s].forEach((c, i) => g.box("t" + r + "_" + i, xb + (i + 0.5) * w, yy, w - 3, 21, { t: c, size: 13.5, bold: c === "1", r: 4, c: c === "1" ? ["g2", "g1", "g2"][r] : "line", fill: c === "1" ? "tint" : "pane", on: r === 2 && c === "1" })); }); g.text("xo", xb - 10, y + 37, "XOR", { size: 12.5, c: "soft", a: "end" }); y += 90; } if (st.k) chips("q", Q.map(([l, r], i) => `[${l}, ${r}]` + (i < st.k ? ` = ${answer[i]}` : "")), (v, i) => (i === st.i ? "g2!" : i < st.k ? "g2" : "line"), { size: 14, h: 27 }); }
    if (st.done) ans([tx, te]);
    g.text("floor", 0, y, "");
  },
};
