const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2207, Maximize Number of Subsequences in a String. Count for every second letter how many first letters stand before it. The extra letter belongs at an end, the first letter in front of everything or the second letter behind everything. Viewers play, pause, step or scrub, switch language, change speed and try random short texts.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["bacabb", "ab"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["abdcdbc", "ac"] },
    ex1: { name: ["Mẫu hai chữ giống nhau", "Both letters equal"], input: ["aaa", "aa"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const p = "abc"[r(0, 2)] + "abc"[r(0, 2)]; return [arr(r(1, 9), () => "abc"[r(0, 2)]).join(""), p];
  },
  code: [
    ["cặp = 0,   số x = 0,   số y = 0          (mẫu là xy)", "pairs = 0,   count x = 0,   count y = 0          (the pattern is xy)"],
    ["với mỗi chữ c:", "for each letter c:"],
    ["    c = y:     cặp += số x,     số y += 1", "    c = y:     pairs += count x,     count y += 1"],
    ["    c = x:     số x += 1", "    c = x:     count x += 1"],
    ["trả về cặp + max(số x, số y)          (thêm y ở cuối, hoặc x ở đầu)", "return pairs + max(count x, count y)          (y at the end, or x at the front)"],
  ],

  record([S, P]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = S.length, x = P[0], y0 = P[1], sm = n <= 11, T = [], B = []; let pr = 0, cx = 0, cy = 0; [...S].forEach((c, i) => { const ad = c === y0 ? cx : 0, bf = sm ? [...Array(i).keys()].filter((j) => S[j] === x) : []; if (c === y0) { pr += cx; cy++; } if (c === x) cx++; if (sm && (c === x || c === y0)) T.push({ i, c, ad, bf: c === y0 ? bf : [], pr, cx, cy }); }); const fr = cy >= cx, answer = pr + Math.max(cx, cy), wr = pr + Math.min(cx, cy), nS = fr ? x + S : S + y0;
    push(0, [`Thêm một chữ để có nhiều “${P}” nhất`, `Add one letter for the most “${P}”`], [`Chèn một chữ <b>${x}</b> hoặc <b>${y0}</b> vào đâu cũng được. Đếm số cặp ${x} đứng trước ${y0}, không cần liền nhau.`, `Insert one <b>${x}</b> or <b>${y0}</b> anywhere. Count the pairs of ${x} before ${y0}, not necessarily adjacent.`], { t: S });
    push(0, [`Được ${num(answer)} cặp`, `${numE(answer)} pair${es(answer)}`], [fr ? `Thêm ${x} vào đầu.` : `Thêm ${y0} vào cuối.`, fr ? `Add ${x} at the front.` : `Add ${y0} at the end.`], { t: nS, nw: fr ? 0 : n });
    push(1, fr ? [`Thêm ${y0} vào cuối?`, `Add ${y0} at the end?`] : [`Thêm ${x} vào đầu?`, `Add ${x} at the front?`], wr < answer ? [`Chỉ được <b>${num(wr)}</b>, kém ${num(answer)}. Phải so cả hai đầu.`, `Only <b>${numE(wr)}</b>, below ${numE(answer)}. Both ends must be compared.`] : ["Lần này hai đầu bằng nhau, nhưng thường khác. Phải so cả hai.", "Both ends tie here, but usually they differ. Compare them."], { t: fr ? S + y0 : x + S, nw: fr ? n : 0, bad: wr < answer });
    push(2, ["Trước hết đếm cặp có sẵn", "First count the pairs already there"], [`Mỗi chữ ${y0} ghép được với <b>mọi chữ ${x} đứng trước</b> nó. Chỉ cần nhớ đã gặp bao nhiêu ${x}.`, `Every ${y0} pairs with <b>all ${x} before it</b>. Just remember how many ${x} were seen.`], { t: S, K: [0, 0, 0], lines: [0] });
    if (sm) T.forEach((t) => push(2, t.c === y0 ? [`Chữ ${t.c} ở vị trí ${t.i}: thêm ${t.ad} cặp`, `Letter ${t.c} at ${t.i}: ${t.ad} more pair${es(t.ad)}`] : [`Chữ ${t.c} ở vị trí ${t.i}`, `Letter ${t.c} at ${t.i}`], t.c === y0 ? [`${t.ad ? `Có ${t.ad} chữ ${x} phía trước.` : `Chưa có chữ ${x} nào phía trước.`} Tổng <b>${t.pr}</b>.${x === y0 ? ` Xét vai trò sau <b>trước</b>, rồi mới đếm nó.` : ""}`, `${t.ad ? `There ${t.ad === 1 ? "is" : "are"} ${t.ad} ${x} before it.` : `No ${x} before it yet.`} Total <b>${t.pr}</b>.${x === y0 ? " Use it as the second letter <b>before</b> counting it." : ""}`] : [`Thêm một chữ ${x}: ${t.cx}.`, `One more ${x}: ${t.cx}.`], { t: S, i: t.i, bf: t.bf, K: [t.pr, t.cx, t.cy], lines: t.c === y0 ? (x === y0 ? [1, 2, 3] : [1, 2]) : [1, 3] })); else push(2, ["Đi một lượt", "One pass"], ["Mỗi chữ một phép cộng.", "One addition per letter."], { t: S, lines: [1, 2, 3] });
    push(2, ["Chữ thêm vào nên ở một đầu", "The extra letter belongs at an end"], [`${x} ở đầu ghép với cả <b>${num(cy)}</b> chữ ${y0}. ${y0} ở cuối ghép với cả <b>${num(cx)}</b> chữ ${x}. Chọn ${num(Math.max(cx, cy))}.`, `${x} in front pairs with all <b>${numE(cy)}</b> ${y0}. ${y0} at the end pairs with all <b>${numE(cx)}</b> ${x}. Take ${numE(Math.max(cx, cy))}.`], { t: nS, nw: fr ? 0 : n, K: [pr, cx, cy], arc: true, lines: [4] });
    end([`Nhiều nhất <b>${num(answer)}</b> cặp.`, `At most <b>${numE(answer)}</b> pair${es(answer)}.`], ["Một lượt: <b>O(n)</b>.", "One pass: <b>O(n)</b>."], ["Đếm cặp trước sau? Cộng <b>số đã gặp</b> ở mỗi phần tử.", "Counting before-after pairs? Add <b>what was seen so far</b>."], { t: nS, nw: fr ? 0 : n, lines: [4] });
    return { answer, steps, x, y0, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { x, y0, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(text too long to draw)"]); else { const L = [...st.t], n = L.length, s = Math.min(38, (W - 14) / 12), X = (i) => W / 2 + (i - (n - 1) / 2) * s, yc = y + 78; L.forEach((c, i) => { const nw = st.nw === i, cur = st.i === i; g.box("c" + i, X(i), yc, s - 5, 36, { t: c, size: 18, bold: true, r: 6, c: nw ? (st.bad ? "red" : "g2") : c === y0 && x !== y0 ? "g1" : c === x ? "g0" : "line", ink: c === x || c === y0 ? undefined : "soft", fill: nw || cur ? "solid" : c === x || c === y0 ? "tint" : "pane", on: nw || cur }); }); (st.bf || []).forEach((j) => g.line("a" + j, X(j), yc - 20, X(st.i), yc - 20, { c: "red", w: 2.2, bend: Math.min(50, 8 + (st.i - j) * 8) })); if (st.nw != null) L.forEach((c, i) => { if (i !== st.nw && c === (st.nw === 0 ? y0 : x)) g.line("n" + i, X(Math.min(i, st.nw)), yc - 20, X(Math.max(i, st.nw)), yc - 20, { c: st.bad ? "red" : "g2", w: 2.2, bend: Math.min(54, 8 + Math.abs(i - st.nw) * 7) }); }); y = yc + 28; if (st.K && !st.done) chips("k", [[`cặp: ${st.K[0]}`, `pairs: ${st.K[0]}`], [`số ${x}: ${st.K[1]}`, `count ${x}: ${st.K[1]}`]].concat([[`số ${y0}${x === y0 ? " (sau)" : ""}: ${st.K[2]}`, `count ${y0}${x === y0 ? " (second)" : ""}: ${st.K[2]}`]]), (_, i) => ["g2!", "g0", x === y0 ? "g0" : "g1"][i], { size: 14, h: 27 }); }
    if (st.done) ans([`${out} cặp`, `${outE} pair${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
