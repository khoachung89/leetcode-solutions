const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1996, The Number of Weak Characters in the Game. Go through the characters from strong to weak attack. Then only the best defense seen so far matters, and sorting equal attacks by rising defense keeps those from beating each other. Viewers play, pause, step or scrub, switch language, change speed and try random small sets of characters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[2, 6], [7, 3], [7, 5], [4, 7], [5, 2], [3, 4], [8, 1]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 5], [10, 4], [4, 3]]] },
    ex1: { name: ["Cùng tấn công", "The same attack"], input: [[[1, 1], [1, 2], [1, 3]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 9), () => [r(1, 8), r(1, 8)])];
  },
  code: [
    ["sắp theo tấn công giảm dần,     tấn công bằng nhau thì phòng thủ tăng dần", "sort by attack, falling;     equal attacks by defense, rising"],
    ["cao = 0,     yếu = 0", "best = 0,     weak = 0"],
    ["với mỗi nhân vật (tấn công, thủ):", "for each character (attack, defense):"],
    ["    thủ < cao:     yếu += 1", "    defense < best:     weak += 1"],
    ["    không thì:     cao = thủ", "    otherwise:     best = defense"],
    ["trả về yếu", "return weak"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, S = A.slice().sort((a, b) => b[0] - a[0] || a[1] - b[1]); let b = 0, answer = 0; const T = S.map(([x, d], i) => { const w = d < b, b0 = b; if (w) answer++; else b = d; return { i, x, d, w, b0, b, s: answer }; }); let nb = 0, nv = 0; A.slice().sort((p, q) => q[0] - p[0] || q[1] - p[1]).forEach(([, d]) => { if (d < nb) nv++; else nb = d; }); const sm = n <= 10 && Math.max(...A.flat()) <= 16;
    push(0, ["Nhân vật yếu", "Weak characters"], ["Ngang là tấn công, dọc là phòng thủ. Một nhân vật <b>yếu</b> nếu có ai đó <b>hơn hẳn ở cả hai</b> chỉ số. Đếm số nhân vật yếu.", "Attack goes across, defense up. A character is <b>weak</b> if someone is <b>strictly better in both</b>. Count the weak ones."], {});
    push(0, [`Có ${num(answer)} nhân vật yếu`, `There ${answer === 1 ? "is" : "are"} ${numE(answer)}`], ["Ở phía trên bên phải của mỗi điểm đỏ có ít nhất một điểm khác.", "Every red point has another one above it to the right."], { k: n });
    push(1, nv !== answer ? ["Sắp theo tấn công là đủ?", "Is sorting by attack enough?"] : ["So với tất cả người khác?", "Compare with everyone?"], nv !== answer ? [`Nếu cùng tấn công mà xếp thủ cao trước thì đếm ra <b>${num(nv)}</b>: người <b>cùng tấn công</b> bị tính nhầm là hơn hẳn.`, `With equal attacks sorted by falling defense we count <b>${numE(nv)}</b>: someone with <b>the same attack</b> is wrongly taken as better.`] : ["n² phép so sánh, quá nhiều. Mà nếu xét theo thứ tự tấn công thì <b>một chỉ số đã xong</b>.", "That is n² comparisons. But in order of attack, <b>one of the two is settled</b>."], {});
    push(2, ["Quét từ tấn công cao xuống thấp", "Sweep from high attack to low"], ["Ai đã gặp thì tấn công không thua. Chỉ cần nhớ <b>phòng thủ cao nhất</b> đã gặp.", "Everyone met so far has at least this attack. Just remember <b>the best defense</b> seen."], { k: 0, b: 0, c: 0, lines: [0, 1] });
    if (sm) T.forEach((t, i) => { const tie = i && S[i - 1][0] === t.x; push(2, t.w ? [`(${t.x}, ${t.d}): yếu`, `(${t.x}, ${t.d}): weak`] : [`(${t.x}, ${t.d}): không yếu`, `(${t.x}, ${t.d}): not weak`], t.w ? [`Đã gặp phòng thủ ${t.b0} > ${t.d}, và người đó có tấn công cao hơn.`, `A defense of ${t.b0} > ${t.d} was seen, from someone with a higher attack.`] : [tie ? `Cùng tấn công với người trước nhưng thủ không thấp hơn. Cao nhất giờ là ${t.b}.` : `Không ai trước đó thủ cao hơn. Cao nhất giờ là ${t.b}.`, tie ? `Same attack as the one before, but no lower defense. The best is now ${t.b}.` : `Nobody before had a higher defense. The best is now ${t.b}.`], { k: i + 1, i, b: t.w ? t.b0 : t.b, c: t.s, up: t.w, lines: [2, t.w ? 3 : 4] }); }); else push(2, ["Một phép so sánh mỗi người", "One comparison each"], ["Sau khi đã sắp xếp.", "Once they are sorted."], { k: 0, lines: [2, 3, 4] });
    end([`Có <b>${num(answer)}</b> nhân vật yếu.`, `<b>${numE(answer)}</b> weak character${es(answer)}.`], ["Sắp xếp rồi một lượt: <b>O(n log n)</b>.", "Sort, then one pass: <b>O(n log n)</b>."], ["Hơn hẳn ở hai chiều? <b>Sắp một chiều</b>, giữ kỷ lục chiều kia, và để ý khi <b>bằng nhau</b>.", "Better in two dimensions? <b>Sort by one</b>, keep the record of the other, and mind <b>ties</b>."], { k: n, lines: [5] });
    return { answer, steps, S: sm ? S : [], wk: T.map((t) => t.w), n, sm, mx: Math.max(...A.map((a) => a[0])), my: Math.max(...A.map((a) => a[1])), out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { S, wk, n, sm, mx, my, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(số quá lớn để vẽ)", "(numbers too large to draw)"]); else { const u = Math.min((W - 64) / mx, 220 / my, 36), ox = W / 2 - (mx * u) / 2 + 6, X = (v) => ox + (v - 0.5) * u + 6, yb = y + 14 + my * u, Y = (v) => yb - (v - 0.5) * u - 4, stp = Math.ceil(16 / u); for (let v = 1; v <= mx; v += stp) g.text("x" + v, X(v), yb + 14, String(v), { size: 11.5, c: "soft" }); for (let v = 1; v <= my; v += stp) g.text("y" + v, ox - 10, Y(v), String(v), { size: 11.5, c: "soft" }); g.line("ax", ox, yb, ox + mx * u + 12, yb, { c: "soft", w: 2 }); g.line("ay", ox, yb, ox, yb - my * u - 8, { c: "soft", w: 2 }); if (st.i != null) { const x = X(S[st.i][0]); g.line("sw", x, yb, x, yb - my * u - 6, { c: "g3", w: 2.4, dash: true, layer: 0 }); } if (st.b) { g.line("bd", ox, Y(st.b), ox + mx * u + 10, Y(st.b), { c: "g1", w: 2.6, layer: 0 }); } const seen = new Map(); S.forEach(([a, d], i) => { const k = a + "," + d, c = seen.get(k) || 0; seen.set(k, c + 1); const on = i < st.k, cur = st.i === i, D = Math.min(17, u * 0.8); g.box("p" + i, X(a) + c * 6, Y(d) - c * 5, cur ? D + 5 : D, cur ? D + 5 : D, { t: "", r: (cur ? D + 5 : D) / 2, c: on ? (wk[i] ? "red" : "g2") : "g0", fill: on ? "solid" : "pane", on: cur, layer: 2 }); }); y = yb + 28; note("ax2", ["ngang: tấn công, dọc: phòng thủ", "across: attack, up: defense"], { size: 12.5 }); if (st.c != null) chips("c", [[`thủ cao nhất: ${st.b}`, `best defense: ${st.b}`], [`yếu: ${st.c}`, `weak: ${st.c}`]], (v, i) => (i ? "red" + (st.up ? "!" : "") : "g1"), { size: 14, h: 27 }); }
    if (st.done) ans([`${out} nhân vật yếu`, `${outE} weak`]);
    g.text("floor", 0, y, "");
  },
};
