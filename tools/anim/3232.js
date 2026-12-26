const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3232, Find if Digit Game Can Be Won. Alice has only two choices, so add up the one-digit numbers and the two-digit numbers and compare. She wins unless the two sums are equal. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of one-digit and two-digit numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 14, 3, 4, 5]] },
    ex1: { name: ["Hai tổng bằng nhau", "Two equal sums"], input: [[1, 2, 3, 4, 10]] },
    ex2: { name: ["Chỉ có một nhóm", "Only one group"], input: [[12, 31]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const a = arr(r(3, 5), () => r(2, 9)), s = a.reduce((x, v) => x + v, 0), b = r(0, 2) ? arr(r(1, 2), () => r(10, 19)) : s > 9 ? [s] : [10], o = [...a, ...b]; for (let i = o.length - 1; i; i--) { const j = r(0, i); [o[i], o[j]] = [o[j], o[i]]; } return [o];
  },
  code: [
    "def canAliceWin(nums):",
    "    single = double = 0",
    "    for x in nums:",
    "        if x < 10:",
    "            single += x",
    "        else:",
    "            double += x",
    "    return single != double",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const sum = (l) => l.reduce((a, v) => a + v, 0), one = A.filter((v) => String(v).length === 1), two = A.filter((v) => String(v).length === 2), a = sum(one), b = sum(two), plain = a > b || b > a, n = A.length;
    const lead = (vi) => (a === b ? (vi ? "Hai tổng bằng nhau" : "The sums are equal") : a > b ? (vi ? "nhóm một chữ số" : "the one-digit group") : (vi ? "nhóm hai chữ số" : "the two-digit group"));
    push(0, ["Alice chọn một nhóm", "Alice picks one group"], ["Alice lấy <b>tất cả</b> số một chữ số, hoặc <b>tất cả</b> số hai chữ số. Bob lấy phần còn lại. Tổng của Alice phải <b>lớn hơn hẳn</b> thì cô mới thắng.", "Alice takes <b>all</b> the one-digit numbers or <b>all</b> the two-digit numbers. Bob gets the rest. She wins only if her sum is <b>strictly larger</b>."], { t: 0 });
    push(0, plain ? ["Alice thắng được: đúng", "Alice can win: true"] : ["Alice không thắng được: sai", "Alice cannot win: false"], plain ? [`Cô chọn ${lead(1)}: <b>${num(Math.max(a, b))}</b> so với ${num(Math.min(a, b))}.`, `She picks ${lead(0)}: <b>${numE(Math.max(a, b))}</b> against ${numE(Math.min(a, b))}.`] : [`Chọn nhóm nào cũng được <b>${num(a)}</b>, bằng đúng của Bob.`, `Either group gives <b>${numE(a)}</b>, exactly what Bob gets.`], { t: n });
    push(1, ["Cứ lấy các số to hơn?", "Just take the bigger numbers?"], b > a ? [`Lần này nhóm hai chữ số đúng là lớn hơn (${num(b)} so với ${num(a)}), nhưng nhiều số nhỏ <b>cộng lại</b> vẫn có thể thắng.`, `Here the two-digit group really is larger (${numE(b)} against ${numE(a)}), but many small numbers <b>together</b> can still win.`] : [`Các số hai chữ số trông to hơn, nhưng ở đây chỉ cộng được ${num(b)}, ${a === b ? "chỉ <b>bằng</b>" : "<b>thua</b>"} ${num(a)} của nhóm nhỏ.`, `The two-digit numbers look bigger, but here they add up to only ${numE(b)}, which ${a === b ? "just <b>ties</b>" : "<b>loses</b> to"} the small ones' ${numE(a)}.`], { t: n, bad: b <= a });
    push(1, ["Chỉ có hai cách chọn", "There are only two choices"], ["Cộng riêng từng nhóm rồi so. Hai tổng <b>khác nhau</b> thì Alice lấy bên lớn. Chỉ khi <b>bằng nhau</b> cô mới không thắng.", "Add up each group and compare. If the sums <b>differ</b>, Alice takes the larger. Only when they are <b>equal</b> can she not win."], { t: 0 });
    push(2, ["Hai tổng bắt đầu từ 0", "Both sums start at 0"], ["Đi qua từng số, bỏ vào đúng nhóm.", "Go through the numbers and put each into its group."], { t: 0, lines: [1] });
    let s = 0, d = 0; const big = n > 9;
    A.forEach((x, i) => { const o = x < 10; if (o) s += x; else d += x; if (!big) push(2, o ? [`${x} có một chữ số`, `${x} has one digit`] : [`${x} có hai chữ số`, `${x} has two digits`], [`Tổng nhóm ${o ? "một" : "hai"} chữ số thành <b>${num(o ? s : d)}</b>.`, `The ${o ? "one" : "two"}-digit sum becomes <b>${numE(o ? s : d)}</b>.`], { t: i + 1, i, lines: o ? [2, 3, 4] : [2, 5, 6] }); });
    if (big) push(2, ["Cộng hết mảng", "Add up the whole array"], [`${num(s)} và ${num(d)}.`, `${numE(s)} and ${numE(d)}.`], { t: n, lines: [2, 3, 4, 5, 6] });
    const answer = s !== d; if (answer !== plain) throw new Error("differs");
    push(2, answer ? [`${num(s)} ≠ ${num(d)}: có bên lớn hơn`, `${numE(s)} ≠ ${numE(d)}: one side is larger`] : [`${num(s)} = ${num(d)}: không bên nào hơn`, `${numE(s)} = ${numE(d)}: neither is larger`], answer ? [`Alice lấy ${lead(1)}.`, `Alice takes ${lead(0)}.`] : ["Alice chọn bên nào cũng chỉ hòa.", "Whichever Alice takes, it is only a tie."], { t: n, cmp: 1, lines: [7] });
    end([answer ? "Alice thắng được: <b>đúng</b>." : "Alice không thắng được: <b>sai</b>.", answer ? "Alice can win: <b>true</b>." : "Alice cannot win: <b>false</b>."], ["Cộng một lượt: <b>O(n)</b> thời gian, O(1) bộ nhớ.", "One pass of adding: <b>O(n)</b> time, O(1) memory."], ["Được chọn bên lớn hơn trong hai bên thì chỉ thua khi <b>bằng nhau</b>. Nhiều bài “trò chơi” thật ra chỉ là một phép so sánh.", "If you may pick the larger of two sides, you fail only when they are <b>equal</b>. Many “game” problems are really one comparison."], { t: n, cmp: 1, lines: [7] });
    return { answer, steps, A, a, b, big };
  },

  draw(st, g, { A, a, b, big, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!big) cells("a", A, (v, i) => (i === st.i ? (v < 10 ? "g0#" : "g3#") : i < st.t ? (v < 10 ? "g0" : "g3") : "line"), { idx: false, max: 48 });
    const G = [["một chữ số", "one digit", "g0"], ["hai chữ số", "two digits", "g3"]], top = Math.max(a, b, 1), sc = (W - 16) / top; y += 6;
    G.forEach((w, k) => { const L = A.slice(0, st.t).map((v, i) => [v, i]).filter(([v]) => (v > 9) === (k === 1)), s = L.reduce((p, [v]) => p + v, 0), win = st.cmp && answer && s === top, c = st.cmp ? (win ? "g2" : answer ? "soft" : "red") : st.bad && k ? "red" : w[2];
      g.text("h" + k, 8, y + 10, g.t([w[0], w[1]]) + ": " + s + (win ? g.t([" (Alice lấy)", " (Alice takes this)"]) : ""), { size: 15, bold: true, a: "start", c }); let x = 8; g.line("b" + k, 8, y + 40, W - 8, y + 40, { c: "line", dash: true });
      L.forEach(([v, i]) => { const q = v * sc; g.box("s" + i, x + q / 2, y + 40, Math.max(2, q - 2), 32, { t: q > (v > 9 ? 22 : 13) ? v : "", size: 15, bold: true, r: 5, c, fill: win ? "solid" : "tint" }); x += q; }); y += 68; });
    if (st.done) ans(answer ? ["đúng", "true"] : ["sai", "false"]);
    g.text("floor", 0, y, "");
  },
};
