const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1413, Minimum Value to Get Positive Step by Step Sum. The start value only shifts every running sum by the same amount, so the lowest running sum alone decides it. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 3 to 8 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[-3, 2, -3, 4, 2]] },
    ex1: { name: ["Không bao giờ tụt xuống dưới 1", "Never drops below 1"], input: [[1, 2, 3]] },
    ex2: { name: ["Thấp nhất ở cuối", "Lowest at the end"], input: [[2, -4, 1, -3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 8), () => r(-5, 5))];
  },
  code: [
    "running = lowest = 0",
    "for x in nums:",
    "    running += x",
    "    lowest = min(lowest, running)",
    "return 1 - lowest",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, P = [0], M = [0]; for (const x of A) { P.push(P.at(-1) + x); M.push(Math.min(M.at(-1), P.at(-1))); }
    const low = M[n], answer = 1 - low, at = P.indexOf(low), toy = n <= 9 && Math.max(...P.map(Math.abs)) < 60;
    // Independent check: try 1, 2, 3, … and replay.
    let s = 1; while (P.some((p, i) => i && p + s < 1)) s++; if (s !== answer) throw new Error("differs from trying every start");
    const sum = P[n], f = P.findIndex((p, i) => i && p + 1 < 1);
    push(0, ["Bắt đầu từ mấy để không tụt dưới 1?", "What start keeps it from falling below 1?"], ["Cộng dần từng số vào. Tổng đang chạy <b>lúc nào cũng phải từ 1 trở lên</b>. Tìm số bắt đầu dương nhỏ nhất.", "Add the numbers one by one. The running total must <b>always be at least 1</b>. Find the smallest positive start."], { base: 0, upto: 0 });
    push(0, [`Bắt đầu từ ${num(answer)}`, `Start at ${numE(answer)}`], [`Lúc thấp nhất, tổng vừa đúng <b>${num(low + answer)}</b>.`, `At its lowest the total is exactly <b>${numE(low + answer)}</b>.`], { base: answer, upto: n, at });
    push(1, f > 0 ? ["Bắt đầu từ 1 thôi?", "Just start at 1?"] : ["Thử lần lượt 1, 2, 3, …?", "Try 1, 2, 3, … in turn?"], f > 0 ? [`Tụt xuống <b>${num(P[f] + 1)}</b> sau ${num(f)} số. Thử tiếp 2, 3, … rồi cộng lại từ đầu thì mất ${num(answer)} lượt; đáp án có thể lên tới <b>10.001</b>.`, `It falls to <b>${numE(P[f] + 1)}</b> after ${numE(f)} number${es(f)}. Trying 2, 3, … and adding again takes ${numE(answer)} rounds; the answer can reach <b>10,001</b>.`] : ["Ở đây 1 đã được. Nhưng đáp án có thể lên tới <b>10.001</b>, thử từng số thì rất lâu.", "Here 1 already works. But the answer can reach <b>10,001</b>, and trying each start is slow."], { base: 1, upto: n });
    push(1, ["Số bắt đầu chỉ nâng cả hình lên", "The start only lifts the whole picture"], ["Bắt đầu cao hơn 1 thì mọi tổng đều cao hơn 1. Vậy chỉ cần nâng cho <b>điểm thấp nhất</b> vừa chạm 1.", "Starting 1 higher lifts every total by 1. So lift just enough for the <b>lowest point</b> to reach 1."], { base: 0, upto: 0 });
    if (toy) { push(2, ["Cộng thử từ 0", "Add up from 0"], ["Thấp nhất tới giờ là 0, tính cả lúc chưa cộng gì.", "The lowest so far is 0, counting the moment before adding."], { base: 0, upto: 0, run: true, low: 0, at: 0, lines: [0] });
      A.forEach((x, i) => { const up = M[i + 1] < M[i]; push(2, [`${x < 0 ? "Trừ" : "Cộng"} ${num(Math.abs(x))}: còn ${num(P[i + 1])}`.replace(x < 0 ? "" : "còn", x < 0 ? "" : "được"), `${x < 0 ? "Subtract" : "Add"} ${numE(Math.abs(x))}: ${numE(P[i + 1])}`], up ? [`Thấp nhất mới: <b>${num(M[i + 1])}</b>.`, `A new lowest: <b>${numE(M[i + 1])}</b>.`] : [`Thấp nhất vẫn là ${num(M[i + 1])}.`, `The lowest is still ${numE(M[i + 1])}.`], { base: 0, upto: i + 1, now: i + 1, run: true, low: M[i + 1], at: P.indexOf(M[i + 1]), lines: [1, 2, 3] }); });
      push(2, [`Nâng lên 1 − (${num(low)}) = ${num(answer)}`.replace("(0)", "0"), `Lift by 1 − (${numE(low)}) = ${numE(answer)}`.replace("(0)", "0")], ["Điểm thấp nhất chạm đúng 1, các điểm khác đều cao hơn hoặc bằng.", "The lowest point lands exactly on 1, and all others are at least as high."], { base: answer, upto: n, at, lines: [4] }); }
    else push(2, ["Cộng dần, nhớ số thấp nhất", "Add up, remember the lowest"], [`Thấp nhất là ${num(low)}.`, `The lowest is ${numE(low)}.`], { base: 0, upto: n, lines: [1, 2, 3] });
    end([`Bắt đầu từ <b>${num(answer)}</b>.`, `Start at <b>${numE(answer)}</b>.`], ["Đi một lượt: <b>O(n)</b> thời gian, <b>O(1)</b> bộ nhớ.", "One pass: <b>O(n)</b> time, <b>O(1)</b> memory."], ["Điều kiện phải đúng <b>ở mọi bước</b>? Chỉ cần xem bước xấu nhất. Bài 1732 cũng theo dõi tổng chạy như vậy.", "Must a condition hold <b>at every step</b>? Only the worst step matters. Problem 1732 follows a running sum the same way."], { base: answer, upto: n, at });
    return { answer, steps, A, P, n, toy, answer };
  },

  draw(st, g, { A, P, n, toy, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const neg = (v) => String(v).replace("-", "−");
    if (!toy) note("b", ["(mảng không tiện vẽ)", "(array not practical to draw)"]); else {
      const c = Math.min(48, (W - 14) / (n + 1)), X = (i) => W / 2 + (i - n / 2) * c, H = 150, lo = Math.min(0, ...P), hi = Math.max(1, ...P) + answer, u = (H - 30) / (hi - lo), zero = y + 62 + hi * u;
      P.forEach((p, i) => { if (i) g.box("a" + i, X(i), y + 18, c - 5, 32, { t: (A[i - 1] > 0 ? "+" : "") + neg(A[i - 1]), size: Math.min(16, c * .42), bold: true, r: 6, ...look(i === st.now ? "g1#" : "g0") }); else g.text("a0", X(0), y + 18, ["đầu", "start"], { size: 13 }); });
      g.line("one", X(0) - c / 2, zero - u, X(n) + c / 2, zero - u, { c: "g2", w: 1.8, dash: true, layer: 0 });
      g.line("ax", X(0) - c / 2, zero, X(n) + c / 2, zero, { c: "soft", w: 2 });
      P.forEach((p, i) => { if (i > st.upto) return; const v = p + st.base, h = Math.max(3, Math.abs(v) * u), bad = !st.run && i && v < 1; g.box("b" + i, X(i), v >= 0 ? zero - h / 2 : zero + h / 2, c - 12, h, { r: 3, ...look(i === st.at ? (st.run ? "g3#" : "g2#") : bad ? "red#" : i === st.now ? "g1" : "g0") }); g.text("v" + i, X(i), v > 0 ? zero - h - 10 : zero + h + (v ? 11 : 8), neg(v), { size: 14, bold: true, c: bad ? "red" : "ink" }); });
      y = zero - lo * u + 26;
      note("k", st.run ? [`tím: thấp nhất tới giờ, ${neg(st.low)}`, `purple: lowest so far, ${neg(st.low)}`] : ["cột: tổng đang chạy    nét đứt: mức 1", "bars: running total    dashed: level 1"], { size: 13 });
    }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
