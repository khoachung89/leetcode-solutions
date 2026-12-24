const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2167, Minimum Time to Remove All Cars Containing Illegal Goods. The left part is cleared either one by one for 2 each or by taking everything off the end, and the right end is always taken whole. Viewers play, pause, step or scrub, switch language, change speed and try random trains. It reads like a prefix dynamic programming visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["1100101"] },
    lc: { name: ["Một toa ở giữa", "One in the middle"], input: ["0010"] },
    ends: { name: ["Hai đầu", "Both ends"], input: ["1000000001"] },
  },
  random() { const n = 7 + Math.floor(Math.random() * 4); return [Array.from({ length: n }, () => (Math.random() < 0.45 ? "1" : "0")).join("")]; },
  code: [
    ["trái = 0;  tốt nhất = n", "left = 0;  best = n"],
    ["với mỗi toa i:", "for each car i:"],
    ["    là toa cấm: trái = min(trái + 2, i + 1)", "    illegal: left = min(left + 2, i + 1)"],
    ["    tốt nhất = min(tốt nhất,", "    best = min(best,"],
    ["        trái + số toa bên phải i)", "        left + cars to the right of i)"],
    ["return tốt nhất", "return best"],
  ],

  record([s]) {
    const n = s.length, small = n <= 10, log = []; let left = 0, best = n, bi = -1; for (let i = 0; i < n; i++) { const o = left, ob = best, bad = s[i] === "1"; if (bad) left = Math.min(left + 2, i + 1); const t = left + n - 1 - i; if (t < best) { best = t; bi = i; } if (small) log.push({ i, o, left, bad, r: n - 1 - i, t, ob, best }); }
    if (n <= 400) { const p = [0]; for (const c of s) p.push(p.at(-1) + (c === "1")); let z = n; for (let a = 0; a <= n; a++) for (let b = a; b <= n; b++) z = Math.min(z, a + n - b + 2 * (p[b] - p[a])); if (z !== best) throw new Error("trying every pair of ends disagrees"); }
    let a = 0, b = n; { const p = [0]; for (const c of s) p.push(p.at(-1) + (c === "1")); if (small) { let ok = false; for (let x = 0; x <= n && !ok; x++) for (let y = n; y >= x && !ok; y--) if (x + n - y + 2 * (p[y] - p[x]) === best) { a = x; b = y; ok = true; } } }
    const steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), S = small ? { i: null } : {}, f = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, "\u00a0"), e = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, ","), bad = [...s].filter((c) => c === "1").length;
    push(0, ["Tháo hết toa chở hàng cấm", "Remove every car with illegal goods"], ["Toa <b>1</b> chở hàng cấm. Tháo một toa ở <b>đầu trái hoặc đầu phải</b> tốn 1, tháo một toa <b>ở giữa</b> tốn 2. Ít nhất tốn bao nhiêu?", "A <b>1</b> is a car with illegal goods. Removing a car from <b>either end</b> costs 1; removing one <b>from the middle</b> costs 2. What is the least cost?"], S);
    push(1, ["Thử mọi cách chia ba khúc?", "Try every split into three?"], ["Tháo trọn a toa đầu, b toa cuối, còn giữa tháo lẻ. Thử mọi a và b với 200\u00a0000 toa là <b>20 tỉ cặp</b>.", "Take a cars off the front, b off the back, and singles in between. For 200,000 cars that is <b>20 billion pairs</b>."], S);
    push(2, ["Chỉ cần nhớ bên trái", "Remember only the left part"], ["<b>trái</b> là chi phí ít nhất để dọn sạch từ đầu tới toa i. Gặp toa cấm: hoặc tháo lẻ (<b>+2</b>), hoặc tháo trọn từ đầu tới đây (<b>i + 1</b>).", "<b>left</b> is the least cost to clean up everything up to car i. At an illegal car: remove it alone (<b>+2</b>), or take all cars from the front (<b>i + 1</b>)."], { ...S, lines: [0, 1, 2] });
    if (small) log.forEach((l) => push(2, [`Toa ${l.i + 1}`, `Car ${l.i + 1}`], [(l.bad ? (l.i + 1 < l.o + 2 ? `Hàng cấm: tháo trọn ${l.i + 1} toa đầu, chi phí <b>${l.left}</b>.` : `Hàng cấm: tháo lẻ, thêm 2 thành <b>${l.left}</b>.`) : "Toa sạch, <b>không tốn thêm</b>.") + (l.t < l.ob ? " Cộng phần bên phải: <b>tốt hơn trước</b>." : ""), (l.bad ? (l.i + 1 < l.o + 2 ? `Illegal: take off all ${l.i + 1 === 1 ? "of the first car" : `${l.i + 1} front cars`} for <b>${l.left}</b>.` : `Illegal: remove it alone, 2 more makes <b>${l.left}</b>.`) : "A clean car <b>costs nothing</b>.") + (l.t < l.ob ? " Adding the right side: <b>better than before</b>." : "")], { ...l, calc: [...(l.bad ? [{ t: `min(${l.o} + 2, ${l.i + 1}) = ${l.left}`, c: "g1" }] : []), { t: `${l.left} + ${l.r} = ${l.t}`, c: l.t < l.ob ? "g2" : "soft" }], lines: l.bad ? [1, 2, 3, 4] : [1, 3, 4] }));
    else push(2, ["Đi hết đoàn tàu", "Go along the train"], ["Ở mỗi toa, phần bên phải luôn tính là <b>tháo trọn</b>.", "At each car, the right part is always <b>taken off whole</b>."], { lines: [1, 2, 3, 4] });
    const F = small ? { i: null, end: true, a, b, best } : {}, mid = small ? [...s].slice(a, b).filter((c) => c === "1").length : 0, P = small ? [[a, `đầu trái ${a}`, `${a} from the front`], [n - b, `đầu phải ${n - b}`, `${n - b} from the back`], [mid * 2, `ở giữa ${mid} (×2)`, `${mid} from the middle (×2)`]].filter((x) => x[0]) : []; push(3, [`Kết quả: ${f(best)}`, `Result: ${e(best)}`], !bad ? ["Không có toa cấm nào: <b>không phải tháo gì</b>.", "No illegal cars: <b>nothing to remove</b>."] : small ? [`Tháo ${P.map((x) => x[1]).join(", ")}: tổng <b>${best}</b>.`, `Remove ${P.map((x) => x[2]).join(", ")}: <b>${best}</b> in all.`] : [`Dọn sạch <b>${f(bad)} toa</b> cấm.`, `<b>${e(bad)} illegal ${bad === 1 ? "car" : "cars"}</b> gone.`], { ...F, lines: [5] });
    push(3, ["Chi phí", "Cost"], ["<b>Một lượt</b> dọc đoàn tàu, hai biến.", "<b>One pass</b> along the train, two variables."], F);
    push(3, ["Điều nên nhớ", "What to remember"], ["Hai đầu cùng thay đổi thì <b>cố định một đầu</b>, và cho đầu kia được <b>nhớ sẵn đáp án tốt nhất</b>.", "When both ends vary, <b>fix one</b> and let the other <b>carry its best answer</b> along."], F);
    return { answer: best, steps, s, n, small };
  },

  draw(st, g, { s, n, small }) {
    const { W } = g; if (!small) { g.text("big", W / 2, 60, [`đoàn tàu ${n} toa`, `a train of ${n} ${n === 1 ? "car" : "cars"}`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const u = Math.min(66, (W - 8) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * u, y = 40; [...s].forEach((c, i) => { const bad = c === "1", gone = st.end && (i < st.a || i >= st.b || bad), rt = st.i !== null && i > st.i; if (i) g.line("j" + i, X(i - 1) + (u - 12) / 2, y + 8, X(i) - (u - 12) / 2, y + 8, { c: "line", w: 3, layer: 0 }); g.box("c" + i, X(i), y, u - 12, 42, { t: c, size: 19, bold: true, c: bad ? "red" : st.end && !gone ? "g2" : "g0", fill: bad ? "tint" : "pane", on: i === st.i, dash: gone || rt, dim: gone, r: 6 }); });
    if (st.i !== null && !st.end) { const a = X(0) - u / 2 + 5, m = X(st.i) + u / 2 - 3, b = X(n - 1) + u / 2 - 5; g.line("la", a, y + 34, m, y + 34, { c: "g1", w: 4 }); if (st.r) g.line("ra", m + 6, y + 34, b, y + 34, { c: "g3", w: 4 }); } if (st.end) { const seg = (k, a, b, c) => { if (b > a) g.line(k, X(a) - u / 2 + 5, y + 34, X(b - 1) + u / 2 - 5, y + 34, { c, w: 4 }); }; seg("sa", 0, st.a, "g1"); seg("sb", st.b, n, "g3"); }
    const y2 = 124, on = st.i !== null; if (!st.end) { [["l", -108, on ? st.left : "", "g1", ["trái", "left"]], ["r", 0, on ? st.r : "", "g3", ["bên phải", "to the right"]], ["b", 108, on ? st.best : "", "g2", ["tốt nhất", "best"]]].forEach(([k, d, v, c, lb]) => { g.box("v" + k, W / 2 + d, y2, 88, 44, { t: String(v), size: 20, bold: true, c, fill: "tint", r: 8 }); g.text("t" + k, W / 2 + d, y2 + 38, lb, { size: 14, c: "soft" }); }); g.text("p", W / 2 - 54, y2, "+", { size: 18, bold: true }); } else { g.box("vb", W / 2, y2, 88, 44, { t: String(st.best), size: 20, bold: true, c: "g2", fill: "tint", r: 8 }); g.text("tb", W / 2, y2 + 38, ["tổng chi phí", "total cost"], { size: 14, c: "soft" }); }
    g.text("cap", W / 2, y2 + 70, st.end ? ["ô mờ: toa bị tháo", "faded: cars removed"] : ["1: hàng cấm; 0: toa sạch", "1: illegal goods; 0: clean"], { size: 14 }); g.text("floor", 0, y2 + 86, "");
  },
};
