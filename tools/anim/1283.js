const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1283, Find the Smallest Divisor Given a Threshold. A larger divisor never makes the sum larger, so the answers read no, no, …, yes, yes. Try the middle divisor and throw half away each time. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays and thresholds.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[6, 13, 4, 9, 15], 11] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 5, 9], 6] },
    ex1: { name: ["Số chia phải thật lớn", "The divisor must be large"], input: [[44, 22, 33, 11, 1], 5] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const a = arr(r(1, 6), () => r(1, 16)); return [a, a.length + r(0, 12)];
  },
  code: [
    ["thấp = 1,     cao = số lớn nhất          (chia cho nó thì số nào cũng thành 1)", "low = 1,     high = largest number          (dividing by it makes every number 1)"],
    ["lặp khi thấp < cao:     giữa = (thấp + cao) / 2", "while low < high:     mid = (low + high) / 2"],
    ["    tổng = cộng các ⌈x / giữa⌉", "    sum = add ⌈x / mid⌉ over all x"],
    ["    tổng ≤ ngưỡng:     cao = giữa          (được, thử nhỏ hơn)", "    sum ≤ threshold:     high = mid          (fine, try smaller)"],
    ["    tổng > ngưỡng:     thấp = giữa + 1", "    sum > threshold:     low = mid + 1"],
    ["trả về thấp", "return low"],
  ],

  record([A, th]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const S = (d) => A.reduce((s, x) => s + Math.ceil(x / d), 0), M = Math.max(...A), T = []; let lo = 1, hi = M; while (lo < hi) { const d = (lo + hi) >> 1, s = S(d), ok = s <= th; T.push({ lo, hi, d, s, ok, nl: ok ? lo : d + 1, nh: ok ? d : hi }); if (ok) hi = d; else lo = d + 1; } const answer = lo, n = A.length, sm = n <= 9 && T.length <= 9 && M < 1000;
    push(0, [`Số chia nhỏ nhất để tổng không quá ${num(th)}`, `Smallest divisor with sum at most ${numE(th)}`], ["Chia từng số cho d, <b>làm tròn lên</b>, rồi cộng lại. d càng lớn thì tổng càng nhỏ. Tìm d <b>nhỏ nhất</b> đạt.", "Divide each number by d, <b>round up</b>, and add. A larger d gives a smaller sum. Find the <b>smallest</b> d that works."], { lo: 1, hi: M });
    push(0, [`d = ${num(answer)}`, `d = ${numE(answer)}`], [`Tổng là ${num(S(answer))}.${answer > 1 ? ` Với d = ${num(answer - 1)} thì tổng là ${num(S(answer - 1))}, quá ngưỡng.` : ""}`, `The sum is ${numE(S(answer))}.${answer > 1 ? ` With d = ${numE(answer - 1)} it is ${numE(S(answer - 1))}, too much.` : ""}`], { lo: 1, hi: M, d: answer, ok: true });
    push(1, ["Thử d = 1, 2, 3, … lần lượt?", "Try d = 1, 2, 3, … in turn?"], [`Ở đây mất ${num(answer)} lần thử. Nhưng số có thể tới 1 triệu và có 50.000 số: <b>50 tỉ</b> phép chia.`, `Here it takes ${numE(answer)} tr${answer === 1 ? "y" : "ies"}. But numbers go up to 1 million and there may be 50,000: <b>50 billion</b> divisions.`], { lo: 1, hi: M });
    push(2, ["Kết quả có dạng: không, …, không, được, …, được", "The answers read: no, …, no, yes, …, yes"], ["Vì tổng <b>chỉ giảm khi d tăng</b>. Vậy thử số ở giữa rồi <b>bỏ đi một nửa</b>.", "Because the sum <b>only shrinks as d grows</b>. So try the middle and <b>drop half</b>."], { lo: 1, hi: M, lines: [0] });
    if (sm) T.forEach((t) => push(2, t.ok ? [`d = ${t.d}: tổng ${t.s} ≤ ${th}, được`, `d = ${t.d}: sum ${t.s} ≤ ${th}, fine`] : [`d = ${t.d}: tổng ${t.s} > ${th}, quá lớn`, `d = ${t.d}: sum ${t.s} > ${th}, too much`], t.ok ? [`Có thể còn số nhỏ hơn. Giữ khoảng <b>${t.nl}…${t.nh}</b>.`, `A smaller one may do. Keep <b>${t.nl}…${t.nh}</b>.`] : [`Mọi d ≤ ${t.d} đều hỏng. Giữ khoảng <b>${t.nl}…${t.nh}</b>.`, `Every d ≤ ${t.d} fails. Keep <b>${t.nl}…${t.nh}</b>.`], { lo: t.nl, hi: t.nh, d: t.d, ok: t.ok, pl: t.lo, ph: t.hi, lines: t.ok ? [1, 2, 3] : [1, 2, 4] })); else push(2, ["Chia đôi khoảng tìm", "Halve the range"], [`Chỉ ${num(T.length)} lần thử.`, `Only ${numE(T.length)} tries.`], { lo: 1, hi: M, lines: [1, 2, 3, 4] });
    push(2, [`Chỉ còn d = ${num(answer)}`, `Only d = ${numE(answer)} is left`], [`Sau ${num(T.length)} lần thử.`, `After ${numE(T.length)} tr${T.length === 1 ? "y" : "ies"}.`], { lo: answer, hi: answer, d: answer, ok: true, lines: [5] });
    end([`d = <b>${num(answer)}</b>.`, `d = <b>${numE(answer)}</b>.`], ["Khoảng 20 lần thử, mỗi lần một lượt: <b>O(n log M)</b>.", "About 20 tries, one pass each: <b>O(n log M)</b>."], ["\"Tìm số nhỏ nhất sao cho…\" mà điều kiện <b>đã đúng thì đúng mãi</b>: tìm nhị phân trên đáp án.", "\"Find the smallest such that…\" and once true <b>always true</b>: binary search on the answer."], { lo: answer, hi: answer, d: answer, ok: true, lines: [5] });
    return { answer, steps, A: sm ? A : [], M, th, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, M, th, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(số quá lớn để vẽ)", "(numbers too large to draw)"]); else { const n = A.length, sw = 54, u = Math.min(48, (W - sw - 8) / n), x0 = Math.max(sw, W / 2 - (n * u) / 2 + 20), d = st.d, y1 = y + 18; g.text("l0", x0 - 8, y1, ["số", "number"], { size: 13, c: "soft", a: "end" }); A.forEach((v, i) => g.box("a" + i, x0 + (i + 0.5) * u, y1, u - 6, 30, { t: String(v), size: 16, bold: true, r: 7, c: "g0", fill: "tint" })); g.text("l1", x0 - 8, y1 + 38, d ? ["/ " + d + " ↑", "/ " + d + " ↑"] : ["/ d ↑", "/ d ↑"], { size: 13.5, bold: true, c: d ? (st.ok ? "g2" : "red") : "soft", a: "end" }); A.forEach((v, i) => g.box("q" + i, x0 + (i + 0.5) * u, y1 + 38, u - 6, 28, { t: d ? String(Math.ceil(v / d)) : "", size: 15.5, bold: true, r: 7, c: d ? (st.ok ? "g2" : "red") : "line", fill: d ? "tint" : "pane", dash: !d })); y = y1 + 60; const s = d ? A.reduce((x, v) => x + Math.ceil(v / d), 0) : 0; if (d) chips("s", [g.t(["tổng ", "sum "]) + s + (s <= th ? " ≤ " : " > ") + th], () => (st.ok ? "g2" : "red"), { size: 14.5, h: 27 }); else chips("s", [g.t(["ngưỡng ", "threshold "]) + th], () => "g3", { size: 14.5, h: 27 }); y += 6; if (M <= 18) { const v = Math.min(34, (W - 10) / M), xs = W / 2 - (M * v) / 2; for (let i = 1; i <= M; i++) { const inr = i >= st.lo && i <= st.hi, m = i === d; g.box("d" + i, xs + (i - 0.5) * v, y + 15, v - 2, 27, { t: String(i), size: v < 21 ? 11.5 : 13.5, bold: m || inr, r: 5, c: m ? (st.ok ? "g2" : "red") : inr ? "g3" : "line", fill: inr || m ? "tint" : "pane", on: m }); } y += 36; } else { const wd = Math.min(W - 40, 420), xs = W / 2 - wd / 2, X = (v) => xs + ((v - 1) / (M - 1)) * wd; g.box("tr", W / 2, y + 12, wd + 10, 12, { t: "", r: 6, c: "line", fill: "pane", layer: 0 }); g.box("rg", (X(st.lo) + X(st.hi)) / 2, y + 12, Math.max(X(st.hi) - X(st.lo), 6) + 6, 12, { t: "", r: 6, c: "g3", fill: "tint" }); if (d) g.box("md", X(d), y + 12, 7, 22, { t: "", r: 3, c: st.ok ? "g2" : "red", fill: "solid", layer: 2 }); g.text("r1", W / 2, y + 34, [`còn xét ${st.lo}…${st.hi}`, `range ${st.lo}…${st.hi}`], { size: 13.5, c: "soft" }); y += 48; } }
    if (st.done) ans(["d = " + out, "d = " + outE]);
    g.text("floor", 0, y, "");
  },
};
