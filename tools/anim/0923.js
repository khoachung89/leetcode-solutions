const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 923, 3Sum With Multiplicity. Thousands of positions, but only 101 values. Choose the three values first, then count in how many ways positions can supply them. Viewers play, pause, step or scrub, switch language, change speed and try random short rows of small numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 1, 2, 3, 5, 2, 4, 3], 9] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 1, 2, 2, 3, 3, 4, 4, 5, 5], 8] },
    ex1: { name: ["Không có bộ nào", "No triple"], input: [[1, 2, 3], 100] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 11), () => r(0, 6)), r(0, 14)];
  },
  code: [
    ["c[v] = số lần giá trị v xuất hiện", "c[v] = how often value v occurs"],
    ["với mỗi x ≤ y,     z = đích − x − y,     z ≥ y:", "for each x ≤ y,     z = target − x − y,     z ≥ y:"],
    ["    ba giá trị khác nhau:     cộng c[x] · c[y] · c[z]", "    all different:     add c[x] · c[y] · c[z]"],
    ["    x = y hoặc y = z:     cộng (số cặp trong giá trị trùng) · c[giá trị kia]", "    x = y or y = z:     add (pairs of the repeated value) · c[the other]"],
    ["    x = y = z:     cộng số cách chọn 3 trong c[x]", "    x = y = z:     add the ways to choose 3 of c[x]"],
    ["trả về tổng     (lấy dư cho 10⁹ + 7)", "return the total     (mod 10⁹ + 7)"],
  ],

  record([A, t]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, c = Array(301).fill(0); A.forEach((v) => { c[v]++; }); const V = [...new Set(A)].sort((a, b) => a - b), T = []; let tot = 0, ck = 0; for (const x of V) for (const y of V) { if (y < x) continue; const z = t - x - y; if (z < y) break; ck++; if (!c[z]) continue; const k = x === y && y === z ? 3 : x === y ? 1 : y === z ? 2 : 0, w = [c[x] * c[y] * c[z], (c[x] * (c[x] - 1) / 2) * c[z], c[x] * (c[y] * (c[y] - 1) / 2), c[x] * (c[x] - 1) * (c[x] - 2) / 6][k]; tot += w; if (T.length < 40) T.push({ x, y, z, k, w, s: tot }); else T.over = 1; } const answer = tot % 1000000007, md = tot !== answer, G = T.filter((q) => q.w), sm = V.length <= 11 && Math.max(...V.map((v) => c[v])) <= 7 && !T.over, c3 = n * (n - 1) * (n - 2) / 6;
    push(0, [`Đếm bộ ba có tổng ${num(t)}`, `Count triples with sum ${numE(t)}`], ["Chọn ba <b>vị trí</b> khác nhau sao cho ba số cộng lại đúng bằng đích. Hai số bằng nhau ở hai vị trí khác nhau thì tính là khác nhau.", "Choose three different <b>positions</b> whose numbers add up to the target. Equal numbers in different positions count separately."], { a: 1 });
    push(0, [`Có ${num(answer)} bộ`, `There ${answer === 1 ? "is 1 triple" : `are ${numE(answer)} triples`}`], [md ? "Số này đã lấy dư cho 10⁹ + 7." : answer ? "Xem các bước sau." : "Không bộ ba nào có tổng như vậy.", md ? "Taken mod 10⁹ + 7." : answer ? "See the next steps." : "No three numbers have this sum."], { a: 1 });
    push(1, ["Thử mọi bộ ba vị trí?", "Try all triples of positions?"], [`${num(n)} số có ${num(c3)} bộ. Với 3.000 số là khoảng <b>4,5 tỉ</b> bộ.`, `${numE(n)} numbers give ${numE(c3)} triple${es(c3)}. With 3,000 numbers it is about <b>4.5 billion</b>.`], { a: 1 });
    push(2, ["Gom theo giá trị", "Group by value"], [`Giá trị chỉ từ 0 tới 100. Chọn x ≤ y thì <b>z = ${num(t)} − x − y</b> đã cố định. Rồi đếm: mỗi giá trị <b>có mấy bản để lấy</b>?`, `Values run only from 0 to 100. Choose x ≤ y and <b>z = ${numE(t)} − x − y</b> is fixed. Then count: <b>how many copies</b> of each can be taken?`], { s: 0, lines: [0, 1] });
    if (sm && G.length && G.length <= 10) G.forEach((q) => { const [a, b, d] = [c[q.x], c[q.y], c[q.z]], f = [`${a} × ${b} × ${d}`, null, null, null][q.k], pr = (m) => m * (m - 1) / 2; push(2, [`${q.x} + ${q.y} + ${q.z}: thêm ${num(q.w)}`, `${q.x} + ${q.y} + ${q.z}: ${numE(q.w)} more`], [[`Ba giá trị khác nhau: ${f} = <b>${q.w}</b>.`, `Lấy hai số ${q.x} trong ${a}: ${pr(a)} cách, nhân ${d} số ${q.z} = <b>${q.w}</b>.`, `${a} số ${q.x}, nhân số cách lấy hai số ${q.y} trong ${b}: ${pr(b)} = <b>${q.w}</b>.`, `Lấy ba số ${q.x} trong ${a}: <b>${q.w}</b> cách.`][q.k], [`All different: ${f} = <b>${q.w}</b>.`, `Two of the ${a} copies of ${q.x}: ${pr(a)} way${es(pr(a))}, times ${d} of ${q.z} = <b>${q.w}</b>.`, `${a} of ${q.x}, times two of the ${b} copies of ${q.y}: ${pr(b)} way${es(pr(b))} = <b>${q.w}</b>.`, `Three of the ${a} copies of ${q.x}: <b>${q.w}</b> way${es(q.w)}.`][q.k]], { h: [q.x, q.y, q.z], s: q.s, lines: [1, [2, 3, 3, 4][q.k]] }); }); else push(2, G.length ? ["Đi qua mọi cặp x ≤ y", "Go over all x ≤ y"] : ["Không bộ giá trị nào vừa", "No values fit"], [`Đã thử ${num(ck)} cặp giá trị.`, `${numE(ck)} pair${es(ck)} of values tried.`], { s: answer, lines: [1, 2, 3, 4] });
    end([`Có <b>${num(answer)}</b> bộ ba.`, `There ${answer === 1 ? "is" : "are"} <b>${numE(answer)}</b> triple${es(answer)}.`], ["Tối đa khoảng 101 × 101 cặp giá trị: <b>O(n + 101²)</b>.", "At most about 101 × 101 pairs of values: <b>O(n + 101²)</b>."], ["Nhiều phần tử mà ít giá trị? <b>Đếm theo giá trị</b>, rồi nhân số cách chọn.", "Many items but few values? <b>Count by value</b>, then multiply the choices."], { s: answer });
    return { answer, steps, A: sm && n <= 14 ? A : [], V: sm ? V : [], cn: sm ? V.map((v) => c[v]) : [], sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, V, cn, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(dãy quá dài để vẽ)", "(row too long to draw)"]); else { const u = Math.min(46, (W - 12) / V.length), X = (i) => W / 2 + (i - (V.length - 1) / 2) * u, h = 25, m = Math.max(...cn), yb = y + 22 + m * h, bw = Math.min(34, u - 5); if (st.a && A.length) { const a = Math.min(42, (W - 10) / A.length); A.forEach((v, i) => g.box("a" + i, W / 2 + (i - (A.length - 1) / 2) * a, y + 60, a - 5, 34, { t: String(v), size: 16, bold: true, r: 6, c: "g0", fill: "tint" })); y += 92; } else { V.forEach((v, i) => { const q = (st.h || []).filter((x) => x === v).length; for (let j = 0; j < cn[i]; j++) g.box("c" + i + "_" + j, X(i), yb - (j + 0.5) * h, bw, h - 4, { t: String(v), size: 13.5, bold: true, r: 5, c: q ? "g1" : "g0", fill: q ? "tint" : "pane", on: q > 0 }); g.text("n" + i, X(i), yb + 13, "× " + cn[i], { size: 13, bold: true, c: q ? "g1" : "soft" }); if (q) g.text("q" + i, X(i), yb - cn[i] * h - 10, [`lấy ${q}`, `take ${q}`], { size: 12, bold: true, c: "g1" }); }); g.line("bs", X(0) - u / 2, yb + 2, X(V.length - 1) + u / 2, yb + 2, { c: "soft", w: 1.5 }); y = yb + 32; if (st.s != null) note("s", [`tổng số bộ: ${st.s}`, `total so far: ${st.s}`], { size: 14.5, bold: true, c: "g2" }); } }
    if (st.done) ans([`${out} bộ`, `${outE} triple${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
