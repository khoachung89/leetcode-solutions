const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3212, Count Submatrices With Equal Frequency of X and Y. The top left corner is fixed, so a rectangle is just its bottom right corner. Count X as plus one and Y as minus one; a corner works when its running sum is zero and an X was seen. Viewers play, pause, step or scrub, switch language, change speed and try random small grids of X, Y and dots.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[["Y", "X", "Y", "."], ["X", "Y", "X", "."], [".", ".", "X", "Y"]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[["X", "Y", "."], ["Y", ".", "."]]] },
    ex1: { name: ["Tổng 0 nhưng không có X", "Sum 0 but no X"], input: [[[".", "."], [".", "X"]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(2, 3), n = r(2, 4); return [arr(m, () => arr(n, () => "XXYY."[r(0, 4)]))];
  },
  code: [
    ["coi   X = +1,     Y = −1,     . = 0", "treat   X = +1,     Y = −1,     . = 0"],
    ["với mỗi hàng,   đi từ trái sang phải:", "for each row,   go from left to right:"],
    ["    tổng cột[j]   cộng thêm ô này", "    column sum[j]   takes this cell"],
    ["    tổng   +=   tổng cột[j]          (hình chữ nhật từ góc trên trái)", "    sum   +=   column sum[j]          (rectangle from the top left)"],
    ["    tổng = 0   và   đã có X:   đáp án += 1", "    sum = 0   and   an X was seen:   answer += 1"],
    ["trả về đáp án", "return answer"],
  ],

  record([G]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = G.length, n = G[0].length, sm = m <= 5 && n <= 6, one = m * n <= 12, cb = Array(n).fill(0), cx = Array(n).fill(0), B = [], OK = [], T = []; let answer = 0; for (let i = 0; i < m; i++) { let b = 0, x = 0; if (sm) { B.push([]); OK.push([]); } for (let j = 0; j < n; j++) { const c = G[i][j]; cb[j] += c === "X" ? 1 : c === "Y" ? -1 : 0; cx[j] += c === "X" ? 1 : 0; b += cb[j]; x += cx[j]; const ok = b === 0 && x > 0; if (ok) answer++; if (sm) { B[i].push(b); OK[i].push(ok); if (one || j === n - 1) T.push({ i, j, b, x, ok, k: i * n + j, a: answer }); } } }
    push(0, ["Các hình chữ nhật dính góc trên trái", "Rectangles stuck to the top left corner"], ["Số X <b>bằng</b> số Y, và có <b>ít nhất một X</b>. Đếm các hình như vậy.", "As many X <b>as</b> Y, and <b>at least one X</b>. Count such rectangles."], {});
    push(0, [`Có ${num(answer)} hình đạt`, `${numE(answer)} rectangle${es(answer)} fit${answer === 1 ? "s" : ""}`], ["Ô xanh lá là <b>góc dưới phải</b> của một hình đạt.", "Green cells are the <b>bottom right corners</b> that work."], { gd: true });
    push(1, ["Đếm lại từ đầu cho mỗi hình?", "Recount inside every rectangle?"], ["Tốn <b>O((m·n)²)</b>, lưới có tới một triệu ô.", "That is <b>O((m·n)²)</b> on up to a million cells."], {});
    push(2, ["Gộp hai số đếm thành một", "Merge two counts into one"], ["X là <b>+1</b>, Y là <b>−1</b>. Hai số đếm bằng nhau khi tổng là <b>0</b>.", "X is <b>+1</b>, Y is <b>−1</b>. The counts are equal when the sum is <b>0</b>."], { k: -1, a: 0, lines: [0] });
    T.forEach((t) => push(2, one ? [`Góc ở hàng ${t.i + 1}, cột ${t.j + 1}: tổng ${num(t.b)}`, `Corner at row ${t.i + 1}, column ${t.j + 1}: ${numE(t.b)}`] : [`Xong hàng ${t.i + 1}`, `Row ${t.i + 1} is done`], one ? (t.ok ? [`Có ${num(t.x)} X và ${num(t.x)} Y: <b>đạt</b>.`, `${numE(t.x)} X and ${numE(t.x)} Y: <b>it works</b>.`] : t.b === 0 ? ["Tổng 0 nhưng <b>chưa có X nào</b>.", "The sum is 0, but there is <b>no X yet</b>."] : [`${num(t.x)} X và ${num(t.x - t.b)} Y: <b>không bằng nhau</b>.`, `${numE(t.x)} X and ${numE(t.x - t.b)} Y: <b>not equal</b>.`]) : [`Đếm được <b>${num(t.a)}</b> góc đạt.`, `<b>${numE(t.a)}</b> corners work so far.`], { ...t, lines: [2, 3, 4] })); if (!sm) push(2, ["Mỗi ô là một góc dưới phải", "Each cell is one bottom right corner"], ["Tổng của nó tính từ tổng các cột.", "Its sum comes from the column sums."], { lines: [1, 2, 3, 4] });
    end([`Có <b>${num(answer)}</b> hình chữ nhật đạt.`, `<b>${numE(answer)}</b> rectangle${es(answer)} fit${answer === 1 ? "s" : ""}.`], ["Mỗi ô một lần, chỉ nhớ tổng các cột: <b>O(m × n)</b>.", "Each cell once, keeping column sums: <b>O(m × n)</b>."], ["Hai số đếm <b>phải bằng nhau</b>? Gán +1 và −1 rồi tìm tổng 0.", "Two counts <b>must be equal</b>? Use +1 and −1 and look for sum 0."], { k: m * n - 1, gd: true, lines: [5] });
    return { answer, steps, G, m, n, sm, B, OK };
  },

  draw(st, g, { G, m, n, sm, B, OK, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(lưới quá lớn để vẽ)", "(grid too large to draw)"]); else { const cur = st.i != null; table("t", G, (v, i, j) => { if (st.gd && OK[i][j]) return "g2!"; const c = v === "X" ? "g0" : v === "Y" ? "g1" : "", inn = cur && i <= st.i && j <= st.j; return c + (cur ? (i === st.i && j === st.j ? "!" : inn ? "" : "-") : ""); }, { max: 40, h: 34 }); if (st.k != null) { note("n", ["tổng với góc dưới phải ở mỗi ô:", "the sum for each bottom right corner:"], { size: 13 }); const f = (v) => (v > 0 ? `+${v}` : v < 0 ? `−${-v}` : "0"); table("s", B.map((w, i) => w.map((v, j) => (i * n + j <= st.k ? f(v) : ""))), (v, i, j) => (v === "" ? "-" : (OK[i][j] ? "g2" : v === "0" ? "red" : "") + (cur && i === st.i && j === st.j ? "!" : "")), { max: 40, h: 30, size: 15 }); if (st.a != null) chips("a", [[`đã đếm: ${st.a}`, `counted: ${st.a}`]], () => "g4"); } }
    if (st.done) ans([`${answer} hình`, `${answer} rectangle${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
