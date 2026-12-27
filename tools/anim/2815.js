const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2815, Max Pair Sum in an Array. Two numbers may pair only if their largest digits agree, so remember the largest number seen for each largest digit and try each new number with it. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 4 to 7 two-digit numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[38, 74, 37, 83, 90, 8]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[51, 71, 17, 24, 42]] },
    ex1: { name: ["Không có cặp nào", "No pair at all"], input: [[1, 2, 3, 4]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 7), () => r(10, 99))];
  },
  code: [
    "best = [-1] * 10",
    "answer = -1",
    "for v in nums:",
    "    d = max(int(ch) for ch in str(v))",
    "    if best[d] >= 0:",
    "        answer = max(answer, best[d] + v)",
    "    best[d] = max(best[d], v)",
    "return answer",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, big = (v) => { let m = 0; while (v) { m = Math.max(m, v % 10); v = Math.floor(v / 10); } return m; }, G = A.map(big); let brute = -1, bp = null; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (G[i] === G[j] && A[i] + A[j] > brute) { brute = A[i] + A[j]; bp = [i, j]; }
    const I = A.map((_, i) => i).sort((a, b) => A[b] - A[a]), f = I.slice(0, 2).sort((a, b) => a - b), fs = A[f[0]] + A[f[1]], D = [...new Set(G)].sort((a, b) => a - b), win = f.map((i) => A[i]);
    push(0, ["Cặp có tổng lớn nhất, cùng chữ số lớn nhất", "The largest pair with the same top digit"], [`Hai số chỉ được ghép khi <b>chữ số lớn nhất</b> của chúng bằng nhau. Ví dụ chữ số lớn nhất của ${num(A[0])} là ${G[0]}.`, `Two numbers may pair only when their <b>largest digits</b> are equal. For example, the largest digit of ${numE(A[0])} is ${G[0]}.`], { i: -1 });
    push(0, bp ? [`Đáp án: ${num(brute)}`, `The answer: ${numE(brute)}`] : ["Không ghép được: −1", "No pair fits: −1"], bp ? [`${num(A[bp[0]])} + ${num(A[bp[1]])} = <b>${num(brute)}</b>, cùng có chữ số lớn nhất là ${G[bp[0]]}.`, `${numE(A[bp[0]])} + ${numE(A[bp[1]])} = <b>${numE(brute)}</b>; both have ${G[bp[0]]} as their largest digit.`] : ["Mỗi số có một chữ số lớn nhất khác nhau.", "Every number has a different largest digit."], { i: -1, B: bp, dg: 1 });
    push(1, ["Lấy hai số lớn nhất?", "Take the two largest numbers?"], G[f[0]] !== G[f[1]] ? [`${num(win[0])} + ${num(win[1])} = ${num(fs)}, nhưng chữ số lớn nhất là ${G[f[0]]} và ${G[f[1]]}, <b>không được ghép</b>. Còn thử hết mọi cặp thì tốn O(n²).`, `${numE(win[0])} + ${numE(win[1])} = ${numE(fs)}, but their largest digits are ${G[f[0]]} and ${G[f[1]]}, so they <b>may not pair</b>. Trying every pair takes O(n²).`] : ["Ở đây tình cờ ghép được. Thường thì chữ số lớn nhất của chúng <b>khác nhau</b>. Còn thử hết mọi cặp thì tốn O(n²).", "Here they happen to fit. Usually their largest digits <b>differ</b>. Trying every pair takes O(n²)."], { i: -1, F: f, dg: 1 });
    push(1, ["Mỗi chữ số chỉ nhớ số lớn nhất", "For each digit, remember the largest number"], ["Số mới chỉ muốn ghép với <b>số lớn nhất cùng nhóm</b> đã gặp. Nhóm nào cũng chỉ cần nhớ một số.", "A new number only wants the <b>largest earlier number of its group</b>. One remembered number per group is enough."], { i: -1 });
    const best = {}, src = {}; let answer = -1, B = null; push(2, ["Chưa nhớ số nào, đáp án tạm là −1", "Nothing remembered, the answer so far is −1"], ["Mỗi cột bên dưới là một nhóm, ứng với một chữ số lớn nhất.", "Each column below is a group, one per largest digit."], { i: -1, b: {}, a: -1, lines: [0, 1] });
    A.forEach((v, i) => { const d = G[i], had = best[d], s = had === undefined ? null : had + v, rec = s !== null && s > answer; if (rec) { answer = s; B = [src[d], i]; } const up = had === undefined || v > had, pj = src[d]; if (up) { best[d] = v; src[d] = i; }
    push(2, s === null ? [`${num(v)}: số đầu tiên của nhóm ${d}`, `${numE(v)}: the first in group ${d}`] : rec ? [`${num(v)} + ${num(had)} = ${num(s)}: tốt nhất mới`, `${numE(v)} + ${numE(had)} = ${numE(s)}: a new best`] : [`${num(v)} + ${num(had)} = ${num(s)}: không hơn ${num(answer)}`, `${numE(v)} + ${numE(had)} = ${numE(s)}: not above ${numE(answer)}`], s === null ? ["Chưa có ai để ghép. Nhớ lại nó.", "There is no partner yet. Remember it."] : up ? [`${num(v)} lớn hơn ${num(had)} nên nhóm ${d} giờ nhớ <b>${num(v)}</b>.`, `${numE(v)} is above ${numE(had)}, so group ${d} now remembers <b>${numE(v)}</b>.`] : [`Nhóm ${d} vẫn nhớ ${num(had)}.`, `Group ${d} keeps ${numE(had)}.`], { i, pj: s === null ? undefined : pj, b: { ...best }, d, a: answer, rec, lines: s === null ? [2, 3, 6] : [2, 3, 4, 5, 6] }); });
    if (answer !== brute) throw new Error("recorded run differs from trying every pair");
    end(B ? [`${num(A[B[0]])} + ${num(A[B[1]])} = <b>${num(answer)}</b>.`, `${numE(A[B[0]])} + ${numE(A[B[1]])} = <b>${numE(answer)}</b>.`] : ["Không cặp nào ghép được: <b>−1</b>.", "No pair fits: <b>−1</b>."], ["Mỗi số một lần, tra một ô trong 10 ô: <b>O(n)</b>.", "Each number once, looking up one of 10 slots: <b>O(n)</b>."], ["Chỉ ghép trong cùng nhóm? Dùng <b>khóa nhóm</b> và nhớ phần tử tốt nhất của mỗi nhóm. Bài 2342 làm y vậy với tổng chữ số.", "Pairs only within a group? Use a <b>group key</b> and remember the best element of each group. Problem 2342 does the same with digit sums."], { i: n, B, b: { ...best }, a: answer, dg: 1, lines: [7] });
    return { answer, steps, A, G, D, n };
  },

  draw(st, g, { A, G, D, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const R = cells("a", A, (v, i) => (st.B ? (st.B.includes(i) ? "g2#" : "g0-") : st.F ? (st.F.includes(i) ? "red#" : "g0-") : i === st.i ? "g1#" : i === st.pj ? "g3#" : st.i >= 0 && i > st.i ? "g0-" : "g0"), { max: 56, h: 38, idx: false });
    A.forEach((v, i) => { if (st.dg || i <= st.i) g.text("dg" + i, R.X(i), y + 4, String(G[i]), { size: 15, bold: true, c: st.B && st.B.includes(i) ? "g2" : st.F && st.F.includes(i) ? "red" : i === st.i ? "g1" : "soft" }); }); y += 16; note("dl", st.dg || st.i >= 0 ? ["(dưới mỗi số: chữ số lớn nhất)", "(under each number: its largest digit)"] : [" ", " "], { size: 13 }); y += 6;
    if (st.b) { note("tl", ["số lớn nhất của mỗi nhóm", "largest number in each group"], { size: 13.5, c: "ink" }); table("t", [D.map((d) => (st.b[d] === undefined ? "" : String(st.b[d])))], (v, i, j) => (D[j] === st.d ? "g1" : v ? "g3" : "line~"), { top: D.map(String), max: 56, h: 38 }); note("an", [`tốt nhất tới giờ: ${String(st.a).replace("-", "−")}`, `best so far: ${String(st.a).replace("-", "−")}`], { size: 16, bold: true, c: st.rec || st.done ? "g2" : "ink" }); } else y += 84;
    if (st.done) ans(String(answer).replace("-", "−"));
    g.text("floor", 0, y, "");
  },
};
