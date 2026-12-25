const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2657, Find the Prefix Common Array of Two Arrays. Count how many times each value has been seen in the two rows together. When a value is seen for the second time it becomes common, and a line joins its two places. Viewers play, pause, step or scrub, switch language, change speed and try random two shuffled rows of 1 to n.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 4, 2, 6, 3, 5], [4, 3, 2, 1, 6, 5]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 3, 2, 4], [3, 1, 2, 4]] },
    ex1: { name: ["Ngược hẳn nhau", "Fully reversed"], input: [[1, 2, 3, 4], [4, 3, 2, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(2, 8), sh = () => { const a = arr(n, () => 0).map((_, i) => i + 1); for (let i = n - 1; i > 0; i--) { const j = r(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; }; return [sh(), sh()];
  },
  code: [
    ["thấy[v] = 0 với mọi v,     chung = 0", "seen[v] = 0 for every v,     common = 0"],
    ["với i từ 0 đến n − 1:", "for i from 0 to n − 1:"],
    ["    với v là A[i],   rồi B[i]:     thấy[v] += 1", "    for v = A[i],   then B[i]:     seen[v] += 1"],
    ["        thấy[v] = 2:   chung += 1          (đã có ở cả hai mảng)", "        seen[v] = 2:   common += 1          (it is in both arrays now)"],
    ["    ghi chung vào đáp án", "    append common to the answer"],
    ["trả về đáp án", "return answer"],
  ],

  record([A, B]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 10, S = Array(n + 1).fill(0), answer = [], T = []; let c = 0; for (let i = 0; i < n; i++) { const nw = []; for (const v of [A[i], B[i]]) if (++S[v] === 2) { c++; nw.push(v); } answer.push(c); if (sm) T.push({ i, nw, S: S.slice(1), c }); }
    push(0, ["Hai phần đầu có mấy số chung?", "How many shared numbers so far?"], ["Với mỗi độ dài, đếm các số nằm trong <b>phần đầu của cả A và B</b>.", "For each length, count the numbers lying in <b>the front part of both A and B</b>."], {});
    push(0, ["Đáp án là một dãy số", "The answer is a list"], sm ? [`<b>${answer.join(", ")}</b>. Dãy này không bao giờ giảm.`, `<b>${answer.join(", ")}</b>. It never goes down.`] : ["Dãy này không bao giờ giảm.", "It never goes down."], { i: n - 1, S: sm ? S.slice(1) : null, nw: [] });
    push(1, ["So lại từ đầu cho mỗi độ dài?", "Compare again for each length?"], ["Tốn <b>O(n²)</b>, trong khi mỗi lần chỉ thêm <b>hai số mới</b>.", "It costs <b>O(n²)</b>, though each step only adds <b>two new numbers</b>."], {});
    push(2, ["Đếm số lần đã thấy", "Count how often each is seen"], ["Mỗi mảng chứa mỗi số đúng một lần. Vậy thấy <b>lần thứ hai</b> là số đó có ở cả hai.", "Each array holds each number once. So a <b>second sighting</b> means it is in both."], { i: -1, S: sm ? S.slice(1).map(() => 0) : null, nw: [], lines: [0] });
    T.forEach((t) => push(2, [`Thêm ${A[t.i]} và ${B[t.i]}: chung ${t.c}`, `Add ${A[t.i]} and ${B[t.i]}: ${t.c} shared`], t.nw.length ? [`Số <b>${t.nw.join(" và ")}</b> vừa thấy lần thứ hai.`, `<b>${t.nw.join(" and ")}</b> ${t.nw.length > 1 ? "were" : "was"} just seen a second time.`] : ["Cả hai đều mới thấy lần đầu.", "Both are seen for the first time."], { ...t, lines: t.nw.length ? [1, 2, 3, 4] : [1, 2, 4] })); if (!T.length) push(2, ["Thêm hai số mỗi bước", "Add two numbers per step"], ["Bộ đếm lên 2 thì tăng số chung.", "A counter reaching 2 raises the common count."], { lines: [1, 2, 3, 4] });
    end([sm ? `Đáp án: <b>${answer.join(", ")}</b>.` : "Đã có đáp án cho mọi độ dài.", sm ? `The answer: <b>${answer.join(", ")}</b>.` : "Every length is answered."], ["Mỗi bước O(1): <b>O(n)</b>.", "O(1) per step: <b>O(n)</b>."], ["Đáp án cho \"mọi phần đầu\"? Chỉ xét <b>phần vừa thêm vào</b>.", "Answers for \"every front part\"? Look only at <b>what was just added</b>."], { i: n - 1, S: sm ? S.slice(1) : null, nw: [], lines: [5] });
    return { answer, steps, A, B, n, sm, answer };
  },

  draw(st, g, { A, B, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá dài để vẽ)", "(arrays too long to draw)"]); else { const i0 = st.i == null ? -1 : st.i, sw = 44, look1 = (L, O) => (v, _, j) => (j > i0 ? "" : (st.nw || []).includes(v) ? "g2!" : O.indexOf(v) <= i0 ? "g2" : j === i0 && st.nw.length + 1 && st.part === 2 ? "g1!" : "g1"), C = table("a", [A], look1(A, B), { side: ["A"], sw, max: 42, h: 32, size: 15 }), y1 = C.Y(0) + 16; y += 34; const D = table("b", [B], look1(B, A), { side: ["B"], sw, max: 42, h: 32, size: 15 }), y2 = D.Y(0) - 16; for (let v = 1; v <= n; v++) { const p = A.indexOf(v), q = B.indexOf(v); if (p <= i0 && q <= i0) g.line("l" + v, C.X(p), y1, D.X(q), y2, { c: "g2", w: st.nw.includes(v) ? 3.4 : 2 }); } table("r", [answer.map((v, j) => (j <= i0 ? v : ""))], (v, _, j) => (v === "" ? "~" : j === i0 && !st.done ? "g3!" : "g3"), { side: [g.t(["chung", "shared"])], sw, max: 42, h: 30, size: 15 }); if (st.S) { note("n", ["số lần đã thấy của 1, 2, …, n:", "times seen for 1, 2, …, n:"], { size: 12.5 }); table("s", [st.S], (v) => (v === 2 ? "g2" : v ? "g1" : "-"), { top: st.S.map((_, j) => String(j + 1)), sw, side: [" "], max: 42, h: 26, size: 13 }); } }
    if (st.done) ans(sm ? answer.join(", ") : ["xong", "done"]);
    g.text("floor", 0, y, "");
  },
};
