const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1553, Minimum Number of Days to Eat N Oranges. Only the counts reached by halving and by taking a third matter, and they fit in a small grid. Viewers play, pause, step or scrub, switch language, change speed and try random counts. It reads like a memoised recursion visualizer.",
  samples: {
    main: { name: ["56 quả cam", "56 oranges"], input: [56] },
    lc: { name: ["10 quả cam", "10 oranges"], input: [10] },
    hund: { name: ["100 quả cam", "100 oranges"], input: [100] },
  },
  random() { return [14 + Math.floor(Math.random() * 90)]; },
  code: [
    ["def days(x):          # nhớ lại kết quả", "def days(x):          # remember results"],
    "    if x <= 1: return x",
    ["    half  = x % 2 + 1 + days(x // 2)", "    half  = x % 2 + 1 + days(x // 2)"],
    ["    third = x % 3 + 1 + days(x // 3)", "    third = x % 3 + 1 + days(x // 3)"],
    "    return min(half, third)",
    "return days(n)",
  ],

  record([n]) {
    const small = n <= 130, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), memo = new Map([[0, 0], [1, 1]]), go = (x) => { if (memo.has(x)) return memo.get(x); const v = 1 + Math.min((x % 2) + go(Math.floor(x / 2)), (x % 3) + go(Math.floor(x / 3))); memo.set(x, v); return v; }, ans = go(n);
    if (n <= 20000) { const d = [0]; for (let x = 1; x <= n; x++) { let v = d[x - 1]; if (x % 2 === 0) v = Math.min(v, d[x / 2]); if (x % 3 === 0) v = Math.min(v, d[x / 3]); d.push(v + 1); } if (d[n] !== ans) throw new Error(`counting up from 0 gives ${d[n]}, not ${ans}`); }
    let g = n, gd = 0; while (g) { g -= g % 3 === 0 ? (2 * g) / 3 : g % 2 === 0 ? g / 2 : 1; gd++; } const dy = (x) => `${x} ${x === 1 ? "day" : "days"}`, vals = [...memo.keys()].filter((x) => x > 1).sort((a, b) => a - b), better = (x) => (x % 2) + go(Math.floor(x / 2)) <= (x % 3) + go(Math.floor(x / 3));

    const path = []; if (small) { let x = n, a = 0, b = 0; path.push([0, 0]); while (x > 1) { if (better(x)) { x = Math.floor(x / 2); a++; } else { x = Math.floor(x / 3); b++; } path.push([a, b]); } }
    push(0, ["Ăn hết cam sớm nhất", "Finish the oranges soonest"], [`Có ${n} quả. Mỗi ngày: ăn <b>một quả</b>, hoặc ăn <b>một nửa</b> nếu số quả chẵn, hoặc ăn <b>hai phần ba</b> nếu chia hết cho 3. Ít nhất mấy ngày?`, `There ${n === 1 ? "is 1 orange" : `are ${n} oranges`}. Each day eat <b>one</b>, or <b>half</b> if the count is even, or <b>two thirds</b> if it divides by 3. How few days are needed?`], { ask: true });
    push(1, ["Ngày nào cũng ăn nhiều nhất?", "Always eat the most?"], gd > ans ? [`Cứ ăn nhiều nhất có thể thì mất <b>${gd} ngày</b>, trong khi ${ans} là đủ. Có lúc nên <b>ăn một quả</b> để hôm sau được bước lớn.`, `Eating as much as allowed takes <b>${dy(gd)}</b>, though ${ans} would do. Sometimes it pays to <b>eat just one</b> and set up a big step.`] : [`Lần này cứ ăn nhiều nhất cũng đủ ${gd} ngày, nhưng thường thì không. Còn tính cho mọi số tới 2 tỉ thì <b>quá nhiều</b>.`, `Here eating the most also takes ${dy(gd)}, but not always. And filling a table up to 2 billion is <b>far too much</b>.`], { ask: true });
    push(2, ["Ăn lẻ chỉ để được bước lớn", "Single oranges only set up big steps"], ["Bỏ vài quả lẻ rồi <b>chia đôi</b>, hoặc bỏ vài quả lẻ rồi <b>chia ba</b>. Vậy chỉ gặp các số trong lưới này: sang phải là chia 2, xuống dưới là chia 3.", "Eat the few extra ones, then <b>halve</b>, or eat the extras, then <b>keep a third</b>. So only this grid matters: right is divide by 2, down is divide by 3."], small ? { grid: 1, lines: [0, 1] } : { lines: [0, 1] });
    if (small) vals.forEach((x) => { const h = Math.floor(x / 2), t = Math.floor(x / 3), a = x % 2, b = x % 3, H = a + 1 + go(h), T = b + 1 + go(t), hw = H <= T; push(2, [`Còn ${x} quả: ${dy(go(x)).replace(/ days?/, "")} ngày`, `${x} left: ${dy(go(x))}`], [`Chia đôi còn ${h}${a ? ` sau khi ăn ${a} quả lẻ` : ""}. Chia ba còn ${t}${b ? ` sau khi ăn ${b} quả lẻ` : ""}. ${H === T ? "<b>Bằng nhau</b>." : `<b>${hw ? "Chia đôi" : "Chia ba"}</b> nhanh hơn.`}`, `Halving leaves ${h}${a ? ` after ${a} single` : ""}. Keeping a third leaves ${t}${b ? ` after ${b} ${b === 1 ? "single" : "singles"}` : ""}. ${H === T ? "<b>A tie</b>." : `<b>${hw ? "Halving" : "Keeping a third"}</b> is faster.`}`], { grid: x, x, calc: [{ t: [`chia đôi: ${a ? `${a} + ` : ""}1 + ${go(h)} = ${H}`, `half: ${a ? `${a} + ` : ""}1 + ${go(h)} = ${H}`], c: hw ? "g2" : "g0" }, { t: [`chia ba: ${b ? `${b} + ` : ""}1 + ${go(t)} = ${T}`, `third: ${b ? `${b} + ` : ""}1 + ${go(t)} = ${T}`], c: T <= H ? "g2" : "g1" }], lines: [2, 3, 4] }); });
    else push(2, ["Rất ít số cần tính", "Very few counts to solve"], [`Với ${n} quả chỉ gặp <b>${memo.size} số khác nhau</b>.`, `With ${n} oranges only <b>${memo.size} different counts</b> appear.`], { lines: [2, 3, 4] });
    const E = small ? { grid: n, path } : {};
    push(3, [`Kết quả: ${ans} ngày`, `Result: ${dy(ans)}`], [`Ăn hết ${n} quả cần ít nhất <b>${ans} ngày</b>.`, `Finishing ${n} takes at least <b>${dy(ans)}</b>.`], { ...E, lines: [5] });
    push(3, ["Chi phí", "Cost"], ["Lưới có khoảng log₂n cột và log₃n hàng: <b>log² n</b> ô. Với 2 tỉ quả cũng chỉ <b>vài trăm số</b>.", "The grid has about log₂n columns and log₃n rows: <b>log² n</b> cells. Even 2 billion oranges need only <b>a few hundred</b>."], E);
    push(3, ["Điều nên nhớ", "What to remember"], ["Bước nhỏ chỉ đáng khi nó <b>mở ra bước lớn</b>. Gộp chúng lại thì số trạng thái giảm từ hàng tỉ xuống vài trăm.", "Small steps are worth it only when they <b>open a big one</b>. Merge them and billions of states shrink to hundreds."], E);
    return { answer: ans, steps, n, go, small };
  },

  draw(st, g, { n, go, small }) {
    const { W } = g, side = W > 640; if (!small || st.ask) { if (small) { const per = side ? 26 : 13, u = Math.min(26, (W - 6) / per), m = Math.min(n, 130), R = Math.ceil(m / per); for (let i = 0; i < m; i++) g.box("o" + i, W / 2 + ((i % per) - (per - 1) / 2) * u, 20 + Math.floor(i / per) * 25, 19, 19, { c: "g1", fill: "solid", r: 10 }); g.text("floor", 0, Math.max(250, 20 + R * 25), ""); return; } g.text("big", W / 2, 60, [`${n} quả cam`, `${n} oranges`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    if (!st.grid) return; const rows = []; for (let b = 0, x = n; x >= 1; b++, x = Math.floor(x / 3)) { const r = []; for (let y = x; y >= 1; y = Math.floor(y / 2)) r.push(y); rows.push(r); } const C = rows[0].length, ux = Math.min(side ? 100 : 58, (W - 4) / C), uy = 57, X = (a) => W / 2 + (a - (C - 1) / 2) * ux, Y = (b) => 26 + b * uy, x = st.x, h = Math.floor(x / 2), t = Math.floor(x / 3), P = st.path;
    let one = false; rows.forEach((r, b) => r.forEach((v, a) => { const kn = v <= st.grid || v === 1, onp = P?.some((q) => q[0] === a && q[1] === b), me = x === v && !P, isH = !P && a && x !== undefined && r[a - 1] === x, isT = !P && b && x !== undefined && rows[b - 1][a] === x, c = me || onp ? "g2" : isH ? "g0" : isT ? "g1" : "soft"; g.box(`v${b}-${a}`, X(a), Y(b), ux - 14, 44, { c, fill: c === "soft" ? "pane" : "tint", on: me || onp, r: 6, layer: 1 }); g.text(`n${b}-${a}`, X(a), Y(b) - 9, String(v), { size: 16, bold: true, c: "ink", layer: 2 }); if (kn) g.text(`d${b}-${a}`, X(a), Y(b) + 9, [`${go(v)} ngày`, `${go(v)} d`], { size: 13, c: c === "soft" ? "soft" : c, layer: 2 }); const pe = (a1, b1) => P?.some((q, i) => i && P[i - 1][0] === a && P[i - 1][1] === b && q[0] === a1 && q[1] === b1); if (a + 1 < r.length) { const p = pe(a + 1, b), m = me; g.line(`h${b}-${a}`, X(a) + ux / 2 - 7, Y(b), X(a + 1) - ux / 2 + 7, Y(b), { c: p ? "g2" : m ? "g0" : "line", w: p || m ? 3 : 2, layer: 0 }); } if (rows[b + 1] && a < rows[b + 1].length) { const p = pe(a, b + 1), m = me; g.line(`t${b}-${a}`, X(a), Y(b) + 22, X(a), Y(b + 1) - 22, { c: p ? "g2" : m ? "g1" : "line", w: p || m ? 3 : 2, layer: 0 }); } }));
    g.text("k", W / 2, Y(rows.length - 1) + 40, ["sang phải: chia 2, xuống dưới: chia 3", "right: divide by 2, down: divide by 3"], { size: 14 }); g.text("floor", 0, Math.max(250, Y(rows.length - 1) + 54), "");
  },
};
