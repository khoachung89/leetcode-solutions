const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2501, Longest Square Streak in an Array. Once the smallest number is chosen, the whole chain is forced: square, square again. Put all numbers in a set and follow each chain; squares grow so fast that no chain is long. Viewers play, pause, step or scrub, switch language, change speed and try random arrays holding some squares.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[9, 3, 16, 25, 2, 5, 4, 10]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[4, 3, 6, 16, 8, 2]] },
    ex1: { name: ["Không có chuỗi nào", "No chain at all"], input: [[2, 3, 5, 6, 7]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 9), () => [2, 3, 4, 5, 6, 9, 16, 25, 36, 81, 256, 7, 8, 10][r(0, 13)])];
  },
  code: [
    ["tập = mọi giá trị trong mảng", "set = all values in the array"],
    ["với mỗi x trong tập:", "for each x in the set:"],
    ["    dài = 0,     v = x", "    length = 0,     v = x"],
    ["    chừng nào v có trong tập:   dài += 1,     v = v × v", "    while v is in the set:   length += 1,     v = v × v"],
    ["    dài nhất = max(dài nhất,   dài)", "    best = max(best,   length)"],
    ["dài nhất ≥ 2:   trả về nó,     không thì −1", "best ≥ 2:   return it,     otherwise −1"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const S = new Set(A), V = [...S].sort((a, b) => a - b), ch = V.map((x) => { const L = []; let v = x; while (S.has(v)) { L.push(v); v *= v; } return { L, m: v }; }); let best = 0, bi = -1; ch.forEach((c, i) => { if (c.L.length > best) { best = c.L.length; bi = i; } }); const answer = best >= 2 ? best : -1, sm = V.length <= 9 && A.length <= 12;
    push(0, ["Mỗi số là bình phương số trước", "Each number is the square of the previous"], ["Chọn vài số trong mảng, được <b>sắp lại tuỳ ý</b>, để tạo chuỗi như vậy dài ít nhất 2.", "Pick some numbers, <b>reorder them freely</b>, and form such a chain of length 2 or more."], { raw: true });
    push(0, answer < 0 ? ["Không có chuỗi nào", "No chain exists"] : [`Dài nhất: ${num(answer)} số`, `Longest: ${numE(answer)} numbers`], answer < 0 ? ["Không số nào có bình phương trong mảng, nên trả về <b>−1</b>.", "No number has its square in the array, so return <b>−1</b>."] : [`<b>${ch[bi].L.map(num).join(" → ")}</b>.`, `<b>${ch[bi].L.map(numE).join(" → ")}</b>.`], { raw: true, hit: answer < 0 ? [] : ch[bi].L });
    push(1, ["Thử mọi nhóm số?", "Try every group of numbers?"], ["Có <b>2ⁿ</b> nhóm. Nhưng thật ra gần như chẳng có gì phải chọn.", "There are <b>2ⁿ</b> groups. But there is hardly anything to choose."], { raw: true });
    push(2, ["Biết số đầu là biết cả chuỗi", "The first number fixes the chain"], ["Sau x chỉ có thể là x², rồi x⁴… Chỉ cần hỏi <b>\"có trong tập không?\"</b>", "After x comes only x², then x⁴… Just ask <b>\"is it in the set?\"</b>"], { u: -1, lines: [0] });
    if (sm) ch.forEach((c, i) => { const m = ch.slice(0, i + 1).reduce((a, q) => Math.max(a, q.L.length), 0), x = c.L[c.L.length - 1]; push(2, c.L.length > 1 ? [`Từ ${num(V[i])}: chuỗi dài ${c.L.length}`, `From ${numE(V[i])}: length ${c.L.length}`] : [`Từ ${num(V[i])}: đứng một mình`, `From ${numE(V[i])}: on its own`], [`${num(x)}² = ${num(c.m)} không có trong tập. Dài nhất: <b>${m}</b>.`, `${numE(x)}² = ${numE(c.m)} is not in the set. Longest: <b>${m}</b>.`], { u: i, lines: [1, 2, 3, 4] }); }); else push(2, ["Đi theo từng chuỗi", "Follow each chain"], ["Số tối đa 100.000 nên chuỗi dài nhất chỉ có 5 số.", "Values reach 100,000, so no chain exceeds 5 numbers."], { lines: [1, 2, 3, 4] });
    end(answer < 0 ? ["Không có chuỗi: <b>−1</b>.", "No chain: <b>−1</b>."] : [`Dài nhất: <b>${num(answer)}</b>.`, `Longest: <b>${numE(answer)}</b>.`], ["Mỗi chuỗi nhiều nhất 5 số: <b>O(n)</b>.", "Each chain has at most 5 numbers: <b>O(n)</b>."], ["Bình phương tăng <b>rất nhanh</b>, nên cứ đi thử từ từng số.", "Squares grow <b>very fast</b>, so just walk from every number."], { u: V.length - 1, bi, lines: [5] });
    return { answer, steps, A, V, ch: sm ? ch : [], sm, answer };
  },

  draw(st, g, { A, V, ch, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá lớn để vẽ)", "(array too large to draw)"]); else if (st.raw) cells("a", A, (v) => (!st.hit ? "g0" : st.hit.includes(v) ? "g2!" : "-"), { max: 44, idx: false }); else { const h = 27, bw = 48, gp = 22, y0 = y + 15; note("sn", " ", { size: 11 }); y = y0; V.forEach((x, i) => { const cy = y0 + i * h, on = i <= st.u, L = on ? ch[i].L : [x], win = st.done && answer > 0 && i === st.bi, cur = !st.done && i === st.u; let q = 26; L.forEach((v, j) => { g.box(`c${i}_${j}`, q, cy, bw, 23, { t: String(v), size: 13, bold: true, c: win ? "g2" : cur ? "g1" : on && L.length > 1 ? "g0" : "soft", fill: on ? "tint" : "pane", on: win || cur }); if (j) g.line(`a${i}_${j}`, q - bw / 2 - gp + 2, cy, q - bw / 2 - 2, cy, { c: win ? "g2" : cur ? "g1" : "soft", w: 2, arrow: true }); q += bw + gp; }); if (on && !st.done && q + 4 < W - 20) { const big = String(ch[i].m).length > 7; g.line(`x${i}`, q - bw / 2 - gp + 2, cy, q - bw / 2 - 2, cy, { c: "soft", w: 1.4, dash: true, arrow: true }); g.text("m" + i, q + (big ? 14 : 4), cy, `${ch[i].m} ✗`, { size: 12, c: "red" }); } }); y = y0 + V.length * h - 8; }
    if (st.done) ans(answer < 0 ? "−1" : [`dài ${answer}`, `length ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
