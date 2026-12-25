const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2787, Ways to Express an Integer as Sum of Powers. The powers 1, 2ˣ, 3ˣ, … are items that can each be used once. A row counts the ways to reach every sum; adding an item copies the row and shifts it by that power. Reading the old row keeps each item to one use. Viewers play, pause, step or scrub, switch language, change speed and try random small n and x.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [7, 1] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [10, 2] },
    ex1: { name: ["Không có cách nào", "No way at all"], input: [7, 2] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return (() => { const x = r(1, 3); return [x === 1 ? r(3, 10) : r(3, 13), x]; })();
  },
  code: [
    ["cách[0] = 1,     các ô khác = 0", "ways[0] = 1,     the others = 0"],
    ["với mỗi cơ số b mà bˣ ≤ n:     p = bˣ", "for each base b with bˣ ≤ n:     p = bˣ"],
    ["    với s từ n về p:          (giảm dần, mỗi cơ số một lần)", "    for s from n down to p:          (downward, one use each)"],
    ["        cách[s] += cách[s − p]", "        ways[s] += ways[s − p]"],
    ["trả về cách[n] mod 1.000.000.007", "return ways[n] mod 1,000,000,007"],
  ],

  record([n, x]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const M = 1000000007, sm = n <= 14, D = Array(n + 1).fill(0), T = []; D[0] = 1; let S = [[]]; for (let b = 1; b ** x <= n; b++) { const p = b ** x, o = [...D]; for (let s = n; s >= p; s--) D[s] = (D[s] + D[s - p]) % M; if (sm) { T.push({ b, p, o, D: [...D] }); S = [...S, ...S.map((q) => [...q, b])].filter((q) => q.reduce((a, v) => a + v ** x, 0) <= n); } } const answer = D[n], W1 = sm ? S.filter((q) => q.reduce((a, v) => a + v ** x, 0) === n) : [], pw = x === 1 ? "" : ["", "", "²", "³", "⁴", "⁵"][x], wr = (q) => q.map((v) => v + pw).join(" + ");
    push(0, [`Viết ${num(n)} thành tổng các lũy thừa bậc ${x}`, `Write ${numE(n)} as a sum of ${["", "first", "second", "third", "fourth", "fifth"][x]} powers`], ["Các cơ số phải <b>khác nhau</b>. Có bao nhiêu cách? Thứ tự không tính.", "The bases must be <b>different</b>. How many ways? Order does not count."], {});
    push(0, [`Có ${num(answer)} cách`, `There ${answer === 1 ? "is 1 way" : `are ${numE(answer)} ways`}`], W1.length ? [`Ví dụ <b>${num(n)} = ${wr(W1.at(-1))}</b>.`, `For example <b>${numE(n)} = ${wr(W1.at(-1))}</b>.`] : answer ? ["Lấy phần dư khi chia 1.000.000.007.", "Taken modulo 1,000,000,007."] : ["Không tổ hợp nào cộng ra đúng số đó.", "No combination adds up to it."], { L: W1.map(wr) });
    push(1, ["Thử chọn hay bỏ từng cơ số?", "Try taking or leaving each base?"], ["Với n = 300, x = 1 có hơn <b>10¹¹</b> cách.", "For n = 300, x = 1 there are over <b>10¹¹</b> ways."], {});
    push(2, ["Đếm số cách cho mọi tổng", "Count ways for every sum"], ["Mỗi lũy thừa là một món, dùng <b>nhiều nhất một lần</b>. Tổng 0 có một cách: không chọn gì.", "Each power is an item used <b>at most once</b>. Sum 0 has one way: choose nothing."], sm ? { D: [1, ...Array(n).fill(0)], lines: [0] } : { lines: [0] });
    T.forEach((t) => { const c = t.D[n] - t.o[n]; push(2, [`Thêm ${t.b}${pw}${x > 1 ? ` = ${t.p}` : ""}`, `Add ${t.b}${pw}${x > 1 ? ` = ${t.p}` : ""}`], [`Mỗi ô nhận thêm giá trị <b>cũ</b> cách nó ${t.p} ô về bên trái. Tổng ${n}: ${t.o[n]} + ${t.o[n - t.p]} = <b>${t.D[n]}</b>.`, `Each cell adds the <b>old</b> value ${t.p} place${es(t.p)} to its left. Sum ${n}: ${t.o[n]} + ${t.o[n - t.p]} = <b>${t.D[n]}</b>.`], { ...t, on: true, lines: [1, 2, 3] }); }); if (!sm) push(2, ["Thêm từng lũy thừa một", "Add the powers one by one"], ["Mỗi ô s nhận thêm số cách của s − p.", "Each cell s adds the ways of s − p."], { lines: [1, 2, 3] });
    end([`Có <b>${num(answer)}</b> cách.`, `<b>${numE(answer)}</b> way${es(answer)}.`], ["Mỗi lũy thừa một lượt qua hàng: nhiều nhất <b>O(n²)</b>.", "One pass over the row per power: at most <b>O(n²)</b>."], ["Mỗi món dùng một lần, cộng ra đúng số cho trước? Đó là <b>cái túi</b>, duyệt tổng giảm dần.", "Each item once, adding to an exact sum? That is a <b>knapsack</b>: go downward."], { L: W1.map(wr), D: sm ? [...D] : null, lines: [4] });
    return { answer, steps, n, x, sm, out: num(answer), outE: numE(answer), one: answer === 1 };
  },

  draw(st, g, { n, x, sm, out, outE, one }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(n quá lớn để vẽ)", "(n too large to draw)"]); else { const O = { max: 40, h: 30 }; if (st.on) { note("on", ["trước khi thêm:", "before:"], { size: 13 }); const A = cells("o", st.o, (_, i) => (i <= n - st.p ? (i === n - st.p ? "g0!" : "g0") : ""), { ...O, idx: false }); const y1 = y - 4; y += 30; const top = y, B = cells("d", st.D, (_, i) => (i >= st.p ? (i === n ? "g2!" : "g2") : ""), O); for (let s = st.p; s <= n; s++) g.line("m" + s, A.X(s - st.p), y1 - 3, B.X(s), top - 1, { c: s === n ? "g1" : "soft", w: s === n ? 2.8 : 1.4, arrow: true }); note("dn", ["sau khi thêm, theo từng tổng", "after, for each sum"], { size: 13 }); } else if (st.D) { note("dn", ["số cách cho mỗi tổng:", "ways for each sum:"], { size: 13 }); cells("d", st.D, (_, i) => (st.done && i === n ? "g2!" : i === 0 && !st.done ? "g0!" : ""), O); } else cells("d", Array.from({ length: n + 1 }, () => ""), (_, i) => (i === n ? "g1!" : ""), O); if (st.L && st.L.length) st.L.slice(0, 6).forEach((q, i) => note("L" + i, q, { size: 14, bold: true, c: "g3" })); }
    if (st.done) ans([`${out} cách`, `${outE} way${one ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
