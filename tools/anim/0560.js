const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 560, Subarray Sum Equals K. The sum of a piece is one running sum minus an earlier one. So at each gap ask how often the value “sum so far minus k” has already appeared, and count that many pieces. Viewers play, pause, step or scrub, switch language, change speed and try random short rows with negatives.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, -3, 4, 2, 1, -2], 4] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3], 3] },
    ex1: { name: ["Có số âm, k bằng 0", "Negatives with k zero"], input: [[1, -1, 1, -1], 0] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 8), () => r(-5, 6)), r(-3, 8)];
  },
  code: [
    ["đếm = {0: 1},     tổng = 0,     kết quả = 0", "count = {0: 1},     sum = 0,     result = 0"],
    ["với mỗi số x:", "for each number x:"],
    ["    tổng += x", "    sum += x"],
    ["    kết quả += đếm[tổng − k] (chưa có thì 0)", "    result += count[sum − k] (0 if absent)"],
    ["    đếm[tổng] += 1", "    count[sum] += 1"],
    ["trả về kết quả", "return result"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, R = [0], cn = new Map([[0, 1]]), S = []; let t = 0, answer = 0; A.forEach((x, i) => { const o = t; t += x; const c = cn.get(t - k) || 0; answer += c; if (n <= 9) S.push({ i, x, o, t, w: t - k, c, s: answer }); cn.set(t, (cn.get(t) || 0) + 1); R.push(t); }); const sm = n <= 9 && R.every((v) => Math.abs(v) < 1000), ps = []; if (sm) for (let i = 0; i <= n; i++) for (let j = i + 1; j <= n; j++) if (R[j] - R[i] === k) ps.push([i, j]); const neg = A.some((v) => v < 0), par = (v, f) => (v < 0 ? `(${f(v)})` : f(v)), tot = n * (n + 1) / 2;
    push(0, [`Có mấy đoạn tổng bằng ${num(k)}?`, `How many pieces sum to ${numE(k)}?`], ["Đoạn gồm các số <b>liền nhau</b>, ít nhất một số. Dãy có thể có <b>số âm</b>. Vị trí khác nhau thì tính riêng.", "A piece is one or more numbers <b>in a row</b>. There may be <b>negative</b> numbers. Different places count separately."], { p: 0 });
    push(0, [`Có ${num(answer)} đoạn`, `There ${answer === 1 ? "is 1 piece" : `are ${numE(answer)} pieces`}`], [sm && answer ? "Mỗi vòng cung ôm một đoạn." : answer ? `Trong ${num(tot)} đoạn.` : "Không đoạn nào cho đúng tổng đó.", sm && answer ? "Each arc spans one piece." : answer ? `Out of ${numE(tot)} pieces.` : "No piece gives this sum."], { p: 0, all: 1 });
    push(1, neg ? ["Co giãn một cửa sổ?", "Stretch and shrink a window?"] : ["Cộng thử từng đoạn?", "Add up every piece?"], neg ? [`Không được: có số âm thì thêm số vào tổng <b>có khi lại giảm</b>, không biết nên co hay giãn. Còn cộng thử cả ${num(tot)} đoạn thì tốn n² bước.`, `No: with negatives adding a number may <b>lower the sum</b>, so we cannot tell which way to go. And adding up all ${numE(tot)} pieces takes n² steps.`] : [`${num(n)} số có <b>${num(tot)}</b> đoạn. Với 20.000 số là 200 triệu đoạn. Co giãn cửa sổ cũng không dùng được khi có số âm.`, `${numE(n)} number${es(n)} make${n === 1 ? "s" : ""} <b>${numE(tot)}</b> piece${es(tot)}; 20,000 numbers make 200 million. A sliding window fails once there are negatives.`], { p: 0 });
    push(2, ["Tổng của đoạn là hiệu hai tổng", "A piece is a difference of two sums"], ["Ở mỗi khe ghi <b>tổng từ đầu tới đó</b>. Đoạn giữa hai khe có tổng bằng hiệu hai số ấy. Đang ở một khe, chỉ cần hỏi: đã gặp số <b>tổng − k</b> mấy lần? Khe đầu tiên ghi 0.", "At each gap write <b>the sum so far</b>. The piece between two gaps sums to their difference. Standing at a gap just ask: how often did <b>sum − k</b> appear before? The first gap says 0."], { p: 1, s: 0, lines: [0] });
    if (sm) S.forEach((q) => push(2, [`Tổng ${num(q.t)}: tìm số ${num(q.w)} ở trước`, `Sum ${numE(q.t)}: look for ${numE(q.w)} before`], [`${num(q.t)} − ${par(k, num)} = <b>${num(q.w)}</b>, ${q.c ? `đã gặp ${q.c} lần nên thêm <b>${q.c}</b> đoạn kết thúc ở đây` : "chưa gặp bao giờ"}.`, `${numE(q.t)} − ${par(k, numE)} = <b>${numE(q.w)}</b>, ${q.c ? `seen ${q.c} time${es(q.c)}, so <b>${q.c}</b> more piece${es(q.c)} end${q.c === 1 ? "s" : ""} here` : "never seen"}.`], { p: q.i + 2, u: q.i + 1, s: q.s, lines: [2, 3, 4] })); else push(2, ["Đi qua dãy một lần", "One walk over the row"], [`${num(n)} số.`, `${numE(n)} numbers.`], { p: 0, lines: [1, 2, 3, 4] });
    end([`Có <b>${num(answer)}</b> đoạn.`, `There ${answer === 1 ? "is" : "are"} <b>${numE(answer)}</b> piece${es(answer)}.`], ["Một lượt đi và một bảng băm: <b>O(n)</b>.", "One walk and a hash table: <b>O(n)</b>."], ["Đếm đoạn theo tổng: ghi <b>tổng từ đầu</b>, rồi tìm <b>phần bù</b> đã gặp.", "To count pieces by sum: note <b>running sums</b> and look up <b>the missing part</b>."], { p: n + 1, all: 1 });
    return { answer, steps, A: sm ? A : [], R: sm ? R : [], ps, n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, R, ps, n, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(dãy quá dài để vẽ)", "(row too long to draw)"]); else { const u = Math.min(48, (W - 40) / n), X = (i) => W / 2 + (i - n / 2) * u, mx = Math.max(1, ...ps.map(([a, b]) => b - a)), hh = 22 + mx * 7, y1 = y + hh + 14, y2 = y1 + 42, bw = Math.min(34, u - 4), sh = ps.filter(([, b]) => (st.all ? true : st.u === b)), old = st.all ? [] : ps.filter(([, b]) => b < (st.u || 0)), src = new Set(st.all ? [] : sh.map((p) => p[0])), G = ["g2", "g1", "g3", "g4", "g0", "red"]; old.forEach(([a, b]) => g.line("o" + a + "_" + b, X(a), y1 - 14, X(b), y1 - 14, { c: "line", w: 1.3, bend: 14 + (b - a) * 7, layer: 0 })); sh.forEach(([a, b], q) => g.line("p" + a + "_" + b, X(a), y1 - 14, X(b), y1 - 14, { c: st.all ? G[q % 6] : "g2", w: st.all ? 2 : 3, bend: 14 + (b - a) * 7, layer: 0 })); for (let i = 0; i <= n; i++) { const on = i < st.p || st.all, s = String(R[i]).replace("-", "−"), cur = st.u === i; g.line("t" + i, X(i), y1 + 13, X(i), y2 + 17, { c: "line", w: 1.5, layer: 0 }); g.box("r" + i, X(i), y1, bw, 26, { t: on ? s : "", size: Math.max(11, Math.min(14.5, (bw - 4) / (s.length * 0.58))), bold: true, r: 13, c: cur ? "g1" : src.has(i) ? "g2" : on ? "g0" : "line", fill: cur || src.has(i) ? "solid" : on ? "tint" : "pane", layer: 1 }); } A.forEach((v, i) => { const s = String(v).replace("-", "−"); g.box("a" + i, X(i + 0.5), y2, u - 7, 30, { t: s, size: Math.max(11, Math.min(16, ((u - 10) / s.length) * 1.6)), bold: true, r: 6, c: "soft", fill: "pane", on: st.u === i + 1 }); }); y = y2 + 25; note("lg", ["số tròn ở khe: tổng từ đầu tới đó", "round numbers at the gaps: sum so far"], { size: 12.5, c: "soft" }); note("s", st.s != null ? [`số đoạn: ${st.s}`, `pieces: ${st.s}`] : [" ", " "], { size: 15, bold: true, c: "g2" }); }
    if (st.done) ans([`${out} đoạn`, `${outE} piece${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
