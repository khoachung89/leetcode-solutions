const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1486, XOR Operation in an Array. XOR works on each binary column alone: a column ends at 1 exactly when an odd number of terms have a 1 there. Viewers play, pause, step or scrub, switch language, change speed and try random 3 to 6 terms, start from 0 to 9.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [4, 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [5, 0] },
    ex1: { name: ["Một số", "One number"], input: [1, 7] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(3, 6), r(0, 9)];
  },
  code: [
    "ans = 0",
    "for i in range(n):",
    "    ans ^= start + 2 * i    # the i-th term",
    "return ans",
  ],

  record([n, s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const A = [], pre = []; let x = 0; for (let i = 0; i < n; i++) { A.push(s + 2 * i); x ^= A[i]; pre.push(x); } const answer = x, toy = n <= 7, B = Math.max(3, Math.max(...A).toString(2).length), sum = A.reduce((a, b) => a + b, 0);
    { let v = 0; for (let b = 0; b < 14; b++) if (A.filter((q) => (q >> b) & 1).length % 2) v += 1 << b; if (v !== answer) throw new Error("differs from counting ones per column"); }
    const bin = (v) => v.toString(2).padStart(B, "0");
    push(0, ["XOR cả một dãy số cách nhau 2", "XOR a run of numbers 2 apart"], [`Dãy có ${num(n)} số, bắt đầu từ ${num(s)}: ${A.slice(0, 6).map(num).join(", ")}${n > 6 ? ", …" : ""}. Tính XOR của tất cả.`, `There ${n === 1 ? "is" : "are"} ${numE(n)} term${es(n)} starting at ${numE(s)}: ${A.slice(0, 6).map(numE).join(", ")}${n > 6 ? ", …" : ""}. XOR them all.`], { upto: 0 });
    push(0, [`Kết quả: ${num(answer)}`, `The result: ${numE(answer)}`], ["Hàng cuối là kết quả viết ở <b>hệ nhị phân</b>.", "The last row is the result in <b>binary</b>."], { upto: n, v: answer });
    push(1, ["XOR là cộng?", "Is XOR the same as adding?"], sum !== answer ? [`Cộng lại được <b>${num(sum)}</b>, không phải ${num(answer)}. XOR <b>không nhớ</b> sang cột bên cạnh: 1 với 1 thành 0.`, `Adding gives <b>${numE(sum)}</b>, not ${numE(answer)}. XOR <b>never carries</b>: 1 and 1 make 0.`] : ["Ở đây tình cờ bằng nhau. Nhưng 3 XOR 5 là 6 chứ không phải 8: XOR <b>không nhớ</b> sang cột bên.", "They happen to agree here. But 3 XOR 5 is 6, not 8: XOR <b>never carries</b>."], { upto: 0 });
    push(1, ["Mỗi cột nhị phân tính riêng", "Each binary column stands alone"], ["Hai bit <b>khác nhau</b> ra 1, <b>giống nhau</b> ra 0. Gộp dần từng số vào kết quả, không cần tạo mảng.", "<b>Different</b> bits give 1, <b>equal</b> bits give 0. Fold the terms in one by one; no array is needed."], { upto: 0 });
    if (toy) { push(2, ["Bắt đầu từ 0", "Start from 0"], ["XOR với 0 không đổi gì.", "XOR with 0 changes nothing."], { upto: 0, v: 0, lines: [0] });
      A.forEach((a, i) => push(2, [`${num(i ? pre[i - 1] : 0)} XOR ${num(a)} = ${num(pre[i])}`, `${numE(i ? pre[i - 1] : 0)} XOR ${numE(a)} = ${numE(pre[i])}`], [`Số thứ ${num(i + 1)}: ${num(s)} + 2 × ${num(i)} = ${num(a)}. ${a ? "Cột nào của nó là 1 thì kết quả <b>đổi bit</b>." : "Số 0 không làm đổi gì."}`, `Term ${numE(i + 1)}: ${numE(s)} + 2 × ${numE(i)} = ${numE(a)}. ${a ? "Where it has a 1, the result <b>flips</b>." : "A 0 changes nothing."}`], { upto: i + 1, now: i, v: pre[i], flip: a, lines: [1, 2] })); }
    else push(2, ["Gộp từng số vào kết quả", "Fold the terms in"], [`${num(n)} số.`, `${numE(n)} terms.`], { lines: [1, 2] });
    end([`<b>${num(answer)}</b>.`, `<b>${numE(answer)}</b>.`], ["Gộp từng số một: <b>O(n)</b> thời gian, <b>O(1)</b> bộ nhớ.", "One fold per term: <b>O(n)</b> time, <b>O(1)</b> memory."], ["XOR: thứ tự <b>không quan trọng</b>, và số nào gặp <b>hai lần thì triệt tiêu</b>. Bài 136 dùng đúng điều này.", "With XOR the order <b>does not matter</b>, and a number met <b>twice cancels out</b>. Problem 136 uses exactly that."], { upto: n, v: answer });
    return { answer, steps, n, s, A, B, toy, bin };
  },

  draw(st, g, { n, A, B, toy, bin, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!toy) note("b", ["(dãy dài, không vẽ)", "(run too long to draw)"]); else {
      const h = 32, c = Math.min(38, (W - 110) / B), x0 = W / 2 - (B * c) / 2 + 34, X = (b) => x0 + b * c + c / 2, row = (k, v, Y, f) => [...bin(v)].forEach((d, b) => g.box(k + "-" + b, X(b), Y, c - 5, h - 5, { t: d, size: 15, bold: true, r: 5, ...look(f(d, b)) }));
      A.forEach((a, i) => { const Y = y + 16 + i * h, on = i === st.now, past = i < st.upto; g.text("n" + i, x0 - 16, Y, a, { size: 16, bold: true, a: "end", c: on ? "g1" : "ink" }); row("a" + i, a, Y, (d) => (on ? (d === "1" ? "g1#" : "g1") : past ? (d === "1" ? "g0" : "line") : d === "1" ? "g0" : "line")); });
      y += n * h + 4; g.line("s", x0 - 60, y, X(B - 1) + c / 2, y, { c: "soft", w: 2 }); y += 22;
      if (st.v !== undefined) { g.text("nr", x0 - 16, y, st.v, { size: 17, bold: true, a: "end", c: "g2" }); g.text("nx", x0 - 48, y, "XOR", { size: 12.5, a: "end" }); const F = st.flip ? bin(st.flip) : ""; row("r", st.v, y, (d, b) => (F[b] === "1" ? "g2#" : d === "1" ? "g2" : "line")); }
      y += 22;
    }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
