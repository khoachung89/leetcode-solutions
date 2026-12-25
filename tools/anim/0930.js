const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 930, Binary Subarrays With Sum. Write the running sum at every gap. A piece has the wanted sum exactly when its two gaps differ by the goal, so at each gap just count the earlier ones that fit. Viewers play, pause, step or scrub, switch language, change speed and try random short rows of 0 and 1.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 0, 1, 1, 0, 1], 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 0, 1, 0, 1], 2] },
    ex1: { name: ["Toàn số 0", "All zeros"], input: [[0, 0, 0, 0], 0] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 9); return [arr(n, () => r(0, 1)), r(0, Math.min(n, 4))];
  },
  code: [
    ["đếm[0] = 1,     tổng = 0,     kết quả = 0", "count[0] = 1,     sum = 0,     result = 0"],
    ["với mỗi số x:", "for each number x:"],
    ["    tổng += x", "    sum += x"],
    ["    cần = tổng − mục tiêu,     cần ≥ 0 thì kết quả += đếm[cần]", "    need = sum − goal,     if need ≥ 0: result += count[need]"],
    ["    đếm[tổng] += 1", "    count[sum] += 1"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, R = [0], cn = Array(n + 2).fill(0), S = []; cn[0] = 1; let t = 0, answer = 0; A.forEach((x, i) => { t += x; const w = t - k, c = w >= 0 ? cn[w] : 0; answer += c; cn[t]++; R.push(t); S.push({ i, x, t, w, c, s: answer }); }); const sm = n <= 10, ps = []; if (sm) for (let i = 0; i <= n; i++) for (let j = i + 1; j <= n; j++) if (R[j] - R[i] === k) ps.push([i, j]);
    push(0, [`Đếm đoạn có tổng đúng bằng ${num(k)}`, `Count pieces with sum exactly ${numE(k)}`], ["Dãy chỉ gồm 0 và 1. Đoạn là các số liền nhau, ít nhất một số.", "The row holds only 0 and 1. A piece is one or more numbers in a row."], { p: 0 });
    push(0, [`Có ${num(answer)} đoạn`, `There ${answer === 1 ? "is 1 piece" : `are ${numE(answer)} pieces`}`], [sm && answer ? "Mỗi vòng cung ôm một đoạn." : answer ? "Xem các bước sau." : "Không đoạn nào có tổng như vậy.", sm && answer ? "Each arc spans one piece." : answer ? "See the next steps." : "No piece has this sum."], { p: 0, all: 1 });
    push(1, ["Cộng thử từng đoạn?", "Add up every piece?"], [`${num(n)} số có ${num(n * (n + 1) / 2)} đoạn. Với 30.000 số là khoảng <b>450 triệu</b> đoạn.`, `${numE(n)} number${es(n)} make${n === 1 ? "s" : ""} ${numE(n * (n + 1) / 2)} piece${es(n * (n + 1) / 2)}. With 30,000 numbers it is about <b>450 million</b>.`], { p: 0 });
    push(2, ["Tổng của đoạn = hiệu hai khe", "A piece's sum = a difference of two gaps"], [`Ở mỗi khe ghi <b>tổng từ đầu tới đó</b>. Đứng ở khe có tổng T, chỉ cần hỏi: đã có mấy khe ghi <b>T − ${num(k)}</b>?`, `At each gap write <b>the sum so far</b>. Standing at a gap with sum T, just ask: how many earlier gaps say <b>T − ${numE(k)}</b>?`], { p: 1, s: 0, lines: [0] });
    if (sm) S.forEach((q) => push(2, [q.w < 0 ? `Tổng ${q.t}: chưa đủ ${k}` : `Tổng ${q.t}: tìm khe ghi ${q.w}, có ${q.c}`, q.w < 0 ? `Sum ${q.t}: still below ${k}` : `Sum ${q.t}: gaps saying ${q.w}: ${q.c}`], [q.w < 0 ? "Chưa đoạn nào kết thúc ở đây." : q.c ? `Thêm <b>${q.c}</b> đoạn kết thúc ở đây.` : "Không có khe nào như vậy.", q.w < 0 ? "No piece ends here yet." : q.c ? `<b>${q.c}</b> more piece${es(q.c)} end${q.c === 1 ? "s" : ""} here.` : "There is no such gap."], { p: q.i + 2, u: q.i + 1, w: q.w, s: q.s, lines: [2, 3, 4] })); else push(2, ["Đi qua dãy một lần", "One walk over the row"], [`${num(n)} số.`, `${numE(n)} numbers.`], { p: 0, lines: [1, 2, 3, 4] });
    end([`Có <b>${num(answer)}</b> đoạn.`, `There ${answer === 1 ? "is" : "are"} <b>${numE(answer)}</b> piece${es(answer)}.`], ["Một lượt đi, mỗi bước một lần tra: <b>O(n)</b>.", "One walk, one lookup per step: <b>O(n)</b>."], ["\"Đoạn có tổng bằng K\" → <b>đếm tổng đầu dãy bằng T − K</b>. Số 0 liền nhau cũng tự được tính đủ.", "\"Pieces with sum K\" → <b>count running sums equal to T − K</b>. Zeros in a row are handled by themselves."], { p: n + 1, all: 1 });
    return { answer, steps, A: sm ? A : [], R: sm ? R : [], ps, n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, R, ps, n, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(dãy quá dài để vẽ)", "(row too long to draw)"]); else { const u = Math.min(46, (W - 34) / n), X = (i) => W / 2 + (i - n / 2) * u, K = ["g0", "g1", "g2", "g3", "g4", "red"], mx = Math.max(1, ...ps.map(([a, b]) => b - a)), hh = 24 + mx * 7, y1 = y + hh + 16, y2 = y1 + 38, r = Math.min(13, u / 2 - 1.5); if (!st.all) ps.filter(([a, b]) => b < (st.u || 0)).forEach(([a, b]) => g.line("o" + a + "_" + b, X(a), y1 - r - 1, X(b), y1 - r - 1, { c: "line", w: 1.3, bend: 14 + (b - a) * 7, layer: 0 })); ps.filter(([a, b]) => st.all || st.u === b).forEach(([a, b]) => g.line("p" + a + "_" + b, X(a), y1 - r - 1, X(b), y1 - r - 1, { c: st.all ? K[R[a] % 6] : "g2", w: st.all ? 2 : 3, bend: 14 + (b - a) * 7, layer: 0 })); for (let i = 0; i <= n; i++) { const on = i < st.p || st.all, hit = st.u != null && i < st.u && R[i] === st.w; g.line("t" + i, X(i), y1 + r, X(i), y2 + 17, { c: "line", w: 1.5, layer: 0 }); g.box("r" + i, X(i), y1, 2 * r, 2 * r, { t: on ? String(R[i]) : "", size: Math.max(11, r), bold: true, r, c: !on ? "line" : st.u === i ? "g1" : hit ? "g2" : st.all ? K[R[i] % 6] : "soft", fill: on ? "tint" : "pane", on: st.u === i || hit }); } A.forEach((v, i) => g.box("a" + i, X(i + 0.5), y2, u - 7, 30, { t: String(v), size: 16, bold: true, r: 6, c: v ? "g3" : "soft", fill: v ? "tint" : "pane", on: st.u === i + 1 })); y = y2 + 25; note("lg", ["vòng tròn: tổng từ đầu tới đó", "circles: the sum so far"], { size: 12.5, c: "soft" }); if (st.s != null) note("s", [`số đoạn: ${st.s}`, `pieces: ${st.s}`], { size: 15, bold: true, c: "g2" }); }
    if (st.done) ans([`${out} đoạn`, `${outE} piece${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
