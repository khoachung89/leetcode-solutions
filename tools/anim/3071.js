const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3071, Minimum Operations to Write the Letter Y on a Grid. Only three values exist, so there are just six ways to color the Y and its background differently. Count each value inside and outside the Y once, and every way is priced with two subtractions. Viewers play, pause, step or scrub, switch language, change speed and try random small odd grids of 0, 1 and 2.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 0, 2, 0, 1], [0, 1, 0, 2, 0], [2, 0, 1, 0, 0], [0, 1, 1, 0, 2], [0, 0, 0, 0, 1]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 2, 2], [1, 1, 0], [0, 1, 0]]] },
    ex1: { name: ["Mọi ô đều bằng 0", "Every cell is 0"], input: [[[0, 0, 0], [0, 0, 0], [0, 0, 0]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(0, 1) ? 5 : 3; return [arr(n, () => arr(n, () => r(0, 2)))];
  },
  code: [
    ["đếm mỗi giá trị 0, 1, 2 trong chữ Y và ngoài chữ Y", "count the values 0, 1, 2 inside the Y and outside it"],
    ["với mỗi cặp khác nhau   (a cho chữ Y,   b cho nền):", "for each pair of different values   (a for the Y,   b for the rest):"],
    ["    giá = (số ô Y − trong[a]) + (số ô nền − ngoài[b])", "    cost = (Y cells − inside[a]) + (other cells − outside[b])"],
    ["    ít nhất = min(ít nhất,   giá)", "    best = min(best,   cost)"],
    ["trả về ít nhất", "return best"],
  ],

  record([G]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = G.length, m = n >> 1, sm = n <= 5, onY = (i, j) => (i <= m && (j === i || j === n - 1 - i)) || (i >= m && j === m), I = [0, 0, 0], O = [0, 0, 0]; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) (onY(i, j) ? I : O)[G[i][j]]++; const ny = I[0] + I[1] + I[2], no = n * n - ny, T = []; let answer = n * n + 1, B = null; for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) if (a !== b) { const c = ny - I[a] + no - O[b]; if (c < answer) { answer = c; B = [a, b]; } T.push({ a, b, c, best: answer, u: B[0] === a && B[1] === b }); }
    push(0, ["Viết chữ Y trên lưới", "Write the letter Y on the grid"], ["Mọi ô của chữ Y cùng một giá trị, mọi ô còn lại cùng <b>một giá trị khác</b>. Đổi ít ô nhất.", "All cells of the Y share one value, all others share <b>a different value</b>. Change as few cells as possible."], {});
    push(0, [`Đổi ít nhất ${num(answer)} ô`, `Change at least ${numE(answer)} cell${es(answer)}`], [`Chữ Y toàn <b>${B[0]}</b>, nền toàn <b>${B[1]}</b>. Ô đỏ là ô phải đổi.`, `The Y becomes <b>${B[0]}</b>, the rest <b>${B[1]}</b>. Red cells change.`], { P: B });
    push(1, ["Thử mọi cách đổi ô?", "Try every way to change cells?"], [`Có <b>3^(${n * n})</b> lưới khác nhau.`, `There are <b>3^(${n * n})</b> grids.`], {});
    push(2, ["Đếm riêng trong và ngoài chữ Y", "Count inside and outside the Y"], [`Chữ Y có ${ny} ô, nền có ${no} ô. Chỉ có <b>6 cặp giá trị</b> khác nhau để thử.`, `The Y has ${ny} cells, the rest ${no}. Only <b>6 pairs</b> of different values exist.`], { ys: true, ct: true, lines: [0] });
    T.forEach((t) => push(2, [`Y = ${t.a}, nền = ${t.b}: đổi ${num(t.c)} ô`, `Y = ${t.a}, rest = ${t.b}: ${numE(t.c)} change${es(t.c)}`], [`(${ny} − ${I[t.a]}) + (${no} − ${O[t.b]}) = <b>${t.c}</b>.${t.u ? " Tốt nhất tới giờ." : ""}`, `(${ny} − ${I[t.a]}) + (${no} − ${O[t.b]}) = <b>${t.c}</b>.${t.u ? " Best so far." : ""}`], { P: [t.a, t.b], ct: true, best: t.best, u: t.u, lines: [1, 2, 3] }));
    end([`Đổi ít nhất <b>${num(answer)}</b> ô.`, `At least <b>${numE(answer)}</b> change${es(answer)}.`], ["Đếm lưới một lần rồi 6 phép thử: <b>O(n²)</b>.", "Count the grid once, then 6 tries: <b>O(n²)</b>."], ["Chỉ có <b>vài lựa chọn</b>? Cứ thử hết, và đếm trước để mỗi lần thử thật rẻ.", "Only <b>a few choices</b>? Try them all, and count first so each try is cheap."], { P: B, ct: true, best: answer, lines: [4] });
    return { answer, steps, G, n, m, sm, I, O };
  },

  draw(st, g, { G, n, m, sm, I, O, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(lưới quá lớn để vẽ)", "(grid too large to draw)"]); else { const onY = (i, j) => (i <= m && (j === i || j === n - 1 - i)) || (i >= m && j === m), P = st.P; table("t", G, (v, i, j) => { const q = onY(i, j); if (P && v !== (q ? P[0] : P[1])) return "red!"; return q ? "g1" + (P ? "" : "!") : P || st.ys ? "g0" : ""; }, { max: 44, h: 34 }); if (st.ct) { note("cn", ["mỗi giá trị có mấy ô:", "how many cells have each value:"], { size: 13 }); table("c", [I, O], (v, i, j) => (P && j === P[i] ? "g2!" : i ? "g0" : "g1"), { top: ["0", "1", "2"], side: [["chữ Y", "Y"], ["nền", "rest"]], sw: 48, max: 46, h: 28 }); if (st.best != null) chips("z", [[`ít nhất: ${st.best}`, `best: ${st.best}`]], () => (st.u ? "g2!" : "g4")); } }
    if (st.done) ans([`${answer} ô`, `${answer} cell${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
