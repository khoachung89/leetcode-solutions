const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2895, Minimum Processing Time. A processor finishes when its longest task does; the other three ride along free. Give the longest four tasks to the processor that is free first, the next four to the next one. Viewers play, pause, step or scrub, switch language, change speed and try random one to three processors with four tasks each.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[6, 2, 9], [3, 9, 2, 5, 8, 1, 4, 7, 6, 2, 5, 3]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[8, 10], [2, 2, 3, 1, 8, 7, 4, 5]] },
    ex1: { name: ["Chỉ một bộ xử lý", "Just one processor"], input: [[5], [9, 1, 2, 3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(2, 3); return [arr(n, () => r(0, 12)), arr(4 * n, () => r(1, 9))];
  },
  code: [
    ["sắp bộ xử lý:   rảnh sớm trước", "sort processors:   earliest free first"],
    ["sắp tác vụ:   dài nhất trước", "sort tasks:   longest first"],
    ["bộ xử lý thứ i nhận 4 tác vụ tiếp theo, dài nhất là tác vụ[4i]", "processor i takes the next 4 tasks, the longest being task[4i]"],
    ["    xong lúc   rảnh[i] + tác vụ[4i]", "    it finishes at   free[i] + task[4i]"],
    ["trả về lúc xong muộn nhất", "return the latest finish"],
  ],

  record([P, T]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = P.length, S = [...P].sort((a, b) => a - b), J = [...T].sort((a, b) => b - a), F = S.map((p, i) => p + J[4 * i]), answer = Math.max(...F), sm = n <= 3 && answer <= 60, nai = Math.max(...P.map((p, i) => p + Math.max(...T.slice(4 * i, 4 * i + 4)))), gr = (A) => A.map((_, i) => null) && Array.from({ length: n }, (_, i) => A.slice(4 * i, 4 * i + 4));
    push(0, ["Mỗi bộ xử lý có 4 nhân", "Each processor has 4 cores"], ["Mỗi bộ rảnh từ một thời điểm, mỗi nhân làm <b>đúng một</b> tác vụ. Xong hết sớm nhất lúc nào?", "Each is free from some time on, and each core does <b>exactly one</b> task. How early can everything finish?"], {});
    push(0, [`Sớm nhất là lúc ${num(answer)}`, `The earliest is time ${numE(answer)}`], ["Thời điểm tác vụ <b>cuối cùng</b> xong.", "When the <b>last</b> task is finished."], { A: S, Q: sm ? gr(J) : null, k: n });
    push(1, ["Giao theo thứ tự có sẵn?", "Assign in the given order?"], nai > answer ? [`Xong lúc <b>${num(nai)}</b>, muộn hơn ${num(answer)}.`, `Done at <b>${numE(nai)}</b>, later than ${numE(answer)}.`] : ["Ở đây tình cờ cũng tốt nhất, nhưng <b>không có gì bảo đảm</b>.", "Here it happens to be best too, but <b>nothing guarantees it</b>."], { A: P, Q: sm ? gr(T) : null, k: n, bad: nai > answer });
    push(2, ["Chỉ tác vụ dài nhất đáng kể", "Only the longest task counts"], ["4 nhân chạy song song, nên ba tác vụ ngắn hơn <b>đi kèm miễn phí</b>. Vậy gom các tác vụ dài lại với nhau.", "The 4 cores run side by side, so three shorter tasks <b>ride along free</b>. Group long tasks together."], { srt: true, lines: [0, 1] });
    if (sm) S.forEach((p, i) => push(2, [`Rảnh lúc ${p}: nhận ${J.slice(4 * i, 4 * i + 4).join(", ")}`, `Free at ${p}: takes ${J.slice(4 * i, 4 * i + 4).join(", ")}`], [`Xong lúc ${p} + ${J[4 * i]} = <b>${F[i]}</b>.`, `Finishes at ${p} + ${J[4 * i]} = <b>${F[i]}</b>.`], { A: S, Q: gr(J), k: i + 1, i, srt: true, lines: [2, 3] })); else push(2, ["Mỗi bộ nhận 4 tác vụ tiếp theo", "Each takes the next 4 tasks"], ["Dài nhất đi với bộ rảnh sớm nhất.", "The longest go to the earliest one."], { lines: [2, 3] });
    end([`Xong hết lúc <b>${num(answer)}</b>.`, `Everything is done at <b>${numE(answer)}</b>.`], ["Hai lần sắp xếp: <b>O(n log n)</b>.", "Two sorts: <b>O(n log n)</b>."], ["Việc dài đi với người rảnh sớm: <b>đổi chỗ ngược lại không bao giờ tốt hơn</b>.", "Long jobs go to whoever is free first: <b>swapping back never helps</b>."], { A: S, Q: sm ? gr(J) : null, k: n, lines: [4] });
    return { answer, steps, P, T, S, J, sm, out: num(answer), outE: numE(answer), ans0: answer, top: Math.max(answer, nai) };
  },

  draw(st, g, { P, T, S, J, sm, out, outE, ans0, top }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(dữ liệu quá lớn để vẽ)", "(input too large to draw)"]); else { const n = P.length, k = (W - 28) / top, x0 = 14, rh = 14; chips("p", (st.srt ? S : P).map((v) => [`rảnh lúc ${v}`, `free at ${v}`]), (_, i) => (st.srt && st.i != null ? (i === st.i ? "g0!" : i > st.i ? "" : "g0") : "g0"), { size: 13, h: 26 }); cells("t", st.srt ? J : T, (_, i) => (st.i != null ? (i >> 2 === st.i ? (i % 4 ? "g1" : "g1!") : i >> 2 < st.i ? "g1-" : "") : ""), { max: 34, h: 28, idx: false }); y += 4; const y0 = y, end = st.Q ? Math.max(...st.A.slice(0, st.k).map((p, i) => p + Math.max(...st.Q[i]))) : 0; for (let i = 0; i < n; i++) { const yy = y0 + i * (4 * rh + 18); if (st.Q && i < st.k) { const p = st.A[i], q = st.Q[i], mx = Math.max(...q), hot = q.indexOf(mx); if (p) g.box("s" + i, x0 + (p * k) / 2, yy + 2 * rh, p * k, 4 * rh, { t: p * k > 16 ? String(p) : "", size: 12, ...look("soft") }); q.forEach((v, j) => g.box(`b${i}_${j}`, x0 + (p + v / 2) * k, yy + (j + 0.5) * rh, v * k, rh - 2, { t: String(v), size: 11, r: 3, ...look(j === hot ? (st.bad && p + mx === end ? "red!" : "g1!") : "g1") })); g.text("f" + i, Math.min(x0 + (p + mx) * k, W - 12), yy + 4 * rh + 8, `${p + mx}`, { size: 12, bold: true, c: p + mx === end ? (st.bad ? "red" : "g2") : "soft" }); } } y = y0 + n * (4 * rh + 18) + 6; }
    if (st.done) ans([`lúc ${out}`, `time ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
