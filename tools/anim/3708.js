const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3708, Longest Fibonacci Subarray. The condition looks at three neighbours only. So walk once: if the current number is the sum of the two before it the run grows by one, otherwise it restarts with length two. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 1, 5, 6, 11, 3, 8, 11, 19]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 1, 1, 1, 2, 3, 5, 1]] },
    ex1: { name: ["Không có tổng nào khớp", "No sum ever fits"], input: [[5, 3, 4, 2]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(3, 9), A = [r(1, 5), r(1, 5)]; while (A.length < n) A.push(r(0, 2) && A.at(-1) < 40 ? A.at(-1) + A.at(-2) : r(1, 9)); return [A];
  },
  code: [
    ["tốt nhất = 2,   dài = 2", "best = 2,   len = 2"],
    ["với i = 2 → n − 1:", "for i = 2 → n − 1:"],
    ["    nếu nums[i] = nums[i − 1] + nums[i − 2]:   dài += 1", "    if nums[i] = nums[i − 1] + nums[i − 2]:   len += 1"],
    ["    ngược lại:   dài = 2", "    otherwise:   len = 2"],
    ["    tốt nhất = max(tốt nhất, dài)", "    best = max(best, len)"],
    ["return tốt nhất", "return best"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, L = []; let b = 2, c = 2, sg = [0, 1]; for (let i = 2; i < n; i++) { const ok = A[i] === A[i - 1] + A[i - 2]; c = ok ? c + 1 : 2; const up = c > b; if (up) { b = c; sg = [i - c + 1, i]; } L.length < 14 && L.push({ i, ok, c, b, up }); } const answer = b, t = b > 2 ? sg[0] : 0;
    push(0, ["Đoạn kiểu Fibonacci", "A Fibonacci stretch"], b > 2 ? [`Từ số thứ ba trở đi, mỗi số bằng <b>tổng hai số ngay trước</b>: ${num(A[t])} + ${num(A[t + 1])} = ${num(A[t + 2])}.`, `From the third on, each number is <b>the sum of the two before it</b>: ${numE(A[t])} + ${numE(A[t + 1])} = ${numE(A[t + 2])}.`] : ["Từ số thứ ba trở đi, mỗi số bằng <b>tổng hai số ngay trước</b>.", "From the third on, each number is <b>the sum of the two before it</b>."], { sg: b > 2 ? sg : null });
    push(0, [`Dài nhất: ${num(answer)}`, `The longest: ${numE(answer)}`], ["Đoạn dài 2 thì lúc nào cũng được tính.", "A stretch of length 2 always counts."], { sg });
    push(1, ["Thử mọi đoạn?", "Try every stretch?"], ["100.000 số có <b>5 tỉ</b> đoạn.", "100,000 numbers have <b>5 billion</b> stretches."], {});
    push(1, ["Khi hỏng thì bắt đầu lại từ 1?", "On a failure, restart from 1?"], ["Không, từ <b>2</b>: hai số cuối vẫn là một đoạn hợp lệ, có thể mở đầu đoạn mới.", "No, from <b>2</b>: the last two numbers are still valid and may open a new stretch."], {});
    push(2, ["Hai số đầu luôn hợp lệ", "The first two always fit"], ["dài = 2, tốt nhất = 2.", "len = 2, best = 2."], { cur: [0, 1], c: 2, b: 2, lines: [0] });
    L.slice(0, 12).forEach((q) => { const s = A[q.i - 1] + A[q.i - 2]; push(2, q.ok ? [`${num(A[q.i - 2])} + ${num(A[q.i - 1])} = ${num(A[q.i])}: khớp`, `${numE(A[q.i - 2])} + ${numE(A[q.i - 1])} = ${numE(A[q.i])}: fits`] : [`${num(A[q.i - 2])} + ${num(A[q.i - 1])} = ${num(s)}, không phải ${num(A[q.i])}`, `${numE(A[q.i - 2])} + ${numE(A[q.i - 1])} = ${numE(s)}, not ${numE(A[q.i])}`], q.ok ? [`Đoạn dài thêm: <b>${q.c}</b>${q.up ? ", tốt nhất tới giờ" : ""}.`, `The run grows: <b>${q.c}</b>${q.up ? ", the best so far" : ""}.`] : ["Đứt. Bắt đầu lại với <b>hai số vừa rồi</b>.", "Broken. Restart with <b>the last two numbers</b>."], { cur: [q.i - q.c + 1, q.i], at: q.i, ok: q.ok, c: q.c, b: q.b, lines: q.ok ? [1, 2, 4] : [1, 3] }); });
    end([`Dài nhất: <b>${num(answer)}</b>.`, `The longest: <b>${numE(answer)}</b>.`], ["Một lượt duyệt, nhớ hai số: <b>thời gian tuyến tính</b>.", "One pass with two numbers in memory: <b>linear time</b>."], ["Điều kiện chỉ nhìn vài ô kề nhau? <b>Kéo dài đoạn đang có</b>, hỏng thì bắt đầu lại.", "A condition on a few neighbours? <b>Extend the current run</b>, restart on failure."], { sg, lines: [5] });
    return { answer, steps, A, n };
  },

  draw(st, g, { A, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const c = Math.min(50, (W - 8) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * c, y0 = y + 46, R = st.cur || st.sg, fits = (i) => i >= 2 && A[i] === A[i - 1] + A[i - 2];
    if (st.at != null) { const i = st.at; g.line("p1", X(i - 2), y0 - 20, X(i) - 5, y0 - 20, { c: st.ok ? "g2" : "red", w: 2.2, arrow: true, bend: 20 }); g.line("p2", X(i - 1), y0 - 20, X(i) - 1, y0 - 20, { c: st.ok ? "g2" : "red", w: 2.2, arrow: true, bend: 9 }); }
    A.forEach((v, i) => { const inn = R && i >= R[0] && i <= R[1]; g.box("a" + i, X(i), y0, c - 5, 38, { t: v, size: Math.max(11, Math.min(17, (c - 9) / String(v).length * 1.75)), bold: true, r: 6, ...look(inn ? (st.cur ? (i === st.at ? (st.ok ? "g2!" : "red!") : "g0") : "g2!") : st.cur && i > R[1] ? "-" : "") }); g.text("i" + i, X(i), y0 + 29, i, { size: 12.5 }); }); y = y0 + 42;
    if (st.cur) { const a = X(R[0]) - c / 2 + 4, b = X(R[1]) + c / 2 - 4; g.line("u", a, y + 2, b, y + 2, { c: "g0", w: 3 }); y += 10; } else if (R) note("n", ["xanh lá: đoạn Fibonacci dài nhất", "green: the longest Fibonacci stretch"], { size: 13 });
    if (st.c) chips("s", [[`dài = ${st.c}`, `len = ${st.c}`], [`tốt nhất = ${st.b}`, `best = ${st.b}`]], (v, i) => (i ? "g2" : "g0")); if (st.done) ans([`độ dài ${answer}`, `length ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
