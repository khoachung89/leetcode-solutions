const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4144, Sum of Subarray Extremum Ratios I. Fix the left end and stretch the right end one element at a time, so the running maximum and minimum each need just one comparison. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 2 to 5 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 5, 4, 1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 3, 2]] },
    ex1: { name: ["Các số bằng nhau", "All equal"], input: [[6, 6, 6]] },
  },
  expected: (c) => Math.round(c.output * 1e5) / 1e5,
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 5), () => r(1, 9))];
  },
  code: [
    "total = 0",
    "for i in range(n):",
    "    mx = mn = nums[i]",
    "    for j in range(i, n):",
    "        mx = max(mx, nums[j])",
    "        mn = min(mn, nums[j])",
    "        total += mx / mn",
    "return total",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 7, S = []; let answer = 0, whole = 0, plain = 0; const d = (x) => String(Math.round(x * 100) / 100), v2 = (x) => [d(x).replace(".", ","), d(x)];
    for (let i = 0; i < n; i++) { let hi = i, lo = i; for (let j = i; j < n; j++) { const a = A[hi], b = A[lo]; if (A[j] > A[hi]) hi = j; if (A[j] < A[lo]) lo = j; answer += A[hi] / A[lo]; whole += Math.floor(A[hi] / A[lo]); S.push({ i, j, hi, lo, q: A[hi] / A[lo], tot: answer, up: A[hi] !== a, dn: A[lo] !== b }); } }
    for (let i = 0; i < n; i++) for (let j = i; j < n; j++) { const p = A.slice(i, j + 1); plain += Math.max(...p) / Math.min(...p); } if (Math.abs(plain - answer) > 1e-6) throw new Error("recorded run differs from the plain sum");
    answer = Math.round(answer * 1e5) / 1e5; const m = S.length, T = v2(answer), reads = n * (n + 1) * (n + 2) / 6, table = S.map((s) => ({ i: s.i, j: s.j, t: v2(s.q) }));
    push(0, ["Lớn nhất chia nhỏ nhất, cho mọi đoạn", "Largest over smallest, for every subarray"], ["Với mỗi đoạn liền nhau, lấy <b>số lớn nhất chia số nhỏ nhất</b>. Cộng tất cả các thương lại.", "For every contiguous subarray take <b>its largest divided by its smallest</b>. Add up all the ratios."], { f: 0 });
    push(0, [`${m} đoạn cộng lại được ${T[0]}`, `The ${m} subarrays add up to ${T[1]}`], ["Mỗi ô là một đoạn: <b>hàng</b> là chỗ bắt đầu, <b>cột</b> là chỗ kết thúc.", "Each square is one subarray: the <b>row</b> is its start, the <b>column</b> its end."], { f: m });
    push(1, Math.abs(whole - answer) > 1e-9 ? [`Chia lấy phần nguyên thì ra ${whole}, sai`, `Whole-number division gives ${whole}, wrong`] : ["Đừng chia lấy phần nguyên", "Do not use whole-number division"], [`Phải chia <b>số thực</b>. Còn nếu mỗi đoạn lại dò từ đầu để tìm lớn nhất, nhỏ nhất thì phải đọc <b>${num(reads)}</b> lượt số; với 100 số là 171.700 lượt.`, `Divide as <b>real numbers</b>. And scanning each subarray afresh for its largest and smallest reads <b>${numE(reads)}</b> values; with 100 numbers that is 171,700.`], { f: 0 });
    push(1, ["Đoạn sau chỉ hơn đoạn trước một số", "The next subarray has just one more number"], ["Giữ chỗ bắt đầu, kéo chỗ kết thúc sang phải. <b>Số mới</b> chỉ cần so với số lớn nhất và nhỏ nhất đang có.", "Keep the start and pull the end to the right. The <b>new number</b> is compared only with the current largest and smallest."], { f: 0 });
    S.forEach((s, x) => push(2, [`${A[s.hi]} ÷ ${A[s.lo]} = ${v2(s.q)[0]}`, `${A[s.hi]} ÷ ${A[s.lo]} = ${v2(s.q)[1]}`], s.i === s.j ? [`Bắt đầu từ chỗ ${s.i}: chỉ có ${A[s.i]}, nó vừa lớn nhất vừa nhỏ nhất.`, `Start at index ${s.i}: only ${A[s.i]}, both the largest and the smallest.`] : [`Thêm ${A[s.j]}: ${s.up ? "<b>lớn nhất mới</b>" : s.dn ? "<b>nhỏ nhất mới</b>" : "lớn nhất và nhỏ nhất giữ nguyên"}.`, `Add ${A[s.j]}: ${s.up ? "a <b>new largest</b>" : s.dn ? "a <b>new smallest</b>" : "largest and smallest stay the same"}.`], { ...s, on: 1, f: x + 1, lines: s.i === s.j ? [1, 2, 6] : [3, 4, 5, 6], calc: [{ c: "g2", t: [`tổng <strong>${v2(s.tot)[0]}</strong>`, `total <strong>${v2(s.tot)[1]}</strong>`] }] }));
    end([`Tổng của ${m} thương là <b>${T[0]}</b>.`, `The ${m} ratio${es(m)} add${m === 1 ? "s" : ""} up to <b>${T[1]}</b>.`], ["Mỗi đoạn tốn một bước: <b>O(n²)</b>, với 100 số chỉ là 5.050 đoạn.", "One step per subarray: <b>O(n²)</b>, only 5,050 subarrays for 100 numbers."], ["Cần một giá trị của <b>mọi đoạn</b> và n nhỏ? Giữ đầu trái, <b>kéo đầu phải</b> và cập nhật dần.", "Need a value for <b>every subarray</b> and n is small? Fix the left end, <b>stretch the right end</b> and update as you go."], { f: m, lines: [7] });
    return { answer, steps, A, n, sm, table, T };
  },

  draw(st, g, { A, n, sm, table: Q, T }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng dài, không vẽ)", "(array too long to draw)"]); else {
    y += 4; bars("a", A, 84, (v, i) => (!st.on ? "g0" : i < st.i || i > st.j ? "line" : i === st.hi ? "g1#" : i === st.lo ? "g3#" : "g0"), { max: 48, idx: true });
    if (st.on) note("lg", st.hi === st.lo ? ["cam: vừa lớn nhất vừa nhỏ nhất", "orange: both largest and smallest"] : ["cam: lớn nhất, tím: nhỏ nhất", "orange: largest, purple: smallest"], { size: 13.5 }); else y += 24;
    const rows = A.map((_, i) => A.map((_, j) => (j < i ? null : ""))); Q.slice(0, st.f).forEach((q) => { rows[q.i][q.j] = q.t; });
    y += 4; table("t", rows, (v, i, j) => (st.on && i === st.i && j === st.j ? "g2#" : v ? "g2" : "line"), { top: A.map((_, j) => g.t(["tới ", "to "]) + j), side: A.map((_, i) => g.t(["từ ", "from "]) + i), sw: 48, max: 56, h: 32, size: 15 }); y += 4; }
    if (st.done) ans(T);
    g.text("floor", 0, y, "");
  },
};
