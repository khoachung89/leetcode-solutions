const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 400, Nth Digit. Numbers with the same length form blocks of known size, so whole blocks can be skipped at once. Inside the right block one division finds the number and its remainder finds the digit. Viewers play, pause, step or scrub, switch language, change speed and try random positions up to a hundred million, small ones more often.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [300] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [11] },
    ex1: { name: ["Vị trí lớn nhất cho phép", "The largest position allowed"], input: [2147483647] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, 10 ** r(1, 8))];
  },
  code: [
    ["L = 1,     có = 9,     đầu = 1", "L = 1,     count = 9,     first = 1"],
    ["khi n > L × có:          (cả khối này đều đứng trước)", "while n > L × count:          (this whole block comes before)"],
    ["    n −= L × có;     L += 1,     có × 10,     đầu × 10", "    n −= L × count;     L += 1,     count × 10,     first × 10"],
    ["số = đầu + (n − 1) / L", "number = first + (n − 1) / L"],
    ["trả về chữ số thứ (n − 1) mod L của số đó", "return digit (n − 1) mod L of that number"],
  ],

  record([N]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const S = []; let n = N, L = 1, cnt = 9, first = 1; for (;;) { const sz = L * cnt; S.push({ L, first, last: first * 10 - 1, sz, n, skip: n > sz }); if (n <= sz) break; n -= sz; L++; cnt *= 10; first *= 10; } const q = Math.floor((n - 1) / L), m = (n - 1) % L, x = first + q, answer = +String(x)[m];
    push(0, [`Chữ số thứ ${num(N)} là gì?`, `What is digit number ${numE(N)}?`], ["Viết liền mọi số: <b>1234567891011121314…</b> Đếm từ 1, hỏi chữ số đứng ở vị trí đã cho.", "Write all numbers in one line: <b>1234567891011121314…</b> Counting from 1, which digit stands at the given position?"], { k: -1, st0: 1 });
    push(0, [`Đó là chữ số ${answer}`, `It is the digit ${answer}`], [`Nó nằm trong số <b>${num(x)}</b>.`, `It lies inside the number <b>${numE(x)}</b>.`], { k: S.length - 1, f: 1 });
    push(1, ["Viết ra rồi đếm?", "Write it all out and count?"], [`Phải viết tới số ${num(x)}. Vị trí có thể tới <b>2 tỉ</b>, tức là một chuỗi dài hai tỉ chữ.`, `We would have to write up to ${numE(x)}. The position may be <b>2 billion</b>, so the text would be two billion digits long.`], { k: -1, st0: 1 });
    push(2, ["Chia các số thành khối cùng độ dài", "Group the numbers by length"], ["Có 9 số một chữ số, 90 số hai chữ số, 900 số ba chữ số… nên biết ngay <b>mỗi khối dài bao nhiêu</b> và nhảy qua cả khối.", "There are 9 numbers of one digit, 90 of two, 900 of three… so we know <b>how long each block is</b> and can jump over it."], { k: -1, lines: [0] });
    S.forEach((t, k) => push(2, t.skip ? [`Khối ${t.L} chữ số: bỏ qua ${num(t.sz)} vị trí`, `${t.L}-digit block: skip ${numE(t.sz)} positions`] : [`Khối ${t.L} chữ số: đúng khối này`, `${t.L}-digit block: this is the one`], t.skip ? [`${num(t.n)} > ${num(t.sz)}. Còn <b>${num(t.n)} − ${num(t.sz)} = ${num(t.n - t.sz)}</b>.`, `${numE(t.n)} > ${numE(t.sz)}. Left: <b>${numE(t.n)} − ${numE(t.sz)} = ${numE(t.n - t.sz)}</b>.`] : [`${num(t.n)} ≤ ${num(t.sz)}: chữ số thứ <b>${num(t.n)}</b> tính từ số ${num(t.first)}.`, `${numE(t.n)} ≤ ${numE(t.sz)}: digit <b>${numE(t.n)}</b> counted from the number ${numE(t.first)}.`], { k, lines: t.skip ? [1, 2] : [1] }));
    push(2, [`Bỏ qua ${num(q)} số: tới số ${num(x)}`, `Skip ${numE(q)} number${es(q)}: we are at ${numE(x)}`], [`(${num(n)} − 1) : ${L} = ${num(q)}, dư <b>${m}</b>. Trừ 1 vì đang đếm từ 1.`, `(${numE(n)} − 1) ÷ ${L} = ${numE(q)}, remainder <b>${m}</b>. Minus 1 because we count from 1.`], { k: S.length - 1, nb: 1, lines: [3] });
    push(2, [`Dư ${m}: lấy chữ số ${answer}`, `Remainder ${m}: take the digit ${answer}`], [`Đếm từ 0, chữ số thứ ${m} của ${num(x)} là <b>${answer}</b>.`, `Counting from 0, digit ${m} of ${numE(x)} is <b>${answer}</b>.`], { k: S.length - 1, nb: 1, f: 1, lines: [4] });
    end([`Chữ số <b>${answer}</b>.`, `The digit <b>${answer}</b>.`], ["Nhiều nhất khoảng 10 khối: <b>O(log n)</b>.", "At most about 10 blocks: <b>O(log n)</b>."], ["Biết trước kích thước từng nhóm thì <b>nhảy qua cả nhóm</b>, đừng đi từng bước.", "When group sizes are known, <b>jump over whole groups</b> instead of stepping."], { k: S.length - 1, nb: 1, f: 1 });
    return { answer, steps, S, x, m, L, pos: N, answer };
  },

  draw(st, g, { S, x, m, L, pos, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const loc = (v) => { const s = String(v).replace(/\B(?=(\d{3})+(?!\d))/g, "."); return g.t([s, s.replace(/\./g, ",")]); }, c1 = W * 0.09, c2 = W * 0.41, c3 = W * 0.83, y0 = y + 10; g.text("h1", c1, y0, g.t(["chữ số", "digits"]), { size: 12.5, c: "soft" }); g.text("h2", c2, y0, g.t(["các số", "numbers"]), { size: 12.5, c: "soft" }); g.text("h3", c3, y0, g.t(["dài", "length"]), { size: 12.5, c: "soft" }); const rh = S.length > 6 ? 27 : 33, fz = S.length > 6 ? 11.5 : 14; S.forEach((t, i) => { const yy = y0 + 28 + i * rh, vis = i <= st.k, skp = vis && t.skip, cur = i === st.k && !st.nb; const sty = { size: fz, bold: true, r: 6, c: !vis ? "g0" : skp ? "soft" : "g2", fill: !vis ? "tint" : skp ? "none" : "tint", dash: skp, on: cur }; g.box("a" + i, c1, yy, 34, rh - 6, { t: String(t.L), ...sty }); g.box("b" + i, c2, yy, W * 0.49, rh - 6, { t: `${loc(t.first)} … ${loc(t.last)}`, ...sty, size: t.L > 7 ? 11 : fz }); g.box("c" + i, c3, yy, W * 0.29, rh - 6, { t: loc(t.sz), ...sty }); }); y = y0 + 28 + S.length * rh; const t = S[Math.max(0, st.k)]; note("lf", st.k < 0 ? [`cần vị trí ${loc(pos)}`, `position wanted: ${loc(pos)}`] : t.skip ? [`còn lại: ${loc(t.n - t.sz)}`, `left over: ${loc(t.n - t.sz)}`] : [`vị trí trong khối: ${loc(t.n)}`, `position in the block: ${loc(t.n)}`], { size: 14, bold: true, c: "g1" }); const cw = Math.min(30, (W - 20) / L), s = String(x), yy = y + 18; if (st.nb || st.f) { [...s].forEach((d, j) => { const on = st.f && j === m; g.box("d" + j, W / 2 + (j - (L - 1) / 2) * cw, yy, cw - 3, 32, { t: d, size: 18, bold: true, r: 5, c: on ? "g2" : "g0", fill: on ? "solid" : "tint" }); g.text("i" + j, W / 2 + (j - (L - 1) / 2) * cw, yy + 27, String(j), { size: 11.5, c: on ? "g2" : "soft", bold: on }); }); } y = yy + 42;
    if (st.done) ans([String(answer), String(answer)]);
    g.text("floor", 0, y, "");
  },
};
