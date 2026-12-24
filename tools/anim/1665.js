const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1665, Minimum Initial Energy to Finish Tasks. Tasks with the largest gap between needed and spent energy go first, and the answer is built from the last task back. Viewers play, pause, step or scrub, switch language, change speed and try random tasks. It reads like a greedy ordering visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 3], [2, 4], [10, 11], [10, 12], [8, 9]]] },
    three: { name: ["Ba việc", "Three tasks"], input: [[[1, 2], [2, 4], [4, 8]]] },
    gap: { name: ["Tốn ít, đòi nhiều", "Cheap but demanding"], input: [[[1, 1], [1, 10]]] },
  },
  random() { const R = (a) => Math.floor(Math.random() * a); return [Array.from({ length: 5 }, () => { const a = 1 + R(9); return [a, a + R(8)]; })]; },
  code: [
    ["xếp việc theo (cần − tốn) tăng dần", "sort tasks by (minimum − actual), ascending"],
    ["can = 0        # đi ngược từ việc làm cuối", "need = 0       # go back from the last task"],
    ["for tốn, cần in các việc:", "for actual, minimum in tasks:"],
    ["    can = max(can + tốn, cần)", "    need = max(need + actual, minimum)"],
    ["return can", "return need"],
  ],

  record([T]) {
    const n = T.length, small = n <= 7 && T.every(([a, b]) => b <= 999), steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), O = T.map((t, i) => [...t, i]).sort((p, q) => q[1] - q[0] - (p[1] - p[0]) || p[2] - q[2]), needOf = (L) => { let k = 0; for (let i = L.length - 1; i >= 0; i--) k = Math.max(k + L[i][0], L[i][1]); return k; }; let need = 0; const N = Array(n + 1).fill(0), log = []; for (let i = n - 1; i >= 0; i--) { const [a, b] = O[i], s = need + a; need = Math.max(s, b); N[i] = need; if (small) log.push({ i, a, b, s, need }); }
    if (n <= 6) { let z = 1e18; const p = (L, r) => { if (!r.length) { z = Math.min(z, needOf(L)); return; } r.forEach((t, i) => p([...L, t], [...r.slice(0, i), ...r.slice(i + 1)])); }; p([], T); if (z !== need) throw new Error(`trying every order gives ${z}, not ${need}`); } const giv = needOf(T), rev = needOf(O.slice().reverse()), sum = T.reduce((a, t) => a + t[0], 0), en = small ? (L, s) => { const v = [s]; L.forEach((t) => v.push(v.at(-1) - t[0])); return v; } : null, tk = (k) => `${k} ${k === 1 ? "task" : "tasks"}`; const wr = rev > giv ? rev : giv, L1 = rev > giv ? O.slice().reverse() : T;

    push(0, ["Cần bao nhiêu sức lúc đầu?", "How much energy to start with?"], [`Mỗi việc <b>tốn</b> một phần sức, nhưng chỉ được bắt đầu khi đang có ít nhất mức <b>cần</b>. Tự chọn thứ tự làm. Lúc đầu cần ít nhất bao nhiêu sức?`, `Each task <b>spends</b> some energy but may only start while you hold at least its <b>minimum</b>. Pick the order. What is the least starting energy?`], small ? { L: T } : {});
    push(1, ["Thứ tự có quan trọng", "Order matters"], wr > need ? [`Tổng sức tốn luôn là ${sum}, nhưng làm theo thứ tự này phải có <b>${wr}</b> lúc đầu. Việc <b>đòi nhiều mà tốn ít</b> để về cuối thì phải giữ sức thừa cho nó.`, `The total spent is always ${sum}, yet this order needs <b>${wr}</b> at the start. A task that <b>demands much but spends little</b>, left to the end, forces you to save spare energy.`] : [`Tổng sức tốn luôn là <b>${sum}</b>. Lần này làm thế nào cũng cần ${need}, nhưng thường thì thứ tự xấu <b>đòi thêm sức thừa</b>.`, `The total spent is always <b>${sum}</b>. Here any order needs ${need}, but usually a bad order <b>demands spare energy</b>.`], small ? { L: L1, bad: wr > need } : {});
    push(2, ["Chênh lệch lớn làm trước", "Largest gap first"], ["Xếp theo <b>cần − tốn</b>, lớn trước. Việc có chênh lệch lớn đòi nhiều sức thừa, nên làm lúc <b>sức còn đầy</b>.", "Sort by <b>minimum − actual</b>, largest first. A big gap demands spare energy, so do it while <b>you still have plenty</b>."], { ...(small ? { L: O, gap: true } : {}), lines: [0] });
    if (small) log.forEach((e) => push(2, e.i === n - 1 ? ["Tính ngược từ việc cuối", "Go back from the last task"] : [`Trước việc thứ ${e.i + 1}`, `Before task ${e.i + 1}`], e.b > e.s ? [`Đủ làm hết phần sau là ${e.s}, nhưng việc này <b>đòi ít nhất ${e.b}</b>. Vậy phải có ${e.b}.`, `${e.s} would cover the rest, but this task <b>demands at least ${e.b}</b>. So ${e.b} is required.`] : [`Phần sau cần ${e.s - e.a}, việc này tốn ${e.a}: phải có <b>${e.s}</b>${e.b === e.s ? `, vừa đúng mức đòi` : `, dư so với mức đòi ${e.b}`}.`, `The rest needs ${e.s - e.a} and this one spends ${e.a}: <b>${e.s}</b> is required${e.b === e.s ? ", exactly the minimum asked" : `, above the minimum ${e.b}`}.`], { L: O, gap: true, N, from: e.i, calc: [{ t: `max(${e.s - e.a} + ${e.a}, ${e.b}) = ${e.need}`, c: "g2" }], lines: [1, 2, 3] }));
    else push(2, ["Tính ngược từ việc cuối", "Go back from the last task"], ["Trước mỗi việc phải có đủ cho phần sau cộng phần nó tốn, và không dưới mức nó đòi.", "Before each task you need enough for the rest plus what it spends, and no less than its minimum."], { lines: [1, 2, 3] });
    if (small) push(2, ["Làm thử một lượt", "Check by doing it"], [`Bắt đầu với <b>${need}</b>: trước việc nào cũng <b>đủ mức cần</b>, xong hết còn dư ${need - sum}.`, `Start with <b>${need}</b>: every task finds <b>its minimum met</b>, and ${need - sum} is left at the end.`], { L: O, run: en(O, need) });
    const E = small ? { L: O, gap: true, N, from: 0, end: true } : {}; push(3, [`Kết quả: ${need}`, `Result: ${need}`], [`Cần ít nhất <b>${need}</b> sức lúc đầu để làm hết ${n} việc.`, `At least <b>${need}</b> energy is needed to finish ${n === 1 ? "the task" : `all ${tk(n)}`}.`], { ...E, lines: [4] });
    push(3, ["Chi phí", "Cost"], ["Một lần xếp thứ tự và một lượt đi: <b>n × log n</b>.", "One sort and one pass: <b>n × log n</b>."], E);
    push(3, ["Điều nên nhớ", "What to remember"], ["Tìm thứ tự tốt nhất? Thử <b>đổi chỗ hai việc kề nhau</b> và xem ai nên đứng trước. Ở đây chỉ chênh lệch <b>cần − tốn</b> quyết định.", "Looking for the best order? <b>Swap two neighbours</b> and see who should go first. Here only the gap <b>minimum − actual</b> decides."], E);
    return { answer: need, steps, n, small };
  },

  draw(st, g, { n, small }) {
    const { W } = g, side = W > 640; if (!small) { g.text("big", W / 2, 60, [`${n} việc`, `${n} ${n === 1 ? "task" : "tasks"}`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const lab = side ? 130 : 84, u = Math.min(74, (W - lab - 4) / n), x0 = W / 2 + lab / 2 - (n * u) / 2, X = (i) => x0 + (i + 0.5) * u, row = (k, y, w, c) => g.text(k, x0 - 8, y, w, { size: 14, a: "end", c: c || "soft" }), cell = (k, i, y, t, o) => g.box(k + i, X(i), y, u - 6, 34, { t: String(t), size: 17, bold: true, r: 5, ...o }); const id = (t) => t[0] + "-" + t[1];
    g.text("hd", x0 + (n * u) / 2, 12, ["thứ tự làm →", "order of doing →"], { size: 14 }); row("r1", 44, ["tốn", "actual"], "g0"); row("r2", 84, ["cần", "minimum"], "g1"); st.L.forEach((t, i) => { const cur = st.from === i && !st.end, dm = st.from !== undefined && i > st.from && !st.end; cell("a", i, 44, t[0], { c: "g0", fill: "tint", dim: dm, on: cur }); cell("b", i, 84, t[1], { c: "g1", fill: "tint", dim: dm, on: cur }); });
    if (st.gap) { row("r3", 124, side ? ["cần − tốn", "minimum − actual"] : ["cần − tốn", "gap"]); st.L.forEach((t, i) => cell("g", i, 124, t[1] - t[0], { c: "soft", fill: "pane" })); } if (st.N) { row("r4", 176, ["phải có", "required"], "g2"); st.L.forEach((t, i) => { const k = i >= st.from; cell("n", i, 176, k ? st.N[i] : "", { c: k ? "g2" : "line", fill: k ? "tint" : "none", dash: !k, on: i === st.from }); }); }
    if (st.run) { row("r5", 136, ["đang có", "in hand"], "g2"); st.L.forEach((t, i) => cell("h", i, 136, st.run[i], { c: "g2", fill: "tint" })); g.text("rn", W / 2, 176, [`xong hết còn ${st.run.at(-1)}`, `${st.run.at(-1)} left at the end`], { size: 15 }); } g.text("floor", 0, 204, "");
  },
};
