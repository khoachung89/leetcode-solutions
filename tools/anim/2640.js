const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2640, Find the Score of All Prefixes of an Array. Two running values do everything: the largest so far (the step line over the bars) and the total so far. Each new number adds itself plus that largest. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays of positive numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 4, 3, 7, 5, 9, 1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 3, 7, 5, 10]] },
    ex1: { name: ["Giảm dần", "Going down"], input: [[3, 2, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 9), () => r(1, 12))];
  },
  code: [
    ["lớn = 0,     tổng = 0", "largest = 0,     total = 0"],
    ["với mỗi x trong mảng:", "for each x in the array:"],
    ["    lớn = max(lớn,   x)", "    largest = max(largest,   x)"],
    ["    tổng += x + lớn", "    total += x + largest"],
    ["    ghi tổng vào đáp án", "    append total to the answer"],
    ["trả về đáp án", "return answer"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 10 && A.every((v) => v < 1000), answer = [], M = [], X = []; let b = 0, s = 0; for (const x of A) { b = Math.max(b, x); s += x + b; M.push(b); X.push(x + b); answer.push(s); }
    push(0, ["Cộng số với số lớn nhất đến nó", "Add the largest so far to each"], ["Mỗi số được cộng thêm <b>số lớn nhất từ đầu tới nó</b>. Điểm của một phần đầu là tổng các số mới.", "Each number gains <b>the largest from the start up to it</b>. A front part scores the sum of these."], {});
    push(0, ["Cần điểm của mọi phần đầu", "Score every front part"], sm ? [`Đáp án: <b>${answer.join(", ")}</b>.`, `The answer: <b>${answer.join(", ")}</b>.`] : [`Điểm của cả mảng là <b>${num(s)}</b>.`, `The whole array scores <b>${numE(s)}</b>.`], { k: n, all: true });
    push(1, ["Tính lại cho từng phần đầu?", "Recompute each front part?"], ["Tìm lại số lớn nhất rồi cộng lại từ đầu: <b>O(n²)</b>.", "Finding the largest and adding all over again: <b>O(n²)</b>."], {});
    push(2, ["Mang theo hai con số", "Carry two numbers along"], ["<b>Lớn nhất đến giờ</b> và <b>tổng đến giờ</b>. Thêm một số thì sửa cả hai trong O(1).", "<b>The largest so far</b> and <b>the total so far</b>. A new number updates both in O(1)."], { k: 0, lines: [0] });
    if (sm) A.forEach((x, i) => push(2, [`${x} + ${M[i]} = ${X[i]}, tổng ${answer[i]}`, `${x} + ${M[i]} = ${X[i]}, total ${answer[i]}`], x === M[i] && (i === 0 || M[i - 1] < x) ? [`<b>${x}</b> là số lớn nhất mới, nên được cộng chính nó.`, `<b>${x}</b> is the new largest, so it is added to itself.`] : [`Lớn nhất vẫn là <b>${M[i]}</b>.`, `The largest is still <b>${M[i]}</b>.`], { k: i + 1, cur: i, lines: [1, 2, 3, 4] })); else push(2, ["Đi một lượt", "Go through once"], ["Mỗi số làm vài phép tính.", "A few operations per number."], { lines: [1, 2, 3, 4] });
    end([sm ? `Đáp án: <b>${answer.join(", ")}</b>.` : `Điểm cuối: <b>${num(s)}</b>.`, sm ? `The answer: <b>${answer.join(", ")}</b>.` : `The last score: <b>${numE(s)}</b>.`], ["Một lượt duyệt: <b>O(n)</b>.", "One pass: <b>O(n)</b>."], ["Đáp án cho mọi phần đầu? Hỏi xem <b>thêm một số thì gì thay đổi</b>.", "An answer for every front part? Ask <b>what one more number changes</b>."], { k: n, all: true, lines: [5] });
    return { answer, steps, A, M, X0: X, n, sm, answer, out: num(s), outE: numE(s) };
  },

  draw(st, g, { A, M, X0, n, sm, answer, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá lớn để vẽ)", "(array too large to draw)"]); else { const k = st.k || 0, sw = 58, cw = Math.min(42, (W - 16 - sw) / n), x0 = W / 2 - (cw * n + sw) / 2 + sw, X = (i) => x0 + cw * (i + 0.5), H = 74, mx = Math.max(...A), base = y + 12 + H, h = (v) => Math.max(4, v / mx * H); A.forEach((v, i) => { const q = h(v); g.box("b" + i, X(i), base - q / 2, cw - 8, q, { r: 4, c: i === st.cur ? "g1" : i < k ? "g0" : "soft", fill: "tint", on: i === st.cur }); }); for (let i = 0; i < k; i++) { const yy = base - h(M[i]); g.line("m" + i, X(i) - cw / 2, yy, X(i) + cw / 2, yy, { c: "g3", w: 3, layer: 2 }); if (i && M[i] !== M[i - 1]) g.line("v" + i, X(i) - cw / 2, base - h(M[i - 1]), X(i) - cw / 2, yy, { c: "g3", w: 3, layer: 2 }); } y = base + 8; table("t", [A, M.map((v, i) => (i < k ? v : "")), X0.map((v, i) => (i < k ? v : "")), answer.map((v, i) => (i < k ? v : ""))], (v, i, j) => (v === "" ? "~" : i ? ["", "g3", "g1", "g2"][i] + (j === st.cur ? "!" : "") : j === st.cur ? "g1!" : ""), { side: [["số", "number"], ["lớn nhất", "largest"], ["cộng lại", "sum"], ["tổng", "total"]].map((q) => g.t(q)), sw, max: 42, h: 27, size: 13.5 }); }
    if (st.done) ans(sm ? answer.join(", ") : [out, outE]);
    g.text("floor", 0, y, "");
  },
};
