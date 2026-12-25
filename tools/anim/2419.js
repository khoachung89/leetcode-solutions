const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2419, Longest Subarray With Maximum Bitwise AND. AND can only switch bits off, so no stretch beats the single largest number, and only stretches made entirely of that number reach it. The task is just the longest run of the maximum. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 7, 7, 3, 7, 7, 7, 6, 4]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 3, 2, 2]] },
    ex1: { name: ["Số lớn nhất đứng lẻ", "The maximum stands alone"], input: [[1, 2, 3, 4]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 11), () => [3, 5, 6, 7, 7, 7, 2, 7][r(0, 7)])];
  },
  code: [
    ["M = số lớn nhất của mảng", "M = largest number of the array"],
    ["dài nhất = 0,     đợt = 0", "best = 0,     run = 0"],
    ["với mỗi x:", "for each x:"],
    ["    x = M:   đợt += 1,     dài nhất = max(dài nhất,   đợt)", "    x = M:   run += 1,     best = max(best,   run)"],
    ["    khác:   đợt = 0", "    otherwise:   run = 0"],
    ["trả về dài nhất", "return best"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, M = A.reduce((a, b) => Math.max(a, b), 0), T = []; let q = 0, answer = 0, e = -1; A.forEach((x, i) => { const o = q; q = x === M ? q + 1 : 0; const up = q > answer; if (up) { answer = q; e = i; } if (n <= 13) T.push({ i, q, o, up, a: answer }); }); const sm = n <= 13 && A.every((v) => v < 100000), y0 = A.find((v) => v !== M), ot = y0 === undefined ? null : A.reduce((a, v) => (v !== M && (v & M) > (a & M) ? v : a), y0), an = ot === null ? 0 : (M & ot) >>> 0, all = A.reduce((a, b) => a & b);
    push(0, ["Đoạn có AND lớn nhất, dài nhất", "The longest stretch with the largest AND"], ["Xét AND của mọi đoạn liền nhau, lấy <b>giá trị lớn nhất</b>. Đoạn dài nhất đạt giá trị đó dài bao nhiêu?", "Take the AND of every contiguous stretch and find the <b>largest value</b>. How long is the longest stretch reaching it?"], {});
    push(0, [`Dài ${num(answer)}`, `Length ${numE(answer)}`], [`AND lớn nhất là <b>${num(M)}</b>.`, `The largest AND is <b>${numE(M)}</b>.`], { w: [e - answer + 1, e] });
    push(1, ["Tính AND của mọi đoạn?", "AND of every stretch?"], [`Có <b>O(n²)</b> đoạn. Mà càng kéo dài AND càng nhỏ: cả mảng chỉ còn ${num(all)}.`, `There are <b>O(n²)</b> stretches. And longer ones only shrink: the whole array gives ${numE(all)}.`], { bad: true });
    push(2, ["AND chỉ tắt bớt bit", "AND only switches bits off"], ot === null ? [`Thêm số nào cũng không thể làm AND lớn hơn. Vậy lớn nhất là ${num(M)}.`, `Adding a number can never raise it. So the largest is ${numE(M)}.`] : [`${num(M)} AND ${num(ot)} = <b>${num(an)}</b>, nhỏ hơn ${num(M)}. Vậy đoạn phải <b>toàn số ${num(M)}</b>.`, `${numE(M)} AND ${numE(ot)} = <b>${numE(an)}</b>, below ${numE(M)}. So the stretch must hold <b>only ${numE(M)}s</b>.`], { bt: ot === null ? null : [M, ot, an], lines: [0] });
    if (sm) T.forEach((t) => push(2, t.q ? [`${num(A[t.i])} = M: đợt dài ${t.q}`, `${numE(A[t.i])} = M: run of ${t.q}`] : [`${num(A[t.i])} khác M: đợt về 0`, `${numE(A[t.i])} is not M: run 0`], [`Dài nhất: <b>${t.a}</b>.`, `Longest: <b>${t.a}</b>.`], { i: t.i, q: t.q, a: t.a, up: t.up, lines: t.q ? [2, 3] : [2, 4] })); else push(2, ["Đếm đợt dài nhất", "Count the longest run"], ["Gặp số khác thì đếm lại từ 0.", "Any other number resets it to 0."], { lines: [1, 2, 3, 4] });
    end([`Độ dài: <b>${num(answer)}</b>.`, `Length: <b>${numE(answer)}</b>.`], ["Hai lượt qua mảng: <b>O(n)</b>.", "Two passes over the array: <b>O(n)</b>."], ["Phép AND <b>không bao giờ tăng</b>: nhiều bài về bit hoá ra rất đơn giản.", "AND <b>never increases</b>; many bit problems turn simple because of it."], { w: [e - answer + 1, e], lines: [5] });
    return { answer, steps, A, n, M, sm, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { A, n, M, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá lớn để vẽ)", "(array too large to draw)"]); else if (st.bt) { const B = Math.max(3, M.toString(2).length), b = (v) => [...v.toString(2).padStart(B, "0")]; table("t", st.bt.map(b), (v, i, j) => { const lost = i === 2 && v === "0" && b(M)[j] === "1"; return lost ? "red!" : v === "1" ? (i === 2 ? "g1" : "g0") : ""; }, { side: [String(st.bt[0]), String(st.bt[1]), "AND"], sw: 40, max: 38, h: 32, size: 16 }); note("n", ["đỏ: bit bị tắt", "red: a bit switched off"], { size: 12.5 }); } else { const C = bars("v", A, 78, (v, i) => (st.bad ? "red" : st.w ? (i >= st.w[0] && i <= st.w[1] ? "g2!" : "-") : st.i != null ? (i > st.i ? "-" : i > st.i - st.q ? "g1" + (i === st.i ? "!" : "") : i === st.i ? "red!" : v === M ? "g0" : "") : v === M ? "g1" : "g0"), { max: 42, idx: false }), h = C.c / 2 - 3; if (st.q) g.line("r", C.X(st.i - st.q + 1) - h, y + 2, C.X(st.i) + h, y + 2, { c: "g1", w: 3.4 }); y += 10; if (st.i != null) chips("z", [[`đợt: ${st.q}`, `run: ${st.q}`], [`dài nhất: ${st.a}`, `longest: ${st.a}`]], (_, i) => (i ? "g2" + (st.up ? "!" : "") : "g1"), { size: 13 }); }
    if (st.done) ans([`dài ${out}`, `length ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
