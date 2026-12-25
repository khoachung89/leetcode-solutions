const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1254, Number of Closed Islands. An island is not closed exactly when one of its cells lies on the border. Sink those first, starting from the border; every island left is closed, so just count. Viewers play, pause, step or scrub, switch language, change speed and try random small maps.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 1, 1, 1, 1, 1, 1], [1, 0, 0, 1, 0, 0, 0], [1, 0, 1, 1, 1, 1, 1], [1, 1, 1, 0, 1, 0, 1], [0, 1, 1, 0, 0, 0, 1], [0, 1, 1, 1, 1, 1, 1]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[0, 0, 1, 0, 0], [0, 1, 0, 1, 0], [0, 1, 1, 1, 0]]] },
    ex1: { name: ["Đảo lồng nhau", "Nested islands"], input: [[[1, 1, 1, 1, 1, 1, 1], [1, 0, 0, 0, 0, 0, 1], [1, 0, 1, 1, 1, 0, 1], [1, 0, 1, 0, 1, 0, 1], [1, 0, 1, 1, 1, 0, 1], [1, 0, 0, 0, 0, 0, 1], [1, 1, 1, 1, 1, 1, 1]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 7); return [arr(r(1, 6), () => arr(n, () => (r(0, 9) < 6 ? 1 : 0)))];
  },
  code: [
    ["với từng ô đất nằm trên mép lưới:", "for each land cell on the border:"],
    ["    loang từ đó,     biến cả đảo thành nước", "    spread from it,     turning the whole island into water"],
    ["với từng ô đất còn lại:", "for each land cell still there:"],
    ["    đếm thêm 1 đảo khép kín", "    count 1 more closed island"],
    ["    loang từ đó,     biến cả đảo thành nước          (khỏi đếm lại)", "    spread from it,     turning the island into water          (so it is not counted again)"],
    ["trả về số đếm", "return the count"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = A.length, n = A[0].length, G = A.map((x) => [...x]), I = [], fl = (i, j) => { const c = [[i, j]]; G[i][j] = 1; for (let h = 0; h < c.length; h++) for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const x = c[h][0] + a, z = c[h][1] + b; if (x >= 0 && x < m && z >= 0 && z < n && !G[x][z]) { G[x][z] = 1; c.push([x, z]); } } return c; }; for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) if ((!i || !j || i === m - 1 || j === n - 1) && !G[i][j]) I.push({ e: 1, c: fl(i, j), at: [i, j] }); for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) if (!G[i][j]) I.push({ e: 0, c: fl(i, j), at: [i, j] }); const answer = I.filter((x) => !x.e).length, eb = I.length - answer, sm = m <= 8 && n <= 9;
    push(0, ["Đảo nào được nước bao quanh hẳn?", "Which islands are fully surrounded?"], ["<b>0 là đất</b>, 1 là nước. Đảo gồm các ô đất nối nhau theo 4 hướng. Đảo <b>khép kín</b> thì không có ô nào nằm trên mép lưới.", "<b>0 is land</b>, 1 is water. An island is land joined in 4 directions. A <b>closed</b> one has no cell on the border."], { k: 0 });
    push(0, [`Có ${num(answer)} đảo khép kín`, `${numE(answer)} closed island${es(answer)}`], [`${num(I.length)} đảo tất cả, ${num(eb)} đảo chạm mép.`, `${numE(I.length)} island${es(I.length)} in all, ${numE(eb)} touching the border.`], { k: 0, all: 1 });
    push(1, ["Loang từng đảo, chạm mép thì dừng?", "Spread, and stop on touching the border?"], ["Dừng sớm thì phần chưa loang của đảo sẽ bị coi là <b>một đảo mới</b> và có khi bị đếm nhầm.", "Stopping early leaves part of the island behind, which later looks like <b>a new island</b> and may be counted."], { k: 0 });
    push(2, ["Loại các đảo chạm mép trước", "Remove the border islands first"], ["Đảo không khép kín thì chắc chắn có <b>ít nhất một ô trên mép</b>. Vậy đi quanh mép, gặp đất thì nhấn chìm cả đảo.", "An island that is not closed has <b>at least one cell on the border</b>. So go round the border and sink every island met."], { k: 0, bd: 1, lines: [0] });
    if (sm) I.slice(0, 12).forEach((x, z) => push(2, x.e ? ["Đảo chạm mép: nhấn chìm", "Touches the border: sink it"] : [`Đảo khép kín thứ ${I.slice(0, z + 1).filter((t) => !t.e).length}`, `Closed island number ${I.slice(0, z + 1).filter((t) => !t.e).length}`], x.e ? [`Loang từ ô (${x.at.join(", ")}), hết ${x.c.length} ô.`, `Spread from (${x.at.join(", ")}): ${x.c.length} cell${es(x.c.length)}.`] : [`Đất còn sót thì chắc chắn không chạm mép. Loang từ (${x.at.join(", ")}), hết ${x.c.length} ô.`, `Land still there cannot touch the border. Spread from (${x.at.join(", ")}): ${x.c.length} cell${es(x.c.length)}.`], { k: z + 1, bd: x.e, cur: z, lines: x.e ? [0, 1] : [2, 3, 4] })); else push(2, ["Nhấn chìm từ mép, rồi đếm phần còn lại", "Sink from the border, count the rest"], ["Mỗi ô bị chìm nhiều nhất một lần.", "Each cell sinks at most once."], { k: 0, lines: [0, 1, 2, 3, 4] });
    if (!answer) push(2, ["Không còn ô đất nào", "No land is left"], ["Vậy không có đảo khép kín.", "So there is no closed island."], { k: I.length, lines: [2, 5] });
    end([`<b>${num(answer)}</b> đảo khép kín.`, `<b>${numE(answer)}</b> closed island${es(answer)}.`], ["Mỗi ô chìm nhiều nhất một lần: <b>O(m · n)</b>.", "Each cell sinks at most once: <b>O(m · n)</b>."], ["Điều kiện nằm ở <b>mép</b>? Loang từ mép để loại trước, phần còn lại sẽ thành bài đếm đảo quen thuộc.", "A condition about the <b>border</b>? Spread from the border first; what remains is plain island counting."], { k: I.length, all: 1, lines: [5] });
    return { answer, steps, A: sm ? A : [[1]], I: sm ? I : [], sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, I, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(lưới quá lớn để vẽ)", "(the grid is too large to draw)"]); else { const m = A.length, n = A[0].length, c = Math.min(42, (W - 24) / n), x0 = W / 2 - (n * c) / 2, y0 = y + 10, id = A.map((x) => x.map(() => -1)), nm = []; let q = 0; I.forEach((t, z) => { nm.push(t.e ? 0 : ++q); t.c.forEach(([i, j]) => { id[i][j] = z; }); }); g.box("fr", W / 2, y0 + (m * c) / 2, n * c + 9, m * c + 9, { t: "", r: 9, c: st.bd ? "red" : "line", fill: "none", on: !!st.bd, layer: 0 }); A.forEach((row, i) => row.forEach((v, j) => { const z = id[i][j], sea = v === 1, dn = z >= 0 && (z < st.k || st.all), e = z >= 0 && I[z].e; g.box("c" + i + "_" + j, x0 + (j + 0.5) * c, y0 + (i + 0.5) * c, c - 3, c - 3, { t: sea ? "" : dn ? (e ? "✗" : String(nm[z])) : "", size: 16, bold: true, r: 6, c: sea ? "g0" : dn ? (e ? "red" : "g2") : "g1", fill: sea ? "pane" : dn ? "tint" : "solid", on: st.cur === z && z >= 0, dash: dn && !!e }); })); y = y0 + m * c + 14; chips("lg", [g.t(["đất", "land"]), g.t(["nước", "water"]), g.t(["chạm mép", "on border"]), g.t(["khép kín", "closed"])], (v, i) => ["g1#", "g0", "red~", "g2"][i], { size: 12.5, h: 25 }); }
    if (st.done) ans([`${out} đảo khép kín`, `${outE} closed`]);
    g.text("floor", 0, y, "");
  },
};
