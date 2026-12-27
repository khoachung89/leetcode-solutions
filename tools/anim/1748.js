const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1748, Sum of Unique Elements. A value seen twice must not count at all, so count every value first, then add up only those seen exactly once. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 5 to 9 small numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[6, 2, 7, 2, 4, 7, 2]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 2]] },
    ex1: { name: ["Số nào cũng lặp", "Everything repeats"], input: [[5, 5, 6, 6]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(5, 9), () => r(1, 9))];
  },
  code: [
    "count = {}",
    "for x in nums:",
    "    count[x] = count.get(x, 0) + 1",
    "total = 0",
    "for v, c in count.items():",
    "    if c == 1:",
    "        total += v",
    "return total",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, V = [...new Set(A)], C = V.map(() => 0), S = [];
    A.forEach((x, i) => { const j = V.indexOf(x); C[j]++; S.push({ i, j, x, c: C[j], cs: [...C] }); });
    const answer = V.reduce((s, v, j) => s + (C[j] === 1 ? v : 0), 0), once = V.filter((v, j) => C[j] === 1), setSum = V.reduce((a, b) => a + b, 0), rep = V.filter((v, j) => C[j] > 1);
    let plain = 0; for (let i = 0; i < n; i++) if (A.indexOf(A[i]) === i && A.lastIndexOf(A[i]) === i) plain += A[i];
    if (plain !== answer) throw new Error("sum differs");
    const li = (L, f) => L.slice(0, 7).map(f).join(" + ") + (L.length > 7 ? " + …" : "");
    push(0, ["Cộng các số xuất hiện đúng một lần", "Add the numbers that appear exactly once"], ["Số nào lặp lại thì <b>bỏ hẳn</b>, mọi bản của nó đều không tính.", "A number that repeats is <b>left out completely</b>; none of its copies count."], {});
    push(0, [`Đáp án: ${num(answer)}`, `The answer: ${numE(answer)}`], once.length > 1 ? [`${li(once, num)} = <b>${num(answer)}</b>.`, `${li(once, numE)} = <b>${numE(answer)}</b>.`] : once.length ? [`Chỉ có số <b>${num(answer)}</b> xuất hiện một lần.`, `Only <b>${numE(answer)}</b> appears once.`] : ["Số nào cũng lặp nên không có gì để cộng.", "Every number repeats, so there is nothing to add."], { show: 1 });
    push(1, ["Gặp số đã thấy thì bỏ qua?", "Skip a number already seen?"], rep.length ? [`Được <b>${num(setSum)}</b>, sai: lần gặp <b>đầu tiên</b> của ${rep.slice(0, 5).map(num).join(", ")}${rep.length > 5 ? ", …" : ""} đã lỡ cộng vào rồi.`, `That gives <b>${numE(setSum)}</b>, wrong: the <b>first</b> cop${rep.length > 1 ? "ies" : "y"} of ${rep.slice(0, 5).map(numE).join(", ")}${rep.length > 5 ? ", …" : ""} ${rep.length > 1 ? "were" : "was"} already added.`] : ["Ở đây không số nào lặp nên vẫn đúng. Có số lặp thì lần gặp <b>đầu tiên</b> đã lỡ cộng vào.", "Nothing repeats here, so it works. With repeats, the <b>first</b> copy would already be added."], { trap: 1 });
    push(1, ["Đếm xong hết rồi mới cộng", "Count everything before adding"], ["Lúc gặp một số, ta chưa biết phía sau còn nó không. Nên đi lượt đầu <b>chỉ để đếm</b>.", "When we meet a number, we cannot tell whether it comes again. So the first pass <b>only counts</b>."], {});
    push(2, ["Bảng đếm còn trống", "The count table is empty"], ["Mỗi giá trị khác nhau sẽ có một cột.", "Each distinct value will get a column."], { cs: V.map(() => 0), lines: [0] });
    for (const q of S) push(2, q.c === 1 ? [`Gặp ${num(q.x)} lần đầu`, `First ${numE(q.x)}`] : [`Lại gặp ${num(q.x)}: ${q.c} lần`, `${numE(q.x)} again: ${q.c} times`], q.c === 1 ? ["Mở một cột mới, ghi 1.", "Open a new column with 1."] : q.c === 2 ? ["Từ giờ số này không được cộng nữa.", "From now on this number is out."] : ["Nó đã bị loại từ trước.", "It was out already."], { i: q.i, j: q.j, cs: q.cs, lines: [1, 2] });
    let t = 0;
    V.forEach((v, j) => { const ok = C[j] === 1; if (ok) t += v; push(2, ok ? [`${num(v)} có 1 lần: cộng, được ${num(t)}`, `${numE(v)} appears once: add it, ${numE(t)}`] : [`${num(v)} có ${C[j]} lần: bỏ`, `${numE(v)} appears ${C[j]} times: skip`], ok ? [`Tổng: ${num(t - v)} + ${num(v)} = <b>${num(t)}</b>.`, `Sum: ${numE(t - v)} + ${numE(v)} = <b>${numE(t)}</b>.`] : [`Tổng giữ nguyên ${num(t)}.`, `The sum stays at ${numE(t)}.`], { j, cs: [...C], u: j + 1, t, lines: ok ? [4, 5, 6] : [4, 5] }); });
    end([`Tổng là <b>${num(answer)}</b>.`, `The sum is <b>${numE(answer)}</b>.`], ["Một lượt đếm, một lượt cộng: <b>O(n)</b>. Đếm lại cho từng số thì mất O(n²).", "One pass to count and one to add: <b>O(n)</b>. Recounting for every number takes O(n²)."], ["Quyết định phụ thuộc vào <b>cả mảng</b>? Tách làm hai lượt: <b>đếm trước, chọn sau</b>. Bài 387 cũng vậy.", "Does the decision depend on <b>the whole array</b>? Use two passes: <b>count, then choose</b>. Problem 387 does the same."], { cs: [...C], u: V.length, t: answer, lines: [7] });
    return { answer, steps, A, V, C };
  },

  draw(st, g, { A, V, C, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const solo = (v) => C[V.indexOf(v)] === 1;
    cells("a", A, (v, i) => (st.show || st.done ? (solo(v) ? "g2#" : "line") : st.trap ? (A.indexOf(v) < i ? "line-" : solo(v) ? "g2" : "red#") : i === st.i ? "g1#" : st.i === undefined || i > st.i ? "g0" : "line"), { max: 48, idx: false });
    y += 8;
    if (st.cs) {
      const look1 = (v, i, j) => (!st.cs[j] ? "line~-" : st.u !== undefined && j < st.u ? (C[j] === 1 ? "g2#" : "red") : j === st.j ? "g1!" : st.cs[j] > 1 ? "red" : "g0"), T = table("t", [V.map((v, j) => (st.cs[j] ? v : "")), st.cs.map((v) => (v ? v : ""))], look1, { side: [["số", "value"], ["số lần", "count"]], sw: 50, max: 46, h: 34 });
      if (st.u !== undefined && !st.done) g.box("cur", T.X(st.j), (T.Y(0) + T.Y(1)) / 2, T.c + 2, 2 * T.h + 3, { t: "", fill: "none", c: "g1", on: true, r: 7, layer: 2 });
      y += 6;
      note("sum", st.t === undefined ? [" ", " "] : [`tổng: ${st.t}`, `sum: ${st.t}`], { size: 15.5, bold: true, c: "g2" });
    }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
