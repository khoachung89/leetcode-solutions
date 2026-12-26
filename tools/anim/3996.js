const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3996, Even Number of Knight Moves. Every knight move changes the colour of the square, and a knight can reach every square of the board. So an even number of moves is possible exactly when both squares have the same colour. Viewers play, pause, step or scrub, switch language, change speed and try random pairs of squares.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[0, 0], [1, 1]] },
    ex1: { name: ["Hai ô khác màu", "Two different colours"], input: [[4, 5], [6, 6]] },
    ex2: { name: ["Đứng yên tại chỗ", "Already there"], input: [[3, 2], [3, 2]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [[r(0, 7), r(0, 7)], [r(0, 7), r(0, 7)]];
  },
  code: [
    "a = start[0] + start[1]",
    "b = target[0] + target[1]",
    "return a % 2 == b % 2",
  ],

  record([A, B]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const id = (p) => p[0] * 8 + p[1], D = Array(64).fill(-1), from = Array(64).fill(-1), mv = [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]], next = (u) => mv.map(([a, b]) => [Math.floor(u / 8) + a, u % 8 + b]).filter((p) => p.every((v) => v >= 0 && v < 8)).map(id);
    D[id(A)] = 0; const Q = [id(A)]; for (const u of Q) for (const v of next(u)) if (D[v] < 0) { D[v] = D[u] + 1; from[v] = u; Q.push(v); }
    const seen = new Set([id(A) * 2]), Z = [[id(A), 0]]; for (const [u, p] of Z) for (const v of next(u)) if (!seen.has(v * 2 + 1 - p)) { seen.add(v * 2 + 1 - p); Z.push([v, 1 - p]); }
    const sa = A[0] + A[1], sb = B[0] + B[1], answer = sa % 2 === sb % 2; if (answer !== seen.has(id(B) * 2)) throw new Error("recorded run differs from the search over square and parity");
    const path = [id(B)]; while (path[0] !== id(A)) path.unshift(from[path[0]]); const m = path.length - 1, at = (u) => `(${Math.floor(u / 8)}, ${u % 8})`, su = (u) => Math.floor(u / 8) + u % 8, ev = (v) => (v % 2 ? ["lẻ", "odd"] : ["chẵn", "even"]);
    push(0, ["Tới đích sau một số chẵn nước đi?", "Reach the target in an even number of moves?"], ["Quân mã đi hình chữ L: một hướng 2 ô, hướng kia 1 ô. Đi <b>bao nhiêu nước cũng được</b>, miễn là chẵn.", "A knight moves in an L: 2 squares one way, 1 the other. It may take <b>as many moves as it likes</b>, as long as the count is even."], { k: 0 });
    push(0, answer ? ["Ví dụ này: được", "This example: yes"] : ["Ví dụ này: không được", "This example: no"], m ? [`Đường ngắn nhất từ ${at(id(A))} tới ${at(id(B))} dài <b>${m}</b> nước. ${answer ? "Đó là số chẵn." : "Mọi đường khác cũng là số lẻ."}`, `The shortest way from ${at(id(A))} to ${at(id(B))} takes <b>${m}</b> move${es(m)}. ${answer ? "That is even." : "Every other way is odd too."}`] : ["Mã đã ở đích: 0 nước, và 0 là số <b>chẵn</b>.", "The knight is already there: 0 moves, and 0 is <b>even</b>."], { k: m, path: 1 });
    push(1, ["Loang tìm từ ô xuất phát?", "Search outward from the start?"], [`Phải nhớ cả ô lẫn chẵn hay lẻ: <b>128</b> trạng thái cho một câu hỏi. Ô ngay sát bên cũng có khi cần tới 4 nước, nên nhìn khoảng cách mà đoán thì dễ sai.`, `It must track each square and odd or even: <b>128</b> states for one question. Even a square right beside can need 4 moves, so guessing from the distance goes wrong.`], { k: 0, dist: 1 });
    push(1, ["Mỗi nước đi đều đổi màu ô", "Every move changes the colour"], ["Hàng và cột đổi 1 và 2, nên <b>hàng + cột</b> đổi một lượng lẻ. Nhìn hình: số nước chẵn nằm hết trên <b>một màu</b>, số lẻ trên màu kia.", "Row and column change by 1 and 2, so <b>row + column</b> changes by an odd amount. Look: the even counts all sit on <b>one colour</b>, the odd ones on the other."], { k: 0, dist: 1, two: 1 });
    push(2, [`Xuất phát: ${A[0]} + ${A[1]} = ${sa}, ${ev(sa)[0]}`, `Start: ${A[0]} + ${A[1]} = ${sa}, ${ev(sa)[1]}`], ["Hàng + cột chẵn hay lẻ chính là <b>màu</b> của ô.", "Whether row + column is even or odd is the <b>colour</b> of the square."], { k: 0, path: 1, lines: [0] });
    for (let i = 1; i <= m; i++) push(2, [`Nước ${i}: tới ${at(path[i])}, tổng ${su(path[i])}`, `Move ${i}: to ${at(path[i])}, sum ${su(path[i])}`], [`Tổng từ ${su(path[i - 1])} thành ${su(path[i])}, đổi sang <b>${ev(su(path[i]))[0]}</b>. Sau ${i} nước, ô ${i % 2 ? "<b>khác</b> màu" : "<b>cùng</b> màu"} với chỗ xuất phát.`, `The sum goes from ${su(path[i - 1])} to ${su(path[i])}, now <b>${ev(su(path[i]))[1]}</b>. After ${i} move${es(i)} the colour is ${i % 2 ? "<b>different</b> from" : "the <b>same</b> as"} the start.`], { k: i, path: 1 });
    push(2, [`Đích: ${B[0]} + ${B[1]} = ${sb}, ${ev(sb)[0]}`, `Target: ${B[0]} + ${B[1]} = ${sb}, ${ev(sb)[1]}`], answer ? ["<b>Cùng màu</b> với xuất phát, nên mọi đường tới đó đều có số nước chẵn. Chỉ cần so hai tổng, không cần tìm đường.", "The <b>same colour</b> as the start, so every way there takes an even number of moves. Comparing two sums is enough; no search needed."] : ["<b>Khác màu</b> với xuất phát, nên mọi đường tới đó đều có số nước lẻ. Chỉ cần so hai tổng, không cần tìm đường.", "A <b>different colour</b> from the start, so every way there takes an odd number of moves. Comparing two sums is enough; no search needed."], { k: m, path: 1, lines: [1, 2] });
    end(answer ? ["Hai ô cùng màu: <b>true</b>.", "The two squares share a colour: <b>true</b>."] : ["Hai ô khác màu: <b>false</b>.", "The two squares differ in colour: <b>false</b>."], ["Hai phép cộng và một phép so: <b>O(1)</b>.", "Two additions and one comparison: <b>O(1)</b>."], ["Hỏi chẵn hay lẻ thì tìm thứ <b>luôn đổi qua lại</b> sau mỗi bước. Ở đây là màu ô, và trên bàn 8 × 8 mã tới được mọi ô.", "When asked about odd or even, look for something that <b>flips at every step</b>. Here it is the colour, and on an 8 × 8 board a knight reaches every square."], { k: m, path: 1, lines: [2] });
    return { answer, steps, A, B, D, path, m };
  },

  draw(st, g, { A, B, D, path, m, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const ia = A[0] * 8 + A[1], ib = B[0] * 8 + B[1], ax = [0, 1, 2, 3, 4, 5, 6, 7], c0 = (W - 42) / 8, sq = Math.min(38, c0);
    y += 6;
    const val = (u) => { const i = path.indexOf(u); return st.dist ? String(D[u]) : st.path && i >= 0 && i <= st.k ? String(i) : ""; };
    const T = table("b", ax.map((i) => ax.map((j) => val(i * 8 + j))), (v, i, j) => { const u = i * 8 + j, dark = (i + j) % 2, on = st.path && path.indexOf(u) >= 0 && path.indexOf(u) <= st.k; if (st.two) return D[u] % 2 ? "g3" : "g2"; if (st.dist) return u === ia ? "g0#" : u === ib ? "g1#" : "line"; if (u === ia) return "g0#"; if (u === ib) return "g1#"; return on ? (dark ? "g3#" : "g2#") : dark ? "g3" : "g2"; }, { top: ax, side: ax, max: sq, h: sq, sw: 24 });
    if (st.path) for (let i = 1; i <= st.k; i++) { const p = path[i - 1], q = path[i], x1 = T.X(p % 8), y1 = T.Y(Math.floor(p / 8)), x2 = T.X(q % 8), y2 = T.Y(Math.floor(q / 8)), d = Math.hypot(x2 - x1, y2 - y1), e = 13; g.line("m" + i, x1 + (x2 - x1) / d * e, y1 + (y2 - y1) / d * e, x2 - (x2 - x1) / d * e, y2 - (y2 - y1) / d * e, { c: "ink", w: 2.6, arrow: true, layer: 2 }); }
    y += 2;
    chips("lg", st.two ? [["số nước chẵn", "even count"], ["số nước lẻ", "odd count"]] : ia === ib ? [["xuất phát, cũng là đích", "start and target"]] : [["xuất phát", "start"], ["đích", "target"]], (v, i) => (st.two ? ["g2", "g3"] : ["g0#", "g1#"])[i], { h: 24, size: 13.5 });
    note("cap", st.dist ? ["số trong ô: số nước ít nhất để tới", "numbers: fewest moves to get there"] : st.path ? ["số trong ô: nước đi thứ mấy", "numbers: which move this is"] : ["hai màu nền: hàng + cột chẵn, hàng + cột lẻ", "two colours: row + column even or odd"], { size: 13.5 });
    if (st.done) ans(answer ? "true" : "false");
    g.text("floor", 0, y, "");
  },
};
