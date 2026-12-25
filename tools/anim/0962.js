const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 962, Maximum Width Ramp. A start with a smaller or equal number before it is never worth using. The remaining starts go down like stairs, and coming from the right each one meets its farthest partner first. Viewers play, pause, step or scrub, switch language, change speed and try random short rows of numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[6, 3, 8, 2, 1, 5, 2]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[6, 0, 8, 2, 1, 5]] },
    ex1: { name: ["Chỉ đi xuống", "Only going down"], input: [[5, 4, 3, 2, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 11), () => r(0, 12))];
  },
  code: [
    ["chồng = các vị trí nhỏ hơn mọi số đứng trước", "stack = positions smaller than everything before them"],
    ["với j từ cuối dãy về đầu:", "for j from the end back to the start:"],
    ["    chừng nào số ở đỉnh chồng ≤ số ở j:", "    while the number at the top ≤ the number at j:"],
    ["        lấy đỉnh i ra,     tốt nhất = lớn hơn của (tốt nhất, j − i)", "        pop i,     best = max(best, j − i)"],
    ["trả về tốt nhất", "return best"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, st0 = []; A.forEach((v, i) => { if (!st0.length || v < A[st0.at(-1)]) st0.push(i); }); const st = [...st0], S = []; let answer = 0, bi = 0, bj = 0; for (let j = n - 1; j >= 0; j--) { const p = []; while (st.length && A[st.at(-1)] <= A[j]) { const i = st.pop(); p.push(i); if (j - i > answer) { answer = j - i; bi = i; bj = j; } } if (n <= 14 && (st.length || p.length)) S.push({ j, p, l: [...st], b: answer }); if (!st.length) break; } const sm = n <= 14, np = n * (n - 1) / 2;
    push(0, ["Con dốc rộng nhất", "The widest ramp"], ["Tìm hai vị trí i &lt; j mà <b>số ở i không lớn hơn số ở j</b>, cách nhau xa nhất. Không có thì trả về 0.", "Find positions i &lt; j where <b>the number at i is not larger than at j</b>, as far apart as possible. If none, return 0."], {});
    push(0, [`Rộng nhất: ${num(answer)}`, `The widest: ${numE(answer)}`], answer ? [`Từ vị trí ${num(bi)} (số ${num(A[bi])}) tới vị trí ${num(bj)} (số ${num(A[bj])}).`, `From position ${numE(bi)} (number ${numE(A[bi])}) to ${numE(bj)} (number ${numE(A[bj])}).`] : ["Dãy giảm liên tục nên không có con dốc nào.", "The row keeps going down, so there is no ramp."], answer ? { r: [[bi, bj]], ok: 1 } : {});
    push(1, ["Thử mọi cặp?", "Try every pair?"], [`${num(n)} số có ${num(np)} cặp. Với 50.000 số là hơn <b>1,2 tỉ</b> cặp.`, `${numE(n)} numbers have ${numE(np)} pair${es(np)}. With 50,000 numbers it is over <b>1.2 billion</b>.`], {});
    push(2, [`Chỉ ${num(st0.length)} chỗ đáng bắt đầu`, st0.length === 1 ? "Only 1 start worth trying" : `Only ${numE(st0.length)} starts worth trying`], ["Nếu phía trước đã có số nhỏ hơn hoặc bằng thì bắt đầu ở đó <b>luôn rộng hơn</b>. Chỉ giữ những số nhỏ hơn mọi số trước nó: chúng giảm dần.", "If a number before is smaller or equal, starting there is <b>always wider</b>. Keep only numbers below everything before them: they go down."], { l: st0, b: 0, lines: [0] });
    if (sm) S.forEach((t) => push(2, t.p.length ? [`j = ${t.j}: ghép được ${t.p.length} chỗ bắt đầu`, `j = ${t.j}: pairs with ${t.p.length} start${es(t.p.length)}`] : [`j = ${t.j}: không ghép được`, `j = ${t.j}: no match`], t.p.length ? [`${t.p.map((i) => `${A[i]} ≤ ${A[t.j]}: rộng ${t.j - i}`).join("; ")}. Đi từ phải sang nên đây là bạn <b>xa nhất</b>${t.p.length > 1 ? " của chúng" : " của nó"}: bỏ khỏi chồng.`, `${t.p.map((i) => `${A[i]} ≤ ${A[t.j]}: width ${t.j - i}`).join("; ")}. Coming from the right, this is the <b>farthest</b> partner: drop ${t.p.length > 1 ? "them" : "it"} from the stack.`] : [`Đỉnh chồng là ${A[t.l.at(-1)]}, lớn hơn ${A[t.j]}. Các số còn lại trong chồng còn lớn hơn nữa.`, `The top is ${A[t.l.at(-1)]}, more than ${A[t.j]}. The rest of the stack is larger still.`], { l: t.l, j: t.j, r: t.p.map((i) => [i, t.j]), b: t.b, lines: t.p.length ? [1, 2, 3] : [1, 2] })); else push(2, ["Đi từ phải sang trái", "Walk from right to left"], [`${num(n)} vị trí.`, `${numE(n)} positions.`], { l: st0, lines: [1, 2, 3] });
    end([`Độ rộng lớn nhất: <b>${num(answer)}</b>.`, `The largest width: <b>${numE(answer)}</b>.`], ["Mỗi vị trí vào và ra chồng nhiều nhất một lần: <b>O(n)</b>.", "Each position enters and leaves the stack at most once: <b>O(n)</b>."], ["Trước khi ghép, <b>loại những ứng viên thua hẳn</b>: phần còn lại tự có thứ tự.", "Before pairing, <b>drop candidates that can never win</b>: what remains is in order by itself."], answer ? { r: [[bi, bj]], ok: 1 } : {});
    return { answer, steps, A: sm ? A : [], n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, n, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(dãy quá dài để vẽ)", "(row too long to draw)"]); else { y += 4; const ls = new Set(st.l || []), pr = new Set((st.r || []).map((q) => q[0])), b = bars("a", A, 96, (v, i) => (st.ok && (pr.has(i) || i === st.r[0][1]) ? "g2!" : pr.has(i) ? "g2!" : i === st.j ? "g1!" : ls.has(i) ? "g0" : st.l ? (st.j != null && i > st.j ? "line" : "soft-") : "soft"), { idx: true, max: 44 }), yy = y + 4; (st.r || []).forEach(([p, q], k) => { const yk = yy + k * 20; g.line("r" + p, b.X(p), yk, b.X(q), yk, { c: "g2", w: 3.4 }); g.box("t" + p, (b.X(p) + b.X(q)) / 2, yk, 24, 17, { t: String(q - p), size: 13, bold: true, r: 5, c: "g2", fill: "solid" }); }); y = yy + (st.r || []).length * 20 + ((st.r || []).length ? 0 : -4); if (st.l) { chips("s", st.l.length ? st.l.map((i) => String(A[i])) : [g.t(["chồng rỗng", "stack is empty"])], () => (st.l.length ? "g0" : ""), { size: 14, h: 26 }); note("b", [`chồng các chỗ bắt đầu, tốt nhất: ${st.b || 0}`, `stack of starts, best: ${st.b || 0}`], { size: 13, c: "soft" }); } }
    if (st.done) ans([`rộng ${out}`, `width ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
