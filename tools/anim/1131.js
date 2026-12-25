const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1131, Maximum of Absolute Value Expression. |x| is the larger of x and −x, so the sum with absolute values is the best over the sign choices. For fixed signs each index gets one number, and we need just the largest minus the smallest. Viewers play, pause, step or scrub, switch language, change speed and try random two short arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, -1, 2, 0], [-4, 6, 0, 1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 4], [-1, 4, 5, 6]] },
    ex1: { name: ["Hai mảng không đổi", "Constant arrays"], input: [[5, 5], [3, 3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(2, 6); return [arr(n, () => r(-9, 9)), arr(n, () => r(-9, 9))];
  },
  code: [
    ["với mỗi cách chọn dấu (p, q) trong 4 cách: ++, +−, −+, −− :", "for each of the 4 sign choices (p, q): ++, +−, −+, −− :"],
    ["    mỗi vị trí i có một số:     f(i) = p × a[i] + q × b[i] + i", "    every position i gets one number:     f(i) = p × a[i] + q × b[i] + i"],
    ["    ứng viên = f lớn nhất − f nhỏ nhất", "    candidate = largest f − smallest f"],
    ["trả về ứng viên lớn nhất", "return the largest candidate"],
  ],

  record([a, b]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = a.length, SG = [[1, 1], [1, -1], [-1, 1], [-1, -1]], v = (x) => String(x).replace("-", "−"), F = SG.map(([p, q]) => a.map((x, i) => p * x + q * b[i] + i)), H = F.map((f) => { let h = 0, l = 0; f.forEach((x, i) => { if (x > f[h]) h = i; if (x < f[l]) l = i; }); return [h, l, f[h] - f[l]]; }), answer = Math.max(...H.map((h) => h[2])), w = H.findIndex((h) => h[2] === answer), [I, J] = H[w], sm = n <= 7 && [...a, ...b].every((x) => Math.abs(x) < 100), e = (i, j) => [Math.abs(a[i] - a[j]), Math.abs(b[i] - b[j]), Math.abs(i - j)], ij = [Math.min(I, J), Math.max(I, J)], q = e(...ij), sn = (z) => (z > 0 ? "+" : "−"), fm = SG.map(([p, t]) => `${p > 0 ? "" : "−"}a ${sn(t)} b + i`);
    push(0, ["Hai vị trí cách nhau xa nhất", "The two positions farthest apart"], ["Khoảng cách của i và j là |a[i] − a[j]| + |b[i] − b[j]| + |i − j|. Tìm giá trị <b>lớn nhất</b>.", "The distance of i and j is |a[i] − a[j]| + |b[i] − b[j]| + |i − j|. Find the <b>largest</b>."], { k: 0 });
    push(0, [`Lớn nhất là ${num(answer)}`, `The largest is ${numE(answer)}`], [`Vị trí ${ij[0]} và ${ij[1]}: ${q.map(num).join(" + ")} = ${num(answer)}.`, `Positions ${ij[0]} and ${ij[1]}: ${q.map(numE).join(" + ")} = ${numE(answer)}.`], { k: 0, ij });
    push(1, ["Thử mọi cặp vị trí?", "Try every pair?"], [`Ở đây ${num((n * (n - 1)) / 2)} cặp. Với 40.000 số là <b>800 triệu</b> cặp. Dấu |…| làm i và j dính vào nhau.`, `${numE((n * (n - 1)) / 2)} pair${es((n * (n - 1)) / 2)} here. With 40,000 numbers it is <b>800 million</b>. The |…| tie i and j together.`], { k: 0 });
    push(2, ["|x| là số lớn hơn trong x và −x", "|x| is the larger of x and −x"], ["Vậy tổng cần tìm là lớn nhất trong các cách <b>chọn dấu</b>. Chọn sai dấu chỉ ra số nhỏ hơn, không bao giờ lố.", "So the sum we want is the largest over all <b>sign choices</b>. Wrong signs only give less, never too much."], { k: 0 });
    push(2, ["Cố định dấu thì tách được i và j", "With fixed signs, i and j come apart"], ["Ví dụ dấu + +: hiệu là <b>f(i) − f(j)</b> với f(i) = a[i] + b[i] + i. Lớn nhất chính là f lớn nhất trừ f nhỏ nhất. Dấu của i cứ lấy +, nên chỉ còn <b>4 cách</b>.", "For signs + +, it is <b>f(i) − f(j)</b> with f(i) = a[i] + b[i] + i. The best is largest f minus smallest f. The sign of i can stay +, so only <b>4 choices</b> remain."], { k: 0, t: 1, lines: [0] });
    SG.forEach((s, z) => { const [h, l, d] = H[z]; push(2, sm ? [`${fm[z]}: ${v(F[z][h])} − ${F[z][l] < 0 ? `(${v(F[z][l])})` : F[z][l]} = ${d}`, `${fm[z]}: ${v(F[z][h])} − ${F[z][l] < 0 ? `(${v(F[z][l])})` : F[z][l]} = ${d}`] : [`${fm[z]}: ${num(d)}`, `${fm[z]}: ${numE(d)}`], [`Lớn nhất ở vị trí ${h}, nhỏ nhất ở vị trí ${l}. Tốt nhất tới giờ: <b>${num(Math.max(...H.slice(0, z + 1).map((x) => x[2])))}</b>.`, `Largest at position ${h}, smallest at ${l}. Best so far: <b>${numE(Math.max(...H.slice(0, z + 1).map((x) => x[2])))}</b>.`], { k: z + 1, t: 1, z, lines: [1, 2] }); });
    end([`Lớn nhất: <b>${num(answer)}</b>.`, `Largest: <b>${numE(answer)}</b>.`], ["Bốn lượt quét: <b>O(n)</b>.", "Four passes: <b>O(n)</b>."], ["Vướng <b>trị tuyệt đối</b>? Thử hết các cách chọn dấu, mỗi cách là một bài lớn nhất trừ nhỏ nhất.", "Stuck on <b>absolute values</b>? Try every sign choice; each becomes largest minus smallest."], { k: 4, t: 1, w: 1, ij, lines: [3] });
    return { answer, steps, a: sm ? a.map(v) : [], b: sm ? b.map(v) : [], F: sm ? F.map((f) => f.map(v)) : [], H, w, fm, n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { a, b, F, H, w, fm, n, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(số quá lớn để vẽ)", "(the numbers are too large to draw)"]); else { const sw = 78, rw = 46, u = Math.min(50, (W - sw - rw - 6) / n), x0 = sw + (W - sw - rw - 6 - n * u) / 2, X = (i) => x0 + (i + 0.5) * u, h = 34, y0 = y + 14; [["i", null, "soft"], ["a", a, "g0"], ["b", b, "g3"]].forEach(([k, L, c], z) => { const cy = y0 + z * h; g.text("l" + k, x0 - 10, cy, k, { size: 14.5, bold: true, c, a: "end" }); for (let i = 0; i < n; i++) { const on = st.ij && st.ij.includes(i); if (L) g.box(k + i, X(i), cy, u - 6, h - 6, { t: L[i], size: 15, bold: !!on, r: 6, c: on ? "g2" : c, fill: "tint", on: !!on }); else g.text("ix" + i, X(i), cy, String(i), { size: 14, bold: !!on, c: on ? "g2" : "soft" }); } }); y = y0 + 3 * h; if (st.t) { const y1 = y + 8; for (let z = 0; z < 4; z++) { const cy = y1 + z * h, sh = z < st.k, cu = st.z === z, wn = st.w && z === w; g.text("f" + z, x0 - 6, cy, fm[z], { size: 13, bold: cu || wn, c: cu || wn ? "ink" : "soft", a: "end" }); for (let i = 0; i < n; i++) { const hi = sh && H[z][0] === i, lo = sh && H[z][1] === i; g.box("c" + z + "_" + i, X(i), cy, u - 6, h - 6, { t: sh ? F[z][i] : "", size: 14.5, bold: hi || lo, r: 6, c: !sh ? "line" : hi ? "g1" : lo ? "g0" : "line", fill: hi || lo ? "tint" : "pane", on: (cu || wn) && (hi || lo), dash: !sh }); } g.box("d" + z, x0 + n * u + 26, cy, 38, h - 6, { t: sh ? String(H[z][2]) : "", size: 14.5, bold: true, r: 8, c: !sh ? "line" : wn ? "g2" : "g4", fill: sh ? (wn ? "solid" : "tint") : "pane", on: cu, dash: !sh }); } y = y1 + 4 * h - 6; note("cp", ["cam: lớn nhất, xanh: nhỏ nhất, cột phải: hiệu", "orange: largest, blue: smallest, right: difference"], { size: 12.5, c: "soft" }); } }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
