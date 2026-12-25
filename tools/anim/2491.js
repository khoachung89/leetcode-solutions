const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2491, Divide Players Into Teams of Equal Skill. The weakest player can only go with the strongest, or the strongest would need someone even weaker. Sort, pair from both ends, and check that every pair has the same total. Viewers play, pause, step or scrub, switch language, change speed and try random teams of players.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[7, 2, 5, 4, 8, 3, 6, 1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 2, 5, 1, 3, 4]] },
    ex1: { name: ["Không ghép được", "No way to pair up"], input: [[1, 1, 2, 3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const T = r(5, 12), m = r(1, 4), L = []; for (let i = 0; i < m; i++) { const a = r(1, T - 1); L.push(a, T - a); } if (r(0, 9) < 2) L[0] = r(1, 9); return [L.sort(() => r(0, 1) - 0.5)];
  },
  code: [
    ["sắp xếp kỹ năng tăng dần", "sort skills in ascending order"],
    ["đích = yếu nhất + mạnh nhất,     tổng = 0", "target = weakest + strongest,     sum = 0"],
    ["với i từ 0 tới n / 2 − 1:   a = A[i],     b = A[n − 1 − i]", "for i from 0 to n / 2 − 1:   a = A[i],     b = A[n − 1 − i]"],
    ["    a + b ≠ đích:   trả về −1", "    a + b ≠ target:   return −1"],
    ["    tổng += a × b", "    sum += a × b"],
    ["trả về tổng", "return sum"],
  ],

  record([S]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const A = [...S].sort((a, b) => a - b), n = A.length, T = A[0] + A[n - 1]; let answer = 0; const L = []; for (let i = 0; i < n / 2; i++) { const a = A[i], b = A[n - 1 - i]; if (a + b !== T) { L.push({ i, a, b, bad: true }); answer = -1; break; } answer += a * b; L.push({ i, a, b, s: answer }); } const sm = n <= 12;
    push(0, ["Ghép cặp có tổng kỹ năng bằng nhau", "Pairs with equal total skill"], ["Mọi cặp phải <b>cùng tổng</b>. Khi đó cộng các <b>tích</b> của từng cặp.", "All pairs must have the <b>same total</b>. Then add up the <b>products</b> of the pairs."], { raw: true });
    push(0, answer < 0 ? ["Không ghép được", "It cannot be done"] : [`Kết quả là ${num(answer)}`, `The result is ${numE(answer)}`], answer < 0 ? ["Khi đó trả về <b>−1</b>.", "Then return <b>−1</b>."] : [`Mỗi cặp có tổng <b>${num(T)}</b>.`, `Every pair totals <b>${numE(T)}</b>.`], answer < 0 ? {} : { up: n / 2 - 1, ok: true });
    push(1, ["Thử mọi cách ghép?", "Try every pairing?"], ["Chỉ 20 người đã có hơn <b>650 triệu</b> cách ghép.", "Just 20 players already allow over <b>650 million</b> pairings."], { raw: true });
    push(2, ["Yếu nhất phải đi với mạnh nhất", "The weakest must join the strongest"], ["Nếu không, người mạnh nhất sẽ cần một người <b>còn yếu hơn cả người yếu nhất</b>.", "Otherwise the strongest would need someone <b>weaker than the weakest</b>."], { up: -1, lines: [0] });
    push(2, [`Tổng phải là ${num(T)}`, `The total must be ${numE(T)}`], [`Yếu nhất ${num(A[0])}, mạnh nhất ${num(A[n - 1])}. Bỏ cặp này ra rồi lặp lại y như vậy.`, `Weakest ${numE(A[0])}, strongest ${numE(A[n - 1])}. Remove them and repeat the argument.`], { up: -1, T: true, lines: [1] });
    (L.length > 8 ? [...L.slice(0, 5), L[L.length - 1]] : L).forEach((t) => push(2, t.bad ? [`${num(t.a)} + ${num(t.b)} = ${num(t.a + t.b)}: sai tổng`, `${numE(t.a)} + ${numE(t.b)} = ${numE(t.a + t.b)}: wrong total`] : [`${num(t.a)} + ${num(t.b)} = ${num(T)}: đúng`, `${numE(t.a)} + ${numE(t.b)} = ${numE(T)}: right`], t.bad ? [`Cần ${num(T)}. Cách ghép là bắt buộc nên <b>không còn cách nào khác</b>.`, `It should be ${numE(T)}. The pairing is forced, so <b>nothing else can work</b>.`] : [`Cộng ${num(t.a)} × ${num(t.b)} = ${num(t.a * t.b)}. Tổng: <b>${num(t.s)}</b>.`, `Add ${numE(t.a)} × ${numE(t.b)} = ${numE(t.a * t.b)}. Sum: <b>${numE(t.s)}</b>.`], { up: t.i, cur: true, bad: !!t.bad, s: t.bad ? null : t.s, lines: t.bad ? [2, 3] : [2, 4] }));
    end(answer < 0 ? ["Không ghép được: <b>−1</b>.", "Impossible: <b>−1</b>."] : [`Tổng các tích: <b>${num(answer)}</b>.`, `Sum of products: <b>${numE(answer)}</b>.`], ["Sắp xếp rồi đi từ hai đầu: <b>O(n log n)</b>.", "Sort, then walk from both ends: <b>O(n log n)</b>."], ["Hỏi <b>phần tử cực đoan nhất</b> phải đi với ai, thường lời giải lộ ra ngay.", "Ask whom the <b>most extreme element</b> must join; the solution often appears."], { up: L.length - 1, bad: answer < 0, ok: answer >= 0, lines: [answer < 0 ? 3 : 5] });
    return { answer, steps, S, A, n, T, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { S, A, n, T, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều người để vẽ)", "(too many players to draw)"]); else { const L = st.raw ? S : A, u = st.up == null ? -1 : st.up, kd = ["g0", "g3", "g4", "g2"], pr = (i) => Math.min(i, n - 1 - i), C = bars("v", L, 62, (_, i) => { if (st.raw || u < 0) return st.T && pr(i) === 0 ? "g1!" : "g0"; const p = pr(i); if (p > u) return "-"; if (st.bad && p === u) return "red!"; return kd[p % 4] + (st.cur && p === u ? "!" : ""); }, { max: 38, idx: false }); y += 2; const top = y; for (let i = 0; i <= u; i++) { const j = n - 1 - i, c = st.bad && i === u ? "red" : kd[i % 4]; g.line("a" + i, C.X(j), top, C.X(i), top, { c, w: st.cur && i === u ? 3 : 2, bend: 10 + 9 * (n / 2 - i) }); } if (u >= 0 || st.T) { y = top + 14 + 9 * (n / 2) + 6; chips("z", [[`tổng cần: ${T}`, `target: ${T}`], ...(st.s != null ? [[`tổng tích: ${st.s}`, `sum: ${st.s}`]] : [])], (_, i) => (i ? "g2" : st.bad ? "red" : "g1"), { size: 13 }); } }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
