const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3542, Minimum Operations to Convert All Elements to Zero. Two equal values share one operation unless something smaller stands between them. A strictly increasing stack holds exactly the values still open for sharing. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 1, 4, 4, 2, 4, 1, 0, 3]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 1, 2, 1, 2]] },
    ex1: { name: ["Toàn số 0", "All zeros"], input: [[0, 0, 0]] },
    ex2: { name: ["Tăng dần", "Increasing"], input: [[1, 2, 3, 4, 5]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(5, 10), () => r(0, 5))];
  },
  code: [
    ["ngăn xếp = rỗng,   đếm = 0", "stack = empty,   count = 0"],
    ["với mỗi số x:", "for each number x:"],
    ["    khi đỉnh > x:   bỏ đỉnh      (x chặn nó lại)", "    while the top > x:   pop it      (x blocks it)"],
    ["    nếu x > 0 và đỉnh ≠ x:   đếm += 1,   đặt x lên      (đỉnh = x thì dùng chung)", "    if x > 0 and the top ≠ x:   count += 1,   push x      (top = x shares)"],
    ["return đếm", "return count"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, S = [], T = [], O = [], of = Array(n).fill(-1); let c = 0; A.forEach((x, i) => { const po = []; while (S.length && A[S.at(-1)] > x) po.push(A[S.pop()]); let k = 0; if (x > 0) { if (!S.length || A[S.at(-1)] < x) { c++; k = 1; S.push(i); of[i] = O.length; O.push([i, i, x]); } else { k = 2; of[i] = of[S.at(-1)]; O[of[i]][1] = i; } } if (T.length < 16) T.push({ i, x, po: po.slice(0, 6), np: po.length, k, c, S: S.slice(-10).map((q) => A[q]), O: n <= 14 ? O.map((q) => [...q]) : [], of: n <= 14 ? [...of] : [] }); }); const answer = c, ds = new Set(A.filter((x) => x)).size, fin = n <= 14 ? { O, of } : { O: [], of: [] };
    push(0, ["Biến cả mảng thành 0", "Turn the whole array into 0"], ["Mỗi lần chọn một đoạn, mọi số <b>bằng số nhỏ nhất</b> của đoạn thành 0.", "Each operation picks a block and zeroes every number <b>equal to its minimum</b>."], {});
    push(0, answer ? [`Ít nhất ${num(answer)} lần`, `At least ${numE(answer)} operation${es(answer)}`] : ["Đã là 0 hết", "Already all zeros"], ["Mỗi vạch ngang là một lần: các số nó nối thành 0 cùng lúc.", "Each horizontal line is one operation, zeroing what it connects."], fin);
    push(1, ["Mỗi giá trị khác nhau một lần?", "One per different value?"], ds === answer ? [`Ở đây đúng là ${ds}, nhưng thường <b>không đủ</b>: hai số bằng nhau có thể bị chặn.`, `Here it is indeed ${ds}, but often <b>not enough</b>: equal values may be blocked.`] : [`Có ${ds} giá trị khác nhau, nhưng cần <b>${num(answer)}</b> lần.`, `There ${ds === 1 ? "is" : "are"} ${ds} different value${es(ds)}, yet it takes <b>${numE(answer)}</b>.`], {});
    push(1, ["Khi nào hai số bằng nhau đi chung?", "When can equal values share?"], ["Khi giữa chúng <b>không có số nào nhỏ hơn</b>. Số lớn hơn ở giữa thì không sao.", "When <b>nothing smaller</b> stands between them. Larger ones do no harm."], {});
    push(2, ["Ngăn xếp giữ các giá trị còn mở", "The stack holds the open values"], ["Số nhỏ hơn đến thì mọi số lớn hơn <b>bị đóng lại</b>. Ngăn xếp luôn tăng dần.", "A smaller number <b>closes</b> all the larger ones. The stack stays increasing."], { S: [], i: -1, c: 0, O: [], of: [], lines: [0] });
    T.forEach((t) => push(2, t.k === 1 ? [`Số ${num(t.x)}: thao tác mới`, `Value ${numE(t.x)}: a new operation`] : t.k ? [`Số ${num(t.x)}: dùng chung`, `Value ${numE(t.x)}: shared`] : ["Số 0: không cần làm gì", "Value 0: nothing to do"], [`${t.np ? `Đóng lại ${t.po.map((v) => num(v)).join(", ")}. ` : ""}${t.k === 1 ? `Không có ${num(t.x)} nào còn mở. Tổng <b>${num(t.c)}</b>.` : t.k ? `Đỉnh ngăn xếp cũng là <b>${num(t.x)}</b>, đi cùng một lần.` : "Số 0 chặn mọi thứ."}`, `${t.np ? `Closes ${t.po.map((v) => numE(v)).join(", ")}. ` : ""}${t.k === 1 ? `No ${numE(t.x)} is open. Total <b>${numE(t.c)}</b>.` : t.k ? `The top is also <b>${numE(t.x)}</b>, so they go together.` : "A 0 blocks everything."}`], { i: t.i, S: t.S, c: t.c, O: t.O, of: t.of, k: t.k, lines: [1, ...(t.np ? [2] : []), ...(t.x ? [3] : [])] }));
    end([`Ít nhất <b>${num(answer)}</b> lần.`, `At least <b>${numE(answer)}</b> operation${es(answer)}.`], ["Mỗi số vào ra ngăn xếp nhiều nhất một lần: <b>O(n)</b>.", "Each number enters and leaves the stack at most once: <b>O(n)</b>."], ["\"Bị chặn bởi số nhỏ hơn\" là dấu hiệu của <b>ngăn xếp đơn điệu</b>.", "\"Blocked by something smaller\" is the sign of a <b>monotonic stack</b>."], { ...fin, lines: [4] });
    return { answer, steps, A, n };
  },

  draw(st, g, { A, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (n > 14) note("b", ["(mảng quá dài để vẽ)", "(too long to draw)"]); else { const mc = Math.min(50, (W - 10) / n), co = ["g0", "g1", "g2", "g3", "g4"], big = Math.max(...A) > 9999, on = st.of && st.of.length, cc = (i) => (on && st.of[i] >= 0 ? co[st.of[i] % 5] : ""); y += 8; const q = bars("b", A, 130, (v, i) => (st.of ? cc(i) + (i === st.i ? "!" : "") : ""), { max: mc, size: big ? 8 : undefined }); (st.O || []).forEach(([a, b, v], k) => { const x1 = q.X(a) - mc / 2 + 4, x2 = q.X(b) + mc / 2 - 4; g.line("o" + k, x1, q.Y(v), x2, q.Y(v), { c: co[k % 5], w: 4, layer: 2 }); });
    if (st.S) { note("n", ["ngăn xếp, đỉnh bên phải", "the stack, top on the right"], { size: 13 }); chips("s", st.S.length ? st.S : [["rỗng", "empty"]], (_, j) => (st.S.length ? "g4" + (j === st.S.length - 1 ? "!" : "") : "-"), { size: 15 }); chips("z", [[`đếm: ${st.c}`, `count: ${st.c}`]], () => (st.k === 1 ? "g2!" : "g2")); } }
    if (st.done) ans([`${answer} lần`, `${answer} operation${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
