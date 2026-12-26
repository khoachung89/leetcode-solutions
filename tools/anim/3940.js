const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3940, Limit Occurrences in Sorted Array. In a sorted array equal values are neighbours, so a value already has k kept copies exactly when the kept slot k places back holds it. Viewers play, pause, step or scrub, switch language, change speed and try random sorted arrays of 4 to 9 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 1, 1, 1, 2, 2, 3, 3, 3], 2] },
    ex1: { name: ["Mỗi giá trị một lần", "One copy each"], input: [[5, 5, 6, 6, 6, 9], 1] },
    ex2: { name: ["Không phải bỏ gì", "Nothing to drop"], input: [[4, 4, 4, 7], 3] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const A = arr(r(4, 9), () => r(1, 4)).sort((a, b) => a - b); return [A, r(1, 3)];
  },
  code: [
    "w = 0",
    "for x in nums:",
    "    if w < k or nums[w - k] != x:",
    "        nums[w] = x",
    "        w += 1",
    "return nums[:w]",
  ],

  record([A, K]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, seen = {}, plain = A.filter((v) => (seen[v] = (seen[v] || 0) + 1) <= K), one = [...new Set(A)], B = [], S = [];
    A.forEach((x, i) => { const w = B.length, c = w - K, ok = c < 0 || B[c] !== x, v = c < 0 ? null : B[c]; if (ok) B.push(x); S.push({ i, x, w, c, v, ok, B: [...B] }); });
    const answer = B, kv = (v) => "[" + v.join(", ") + "]";
    if (String(answer) !== String(plain)) throw new Error("the in-place pass differs from counting");
    push(0, [`Mỗi giá trị giữ tối đa ${K} lần`, `Keep each value at most ${K} time${es(K)}`], ["Mảng đã <b>sắp xếp</b>. Bỏ các bản dư, giữ nguyên thứ tự.", "The array is <b>sorted</b>. Drop the extra copies and keep the order."], { B: [] });
    push(0, [`Còn lại ${answer.length} số`, `${answer.length} number${es(answer.length)} remain${answer.length === 1 ? "s" : ""}`], [`Kết quả: <b>${kv(answer)}</b>.`, `The result: <b>${kv(answer)}</b>.`], { B: answer, all: 1 });
    push(1, ["Chỉ so với số vừa giữ?", "Compare only with the last kept number?"], [`Giống nhau thì bỏ sẽ cho ${kv(one)}: mỗi giá trị chỉ còn <b>1 lần</b>` + (K > 1 ? ". Bỏ quá tay." : ". Chỉ đúng khi k = 1."), `Dropping equals gives ${kv(one)}: only <b>1 copy</b> of each value` + (K > 1 ? ". That drops too many." : ". It is right only when k = 1.")], { B: one, bad: K > 1 });
    push(1, [`Ý chính: nhìn lùi lại ${K} ô`, `Key idea: look ${K} place${es(K)} back`], [`Các số bằng nhau đứng liền nhau. Nếu ô cách ${K} chỗ trong phần đã giữ cũng là x thì x đã đủ <b>${K} lần</b>.`, `Equal numbers are neighbours. If the kept slot ${K} back also holds x, then x already has <b>${K} cop${K === 1 ? "y" : "ies"}</b>.`], { B: [] });
    push(2, ["Chưa giữ số nào: w = 0", "Nothing kept yet: w = 0"], ["w là chỗ ghi tiếp theo.", "w is the next slot to write."], { B: [], i: -1, lines: [0] });
    S.forEach((q) => push(2, q.ok ? [`Giữ ${q.x}`, `Keep ${q.x}`] : [`Bỏ ${q.x}: đã đủ ${K} lần`, `Drop ${q.x}: it already has ${K}`], q.c < 0 ? [`Mới giữ ${q.w} số, chưa tới ${K}, nên chắc chắn còn chỗ.`, `Only ${q.w} kept so far, fewer than ${K}, so there is surely room.`] : q.ok ? [`Ô ${q.c} là ${q.v}, khác ${q.x}. Ghi vào ô ${q.w}.`, `Slot ${q.c} holds ${q.v}, not ${q.x}. Write into slot ${q.w}.`] : [`Ô ${q.c} cũng là ${q.x}. Không ghi, w vẫn là ${q.w}.`, `Slot ${q.c} holds ${q.x} too. Write nothing, w stays ${q.w}.`], { i: q.i, B: q.B, cmp: q.c, ok: q.ok, w: q.ok ? q.w : -1, lines: q.ok ? [1, 2, 3, 4] : [1, 2] }));
    end([`Trả về <b>${kv(answer)}</b>.`, `Return <b>${kv(answer)}</b>.`], ["Đi một lượt: <b>O(n)</b>. Ghi đè ngay trên mảng nên bộ nhớ thêm là <b>O(1)</b>.", "One pass: <b>O(n)</b>. It overwrites the array itself, so extra memory is <b>O(1)</b>."], ["Mảng đã sắp xếp? So với phần tử <b>cách k ô trong phần đã giữ</b> thay cho việc đếm. Bài 26 là k = 1, bài 80 là k = 2.", "Sorted array? Compare with the element <b>k places back in the kept part</b> instead of counting. Problem 26 is k = 1 and problem 80 is k = 2."], { B: answer, all: 1, i: n, lines: [5] });
    return { answer, steps, A, K, n };
  },

  draw(st, g, { A, K, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 4;
    note("l1", ["đọc", "read"], { size: 13.5 });
    const at = st.i ?? -2, R = cells("a", A, (v, i) => (i === at ? "g1#" : at >= 0 && i < at ? "line-" : "g0"), { idx: false });
    y += 26;
    const slots = A.map((_, i) => st.B[i] ?? ""), K2 = cells("b", slots, (v, i) => (v === "" ? "line~" : st.bad ? "red" : i === st.w ? "g2#" : st.cmp === i ? (st.ok ? "g3!" : "red!") : "g2"));
    if (at >= 0 && at < n && st.cmp >= 0) g.line("cmp", R.X(at), R.y + R.h / 2 + 2, K2.X(st.cmp), K2.y - K2.h / 2 - 3, { c: st.ok ? "g3" : "red", w: 2.5, arrow: true });
    note("l2", ["phần đã giữ (vẽ riêng cho dễ nhìn, thật ra ghi ngay trên mảng)", "the kept part (drawn apart; it really overwrites the same array)"], { size: 13 });
    if (st.done) ans("[" + answer.join(", ") + "]");
    g.text("floor", 0, y, "");
  },
};
