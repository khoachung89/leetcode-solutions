const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 974, Subarray Sums Divisible by K. Mark every gap between numbers with the remainder of the sum so far. A piece between two gaps is divisible exactly when both marks are the same. Viewers play, pause, step or scrub, switch language, change speed and try random short rows, a small k, negatives too.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 1, -4, 5, 2, 3], 5] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[4, 5, 0, -2, -3, 1], 5] },
    ex1: { name: ["Toàn số âm", "All negative"], input: [[-1, -2, -3, -4], 3] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 8), () => r(-9, 9)), r(2, 7)];
  },
  code: [
    ["đếm[0] = 1,     tổng = 0,     kết quả = 0", "count[0] = 1,     sum = 0,     result = 0"],
    ["với mỗi số x:", "for each number x:"],
    ["    dư = (tổng + x) chia k lấy dư,     luôn từ 0 tới k − 1", "    rem = (sum + x) mod k,     always from 0 to k − 1"],
    ["    kết quả += đếm[dư]", "    result += count[rem]"],
    ["    đếm[dư] += 1", "    count[rem] += 1"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, R = [0], cn = new Map([[0, 1]]), S = []; let t = 0, answer = 0; A.forEach((x, i) => { const o = t + x; t = ((o % k) + k) % k; const c = cn.get(t) || 0; answer += c; S.push({ i, x, o, t, c, s: answer }); cn.set(t, c + 1); R.push(t); }); const sm = n <= 9 && k <= 10 && A.every((x) => Math.abs(x) < 1000), sg = (v) => (v < 0 ? `− ${-v}` : `+ ${v}`), m = (v) => String(v).replace("-", "−"), ps = []; if (sm) for (let i = 0; i <= n; i++) for (let j = i + 1; j <= n; j++) if (R[i] === R[j]) ps.push([i, j]);
    push(0, [`Đếm đoạn có tổng chia hết cho ${num(k)}`, `Count pieces whose sum divides by ${numE(k)}`], [`Đoạn gồm các số liền nhau, ít nhất một số. Dãy có thể có <b>số âm</b>.`, `A piece is one or more numbers in a row. The numbers may be <b>negative</b>.`], { p: 0 });
    push(0, [`Có ${num(answer)} đoạn`, `There ${answer === 1 ? "is 1 piece" : `are ${numE(answer)} pieces`}`], [sm && answer ? "Mỗi vòng cung ôm một đoạn có tổng chia hết." : "Xem các bước sau.", sm && answer ? "Each arc spans one piece whose sum divides." : "See the next steps."], { p: 0, all: 1 });
    push(1, ["Cộng thử từng đoạn?", "Add up every piece?"], [`${num(n)} số có ${num(n * (n + 1) / 2)} đoạn. Với 30.000 số là khoảng <b>450 triệu</b> đoạn.`, `${numE(n)} number${es(n)} make${n === 1 ? "s" : ""} ${numE(n * (n + 1) / 2)} piece${es(n * (n + 1) / 2)}. With 30,000 numbers it is about <b>450 million</b>.`], { p: 0 });
    push(2, ["Hai vạch cùng số dư", "Two gaps with the same remainder"], ["Ở mỗi khe, ghi <b>tổng từ đầu tới đó chia k dư mấy</b>. Tổng của một đoạn là hiệu hai khe, nên nó chia hết đúng khi <b>hai khe cùng số dư</b>.", "At each gap write <b>the remainder of the sum so far</b>. A piece's sum is the difference of two gaps, so it divides exactly when <b>both remainders match</b>."], { p: 1, s: 0, lines: [0] });
    if (sm) S.forEach((q) => push(2, [q.c ? `Dư ${q.t}: đã gặp ${q.c} lần, thêm ${q.c} đoạn` : `Dư ${q.t}: chưa gặp bao giờ`, q.c ? `Remainder ${q.t}: seen ${q.c} time${es(q.c)}, ${q.c} more piece${es(q.c)}` : `Remainder ${q.t}: not seen before`], [`${m(q.o - q.x)} ${sg(q.x)} = ${m(q.o)}, chia ${k} dư <b>${q.t}</b>.${q.o < 0 ? " Số âm thì cộng thêm k cho tới khi không âm." : ""}`, `${m(q.o - q.x)} ${sg(q.x)} = ${m(q.o)}, remainder <b>${q.t}</b> mod ${k}.${q.o < 0 ? " If negative, add k until it is not." : ""}`], { p: q.i + 2, u: q.i + 1, s: q.s, lines: [2, 3, 4] })); else push(2, ["Đi qua dãy một lần", "One walk over the row"], [`${num(n)} số, ${num(k)} số dư.`, `${numE(n)} number${es(n)}, ${numE(k)} remainders.`], { p: 0, lines: [1, 2, 3, 4] });
    end([`Có <b>${num(answer)}</b> đoạn.`, `There ${answer === 1 ? "is" : "are"} <b>${numE(answer)}</b> piece${es(answer)}.`], ["Một lượt đi và một bảng đếm: <b>O(n + k)</b>.", "One walk and one count table: <b>O(n + k)</b>."], ["Tổng của đoạn = hiệu hai tổng đầu dãy. Biến câu hỏi về đoạn thành <b>đếm cặp giống nhau</b>.", "A piece's sum = a difference of two running sums. Turn pieces into <b>counting equal pairs</b>."], { p: n + 1, all: 1 });
    return { answer, steps, A: sm ? A : [], k, R: sm ? R : [], ps, n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, k, R, ps, n, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(dãy quá dài để vẽ)", "(row too long to draw)"]); else { const u = Math.min(46, (W - 34) / n), X = (i) => W / 2 + (i - n / 2) * u, K = ["g0", "g1", "g2", "g3", "g4", "red", "g0", "g1", "g2", "g3"], mx = Math.max(1, ...ps.map(([a, b]) => b - a)), hh = 24 + mx * 7, y1 = y + hh + 16, y2 = y1 + 38, r = Math.min(13, u / 2 - 1.5), sh = ps.filter(([a, b]) => (st.all ? true : st.u === b)), old = st.all ? [] : ps.filter(([a, b]) => b < (st.u || 0)); old.forEach(([a, b]) => g.line("o" + a + "_" + b, X(a), y1 - r - 1, X(b), y1 - r - 1, { c: "line", w: 1.3, bend: 14 + (b - a) * 7, layer: 0 })); sh.forEach(([a, b]) => g.line("p" + a + "_" + b, X(a), y1 - r - 1, X(b), y1 - r - 1, { c: K[R[a]], w: st.all ? 2 : 3, bend: 14 + (b - a) * 7, layer: 0 })); for (let i = 0; i <= n; i++) { const on = i < st.p || st.all; g.line("t" + i, X(i), y1 + r, X(i), y2 + 17, { c: "line", w: 1.5, layer: 0 }); g.box("r" + i, X(i), y1, 2 * r, 2 * r, { t: on ? String(R[i]) : "", size: Math.max(11, r), bold: true, r, c: on ? K[R[i]] : "line", fill: on ? "tint" : "pane", on: st.u === i }); } A.forEach((v, i) => { const s = String(v).replace("-", "−"); g.box("a" + i, X(i + 0.5), y2, u - 7, 30, { t: s, size: Math.max(11, Math.min(16, ((u - 10) / s.length) * 1.6)), bold: true, r: 6, c: "soft", fill: "pane", on: st.u === i + 1 }); }); y = y2 + 25; note("lg", [`vòng tròn: tổng tới đó chia ${k} dư mấy`, `circles: sum so far mod ${k}`], { size: 12.5, c: "soft" }); if (st.s != null) note("s", [`số đoạn: ${st.s}`, `pieces: ${st.s}`], { size: 15, bold: true, c: "g2" }); }
    if (st.done) ans([`${out} đoạn`, `${outE} piece${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
