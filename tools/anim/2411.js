const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2411, Smallest Subarrays With Maximum Bitwise OR. Look at one bit at a time. From position i the stretch must reach the nearest number holding each bit, so its end is the farthest of those nearest places. Scan from the right and keep the nearest places up to date. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 0, 4, 2, 1, 6]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 0, 2, 1, 3]] },
    ex1: { name: ["Toàn số 0", "All zeros"], input: [[0, 0, 0]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 8), () => [0, 1, 2, 4, 1, 2, 5, 3, 8, 6][r(0, 9)])];
  },
  code: [
    ["gần[b] = chưa có,   cho mọi bit b", "near[b] = none,   for every bit b"],
    ["với i từ cuối về đầu:", "for i from the last to the first:"],
    ["    mỗi bit b có trong A[i]:   gần[b] = i", "    each bit b in A[i]:   near[b] = i"],
    ["    tới = xa nhất trong các gần[b]          (ít nhất là i)", "    reach = farthest of all near[b]          (at least i)"],
    ["    kết quả[i] = tới − i + 1", "    result[i] = reach − i + 1"],
    ["trả về kết quả", "return result"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, B = Math.max(1, A.reduce((a, b) => Math.max(a, b), 0).toString(2).length), N0 = Array(31).fill(-1), answer = Array(n).fill(1), sm = n <= 10 && B <= 7, T = []; for (let i = n - 1; i >= 0; i--) { for (let b = 0; b < 31; b++) if ((A[i] >>> b) & 1) N0[b] = i; let e = i; for (let b = 0; b < 31; b++) e = Math.max(e, N0[b]); answer[i] = e - i + 1; if (sm) T.push({ i, e, N: N0.slice(0, B), R: [...answer.map((v, z) => (z >= i ? v : 0))], any: N0.some((v) => v >= 0) }); } const all = A.reduce((a, b) => (a | b) >>> 0, 0), t0 = sm ? T[n - 1] : null;
    push(0, ["Đoạn ngắn nhất có OR lớn nhất", "The shortest stretch with the largest OR"], ["Với mỗi i, xét các đoạn <b>bắt đầu tại i</b>. Đoạn ngắn nhất đạt OR lớn nhất dài bao nhiêu?", "For each i take the stretches <b>starting at i</b>. How short can one be and still reach the largest OR?"], {});
    push(0, [`Từ vị trí 0: dài ${num(answer[0])}`, `From position 0: length ${numE(answer[0])}`], [`OR của cả mảng là ${num(all)}, đoạn dài ${num(answer[0])} đã đủ.`, `The OR of the whole array is ${numE(all)}; length ${numE(answer[0])} is enough.`], { w: [0, answer[0] - 1] });
    push(1, ["Mỗi i kéo dài dần cho tới khi đủ?", "Extend from every i until it is enough?"], ["Mỗi i có thể phải đi tới cuối mảng: <b>O(n²)</b>.", "Each i may walk to the end: <b>O(n²)</b>."], {});
    push(2, ["Nhìn từng bit một", "Look at one bit at a time"], ["Đoạn phải chạm tới số <b>gần nhất có bit đó</b>, với mọi bit còn xuất hiện phía sau. Điểm cuối là chỗ <b>xa nhất</b> trong các chỗ ấy.", "The stretch must reach the <b>nearest number holding the bit</b>, for every bit still ahead. Its end is the <b>farthest</b> of those places."], { lines: [0] });
    if (sm) T.forEach((t) => push(2, [`Từ vị trí ${t.i}: dài ${t.e - t.i + 1}`, `From position ${t.i}: length ${t.e - t.i + 1}`], !t.any ? ["Phía sau toàn số 0, nên lấy đoạn dài 1.", "Only zeros ahead, so length 1."] : t.e === t.i ? [`Số ${A[t.i]} đã có đủ mọi bit.`, `${A[t.i]} already holds every bit.`] : [`Bit xa nhất nằm ở vị trí <b>${t.e}</b>: ${t.e} − ${t.i} + 1 = ${t.e - t.i + 1}.`, `The farthest bit sits at position <b>${t.e}</b>: ${t.e} − ${t.i} + 1 = ${t.e - t.i + 1}.`], { i: t.i, e: t.e, N: t.N, R: t.R, lines: [1, 2, 3, 4] })); else push(2, ["Quét từ phải sang trái", "Scan from right to left"], ["Mỗi bước cập nhật vị trí gần nhất của từng bit.", "Update the nearest place of each bit."], { lines: [1, 2, 3, 4] });
    end(n <= 10 ? [`Kết quả: <b>${answer.join(", ")}</b>.`, `Result: <b>${answer.join(", ")}</b>.`] : ["Đã có kết quả cho mọi vị trí.", "Every position is answered."], ["Mỗi vị trí xét 31 bit: <b>O(31 × n)</b>.", "31 bits per position: <b>O(31 × n)</b>."], ["Bài về OR hay AND? Tách ra <b>từng bit</b> rồi hỏi vị trí gần nhất.", "OR or AND over stretches? Split into <b>bits</b> and ask for the nearest place."], { R: sm ? answer : null, lines: [5] });
    return { answer, steps, A, n, B, sm, big: n <= 10 ? answer.join(", ") : null };
  },

  draw(st, g, { A, n, B, sm, big }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng hay số quá lớn để vẽ)", "(array or numbers too large to draw)"]); else { const inn = (j) => st.i != null && j >= st.i && j <= st.e, w = st.w, rows = Array.from({ length: B }, (_, k) => A.map((v) => String((v >> (B - 1 - k)) & 1))); if (st.R) rows.push(A.map((_, j) => (st.R[j] ? String(st.R[j]) : ""))); note("tn", ["cột: từng số, hàng: từng bit", "columns: the numbers, rows: the bits"], { size: 12.5 }); const C = table("t", rows, (v, i, j) => { if (i === B) return v === "" ? "~" : "g2" + (j === st.i ? "!" : ""); const b = B - 1 - i; if (st.i != null) { if (j < st.i) return "-"; if (st.N[b] === j) return j === st.e ? "g2!" : "g1!"; return v === "1" ? "g0" : ""; } if (w) return j <= w[1] ? (v === "1" ? "g2" : "") : "-"; return v === "1" ? "g0" : ""; }, { top: A.map(String), side: [...Array.from({ length: B }, (_, k) => "bit " + (B - 1 - k)), ...(st.R ? [["dài", "length"]] : [])], sw: 44, max: 38, h: 28, size: 14 }); if (st.i != null) { g.line("sp", C.X(st.i) - C.c / 2 + 3, y + 2, C.X(st.e) + C.c / 2 - 3, y + 2, { c: "g2", w: 3.6 }); y += 10; note("lg", ["viền đậm: chỗ gần nhất của mỗi bit", "thick edge: nearest place of each bit"], { size: 12.5 }); } else y += 10; }
    if (st.done) ans(big || ["xong", "done"]);
    g.text("floor", 0, y, "");
  },
};
