const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 978, Longest Turbulent Subarray. A zigzag piece ending here only depends on the last step. Opposite direction: one longer. Same direction: start again from the last two. Equal: start from one. Viewers play, pause, step or scrub, switch language, change speed and try random short rows of numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 2, 7, 4, 4, 6, 3, 8, 1, 2, 5]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[9, 4, 2, 10, 7, 8, 8, 1, 9]] },
    ex1: { name: ["Chỉ đi lên", "Only going up"], input: [[4, 8, 12, 16]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 11), () => r(1, 9))];
  },
  code: [
    ["dài = 1,     tốt nhất = 1,     bước trước = không có", "len = 1,     best = 1,     last step = none"],
    ["với mỗi số từ số thứ hai:", "for each number from the second on:"],
    ["    bước = lên,     xuống     hoặc bằng", "    step = up,     down     or equal"],
    ["    bằng:     dài = 1", "    equal:     len = 1"],
    ["    ngược chiều bước trước:     dài += 1", "    opposite to the last step:     len += 1"],
    ["    cùng chiều,     hoặc chưa có bước trước:     dài = 2", "    same direction,     or no last step:     len = 2"],
    ["    tốt nhất = lớn hơn của (tốt nhất, dài)", "    best = max(best, len)"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, S = []; let len = 1, b = 1, be = 0, pr = 0; for (let i = 1; i < n; i++) { const s = Math.sign(A[i] - A[i - 1]), k = !s ? 0 : s === -pr ? 1 : pr ? 2 : 3; len = !s ? 1 : s === -pr ? len + 1 : 2; pr = s; const im = len > b; if (im) { b = len; be = i; } S.push({ i, s, k, len, b, be, im }); } const answer = b, sm = n <= 14, nm = { "-1": ["đi xuống", "goes down"], 0: ["bằng nhau", "equal"], 1: ["đi lên", "goes up"] };
    push(0, ["Đoạn nhấp nhô dài nhất", "The longest zigzag piece"], ["Trong đoạn liền nhau, các bước phải <b>lên, xuống, lên, xuống…</b> đổi chiều liên tục, không có hai số kề nhau bằng nhau.", "Inside one unbroken piece the steps must go <b>up, down, up, down…</b>, changing every time, with no two neighbours equal."], {});
    push(0, [`Dài nhất: ${num(answer)} số`, `The longest: ${numE(answer)} number${es(answer)}`], [n === answer ? "Là cả dãy." : `Từ vị trí ${num(be - b + 1)} tới ${num(be)}.`, n === answer ? "It is the whole row." : `From position ${numE(be - b + 1)} to ${numE(be)}.`], { a: be - b + 1, b: be, ok: 1 });
    push(1, ["Thử mọi đoạn?", "Try every piece?"], [`Dãy ${num(n)} số có ${num(n * (n + 1) / 2)} đoạn. Với 40.000 số là khoảng <b>800 triệu</b> đoạn, lại còn phải kiểm tra từng đoạn.`, `A row of ${numE(n)} has ${numE(n * (n + 1) / 2)} piece${es(n * (n + 1) / 2)}. With 40,000 numbers it is about <b>800 million</b>, each to be checked.`], {});
    push(2, ["Chỉ cần nhớ bước vừa rồi", "Remember only the last step"], ["Đoạn đẹp kết thúc ở đây kéo dài được hay không chỉ tùy <b>bước mới có ngược chiều bước trước</b> không.", "Whether the good piece ending here can grow depends only on <b>whether the new step is opposite to the last one</b>."], { a: 0, b: 0, len: 1, bs: 1, lines: [0] });
    if (sm) S.forEach((t) => push(2, [`${num(A[t.i - 1])} → ${num(A[t.i])}: ${nm[t.s][0]}, dài ${t.len}`, `${numE(A[t.i - 1])} → ${numE(A[t.i])}: ${nm[t.s][1]}, length ${t.len}`], [`${["Hai số bằng nhau: làm lại từ <b>một</b> số.", "Ngược chiều bước trước: <b>dài thêm 1</b>.", "Cùng chiều bước trước: chỉ giữ <b>hai số cuối</b>.", "Bước mở đầu: đoạn có <b>hai</b> số."][t.k]}${t.im ? " Tốt nhất tới giờ." : ""}`, `${["Equal numbers: start again from <b>one</b>.", "Opposite to the last step: <b>one longer</b>.", "Same direction as before: keep only the <b>last two</b>.", "An opening step: a piece of <b>two</b>."][t.k]}${t.im ? " The best so far." : ""}`], { a: t.i - t.len + 1, b: t.i, len: t.len, bs: t.b, lines: [2, [3, 4, 5, 5][t.k], 6] })); if (!sm || !S.length) push(2, S.length ? ["Đi hết dãy", "Walk the whole row"] : ["Chỉ có một số", "Only one number"], [S.length ? `${num(n - 1)} bước.` : "Một số đứng riêng là đoạn dài 1.", S.length ? `${numE(n - 1)} steps.` : "One number alone is a piece of length 1."], { lines: [1, 2, 3, 4, 5, 6] });
    end([`Đoạn nhấp nhô dài nhất có <b>${num(answer)}</b> số.`, `The longest zigzag piece has <b>${numE(answer)}</b> number${es(answer)}.`], ["Đi qua dãy một lần: <b>O(n)</b>, nhớ O(1).", "One walk over the row: <b>O(n)</b>, O(1) memory."], ["Hỏi: để <b>nối thêm một phần tử</b>, cần biết gì về đoạn đang có? Ở đây chỉ là chiều của bước cuối.", "Ask: to <b>add one more item</b>, what must I know of the piece so far? Here just its last direction."], { a: be - b + 1, b: be, ok: 1 });
    return { answer, steps, A: sm ? A : [], n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, n, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(dãy quá dài để vẽ)", "(row too long to draw)"]); else { const u = Math.min(46, (W - 16) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * u, vs = [...new Set(A)].sort((p, q) => p - q), H = 104, y0 = y + 20, Y = (i) => y0 + H - (vs.length < 2 ? 0.5 : vs.indexOf(A[i]) / (vs.length - 1)) * H, inn = (i) => st.a != null && i >= st.a && i <= st.b, c = st.ok ? "g2" : "g1", r = Math.min(15, u / 2 - 1), sz = Math.max(11, Math.min(15, (u / Math.max(...A.map((v) => String(v).length))) * 0.95)); for (let i = 1; i < n; i++) { const on = inn(i) && inn(i - 1); g.line("s" + i, X(i - 1), Y(i - 1), X(i), Y(i), { c: on ? c : "line", w: on ? 3.6 : 2, layer: 0 }); } A.forEach((v, i) => g.box("n" + i, X(i), Y(i), Math.max(2 * r, String(v).length * sz * 0.6 + 6), 2 * r, { t: String(v), size: sz, bold: true, r, c: inn(i) ? c : "soft", fill: inn(i) ? "tint" : "pane", on: inn(i) && i === st.b && !st.ok })); y = y0 + H + r + 6; if (st.len) chips("ch", [g.t(["dài: ", "length: "]) + st.len, g.t(["tốt nhất: ", "best: "]) + st.bs], (v, i) => ["g1", "g2"][i], { size: 14, h: 27 }); }
    if (st.done) ans([`${out} số`, `${outE} number${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
