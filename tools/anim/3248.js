const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3248, Snake in Matrix. Keep the row and the column of the snake apart, move them with each command, and only at the end turn them into the cell number row times n plus column. Viewers play, pause, step or scrub, switch language, change speed and try random walks on boards of 3 to 5 cells a side.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [4, ["RIGHT", "DOWN", "DOWN", "RIGHT", "UP"]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [3, ["DOWN", "RIGHT", "UP"]] },
    ex1: { name: ["Đi rồi quay về", "There and back again"], input: [3, ["RIGHT", "LEFT", "DOWN", "UP"]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(3, 5), D = { UP: [-1, 0], DOWN: [1, 0], LEFT: [0, -1], RIGHT: [0, 1] }, o = []; let a = 0, b = 0; for (let t = r(4, 8); t; t--) { const ok = Object.keys(D).filter((k) => { const x = a + D[k][0], y = b + D[k][1]; return x >= 0 && y >= 0 && x < n && y < n; }), k = ok[r(0, ok.length - 1)]; a += D[k][0]; b += D[k][1]; o.push(k); } return [n, o];
  },
  code: [
    "def finalPositionOfSnake(n, commands):",
    "    row = col = 0",
    "    for c in commands:",
    "        if c == \"UP\": row -= 1",
    "        elif c == \"DOWN\": row += 1",
    "        elif c == \"LEFT\": col -= 1",
    "        else: col += 1",
    "    return row * n + col",
  ],

  record([n, C]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const D = { UP: [-1, 0, "↑", "lên", "up", -n], DOWN: [1, 0, "↓", "xuống", "down", n], LEFT: [0, -1, "←", "sang trái", "left", -1], RIGHT: [0, 1, "→", "sang phải", "right", 1] };
    const plain = C.reduce((s, k) => s + D[k][5], 0), swap = (() => { let a = 0, b = 0; C.forEach((k) => { a += D[k][0]; b += D[k][1]; }); return b * n + a; })(), all = n * n;
    const P = [[0, 0]]; C.forEach((k) => { const [a, b] = P.at(-1); P.push([a + D[k][0], b + D[k][1]]); });
    push(0, ["Con rắn đi theo lệnh", "The snake follows the commands"], [`Bảng ${n} × ${n}, các ô đánh số từ 0 theo từng hàng. Rắn bắt đầu ở <b>ô 0</b> và không bao giờ ra khỏi bảng. Nó dừng ở ô số mấy?`, `The board is ${n} × ${n}, numbered from 0 row by row. The snake starts at <b>cell 0</b> and never leaves the board. Which cell does it stop on?`], { t: 0 });
    push(0, [`Nó dừng ở ô ${plain}`, `It stops on cell ${plain}`], [`Đi hết ${C.length} lệnh thì tới ô <b>${plain}</b>.`, `After all ${C.length} command${es(C.length)} it is on cell <b>${plain}</b>.`], { t: C.length });
    push(1, ["Dò từng ô, hay đổi nhầm hàng với cột", "Searching cells, or mixing up row and column"], [`Dựng cả bảng ${all} ô rồi dò theo thì thừa. Còn viết nhầm cột × ${n} + hàng thì ra ${swap}, ${swap === plain ? "lần này tình cờ đúng" : `<b>sai</b>: phải là ${plain}`}.`, `Building all ${all} cells just to walk on them is wasteful. And writing column × ${n} + row by mistake gives ${swap}, ${swap === plain ? "right only by luck here" : `which is <b>wrong</b>: it should be ${plain}`}.`], { t: C.length, sw: swap });
    push(1, ["Giữ hàng và cột riêng", "Keep row and column apart"], [`Mỗi lệnh chỉ đổi <b>hàng</b> hoặc <b>cột</b> đúng 1. Trước hàng r có r hàng đủ ${n} ô, nên số ô là <b>r × ${n} + c</b>.`, `Each command changes only the <b>row</b> or the <b>column</b>, by 1. Before row r come r full rows of ${n} cells, so the cell number is <b>r × ${n} + c</b>.`], { t: 0, rc: 1 });
    push(2, ["Bắt đầu ở hàng 0, cột 0", "Start at row 0, column 0"], ["Chưa đi bước nào.", "No moves yet."], { t: 0, rc: 1, lines: [1] });
    C.forEach((k, i) => { const d = D[k], [a, b] = P[i + 1], v = d[0] !== 0; push(2, [`${d[2]} ${d[3]}: ${v ? "hàng" : "cột"} thành ${v ? a : b}`, `${d[2]} ${d[4]}: ${v ? "row" : "column"} becomes ${v ? a : b}`], [v ? `Hàng ${d[0] > 0 ? "tăng" : "giảm"} 1, cột vẫn là ${b}.` : `Cột ${d[1] > 0 ? "tăng" : "giảm"} 1, hàng vẫn là ${a}.`, v ? `The row goes ${d[0] > 0 ? "up" : "down"} by 1, the column stays ${b}.` : `The column goes ${d[1] > 0 ? "up" : "down"} by 1, the row stays ${a}.`], { t: i + 1, rc: 1, now: i, lines: [2, { UP: 3, DOWN: 4, LEFT: 5, RIGHT: 6 }[k]] }); });
    const [ra, ca] = P.at(-1), answer = ra * n + ca;
    if (answer !== plain) throw new Error("differs");
    push(2, [`${ra} × ${n} + ${ca} = ${answer}`, `${ra} × ${n} + ${ca} = ${answer}`], ["Đi xong mới đổi hàng và cột ra số ô, một lần duy nhất.", "Only after the walk are row and column turned into a cell number, just once."], { t: C.length, rc: 1, lines: [7] });
    end([`Ô <b>${answer}</b>.`, `Cell <b>${answer}</b>.`], ["Mỗi lệnh một phép cộng: <b>O(số lệnh)</b> thời gian, O(1) bộ nhớ.", "One addition per command: <b>O(number of commands)</b> time, O(1) memory."], ["Đi trên lưới đánh số theo hàng? Giữ <b>(hàng, cột)</b>, cuối cùng mới đổi: hàng × n + cột. Đổi ngược lại: chia n lấy thương và dư.", "Walking on a grid numbered row by row? Keep <b>(row, column)</b> and convert at the end: row × n + column. To go back: the quotient and remainder by n."], { t: C.length, rc: 1, lines: [7] });
    return { answer, steps, n, C, P, ar: C.map((k) => D[k][2]) };
  },

  draw(st, g, { n, C, P, ar, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (ar.length <= 12) chips("c", ar, (v, i) => (i === st.now ? "g1#" : i < st.t ? "g1" : "line"), { size: 17, min: 32 });
    const [a, b] = P[st.t], rows = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => i * n + j));
    y += 6;
    const R = table("g", rows, (v, i, j) => (st.sw === v && v !== a * n + b ? "red" : i === a && j === b ? (st.done || !st.rc && st.t ? "g2#" : "g1#") : P.slice(0, st.t).some(([p, q]) => p === i && q === j) ? "g1" : "line"), { max: 50, h: Math.min(46, (W - 48) / n), top: rows.map((_, i) => i), side: rows.map((_, i) => i), sw: 26 });
    if (st.sw !== undefined) note("n", ["đỏ: ô tính nhầm", "red: the mistaken cell"], { size: 13 });
    if (st.rc) note("r", [`hàng ${a}, cột ${b}`, `row ${a}, column ${b}`], { size: 16, bold: true, c: "g1" });
    if (st.done) ans(`${a} × ${n} + ${b} = ${answer}`);
    g.text("floor", 0, y, "");
  },
};
