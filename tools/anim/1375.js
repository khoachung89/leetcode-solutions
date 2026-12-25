const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1375, Number of Times Binary String Is Prefix-Aligned. After i flips there are i different lit bits. They form an unbroken block from the left exactly when the farthest one is at place i, so one running maximum is enough. Viewers play, pause, step or scrub, switch language, change speed and try random small flip orders.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 1, 3, 6, 4, 5, 7]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 2, 4, 1, 5]] },
    ex1: { name: ["Bật từ phải sang", "From right to left"], input: [[4, 3, 2, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 8), p = arr(n, () => 0).map((_, i) => i + 1); for (let i = n - 1; i > 0; i--) { const j = r(Math.max(0, i - 3), i); [p[i], p[j]] = [p[j], p[i]]; } return [p];
  },
  code: [
    ["đếm = 0,     xa nhất = 0", "count = 0,     farthest = 0"],
    ["lần bật thứ i (i = 1, 2, …) ở vị trí p:", "flip number i (i = 1, 2, …) at place p:"],
    ["    xa nhất = max(xa nhất, p)", "    farthest = max(farthest, p)"],
    ["    xa nhất = i:     đếm + 1          (i bit sáng nằm gọn trong 1…i)", "    farthest = i:     count + 1          (i lit bits fill 1…i exactly)"],
    ["trả về đếm", "return count"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, T = []; let m = 0, answer = 0; A.forEach((p, i) => { m = Math.max(m, p); const ok = m === i + 1; if (ok) answer++; T.push({ p, m, ok, c: answer }); }); const sm = n <= 11, gd = T.map((t, i) => (t.ok ? i + 1 : 0)).filter(Boolean);
    push(0, ["Khi nào các bit sáng liền một khối từ đầu?", "When do the lit bits form one block from the left?"], [`Có ${num(n)} bit, ban đầu đều tắt. Mỗi bước bật một bit. Đếm những thời điểm mà các bit sáng <b>liền nhau từ vị trí 1</b>, không có lỗ hổng.`, `There ${n === 1 ? "is 1 bit" : `are ${numE(n)} bits`}, all off. Each step lights one. Count the moments when the lit bits <b>run from place 1 without a gap</b>.`], { k: 0 });
    push(0, [`${num(answer)} lần`, `${numE(answer)} time${es(answer)}`], sm ? [`Sau lần bật thứ ${gd.join(", ")}.`, `After flip ${gd.join(", ")}.`] : ["Lần cuối luôn được tính.", "The last flip always counts."], { k: n, al: 1 });
    push(1, ["Mỗi bước quét lại cả dãy?", "Rescan the bits after each step?"], ["Đúng, nhưng với 50.000 bit thì tới <b>1,25 tỉ lần xem</b>.", "Correct, but with 50,000 bits that is up to <b>1.25 billion looks</b>."], { k: 0 });
    push(2, ["Chỉ cần nhìn bit sáng xa nhất", "Just look at the farthest lit bit"], ["Sau i bước có đúng <b>i bit sáng</b>. Bit xa nhất ở vị trí i thì chúng <b>vừa khít</b> 1…i. Xa hơn i thì chắc chắn có lỗ hổng.", "After i steps there are exactly <b>i lit bits</b>. If the farthest is at place i they <b>just fill</b> 1…i. If it is beyond i, there must be a gap."], { k: 0, lines: [0] });
    if (sm) T.forEach((t, i) => push(2, [`Lần ${i + 1}: xa nhất ${t.m}${t.ok ? ", đếm" : ""}`, `Flip ${i + 1}: farthest ${t.m}${t.ok ? ", count it" : ""}`], t.ok ? [`${i + 1} bit sáng, xa nhất ở ${t.m}: <b>vừa khít</b>.`, `${i + 1} lit bit${es(i + 1)}, farthest at ${t.m}: <b>a perfect fit</b>.`] : [`Chỉ có ${i + 1} bit sáng mà đã tới vị trí ${t.m}: <b>còn lỗ hổng</b>.`, `Only ${i + 1} lit bit${es(i + 1)} but reaching place ${t.m}: <b>there is a gap</b>.`], { k: i + 1, now: t.p, m: t.m, ok: t.ok, c: t.c, lines: t.ok ? [1, 2, 3] : [1, 2] })); else push(2, ["Giữ một số lớn nhất", "Keep one maximum"], ["So nó với số lần đã bật.", "Compare it with the number of flips."], { k: 0, lines: [1, 2, 3] });
    end([`<b>${num(answer)}</b> lần.`, `<b>${numE(answer)}</b> time${es(answer)}.`], ["Một lượt, hai biến: <b>O(n)</b>.", "One pass, two variables: <b>O(n)</b>."], ["Hỏi về cả một tập? Thử tóm nó bằng <b>số lượng và số lớn nhất</b>.", "A question about a whole set? Try to sum it up by its <b>size and maximum</b>."], { k: n, al: 1, lines: [4] });
    return { answer, steps, A: sm ? A : [], OK: sm ? T.map((t) => t.ok) : [], n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, OK, n, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(dãy quá dài để vẽ)", "(row too long to draw)"]); else { const sw = 58, u = Math.min(42, (W - sw - 8) / n), x0 = Math.max(sw, W / 2 - (n * u) / 2 + 22), X = (i) => x0 + (i + 0.5) * u, yf = y + 18, yb = yf + 60; g.text("l0", x0 - 8, yf, ["bật", "flip"], { size: 13.5, c: "soft", a: "end" }); g.text("l1", x0 - 8, yb, ["bit", "bits"], { size: 13.5, c: "soft", a: "end" }); A.forEach((p, i) => { const cur = !st.al && i === st.k - 1, dn = i < st.k; g.box("f" + i, X(i), yf, u - 6, 30, { t: String(p), size: 15.5, bold: true, r: 7, c: cur ? "g1" : dn && OK[i] ? "g2" : dn ? "soft" : "g0", fill: dn || cur ? "tint" : "pane", on: cur }); }); const lit = new Set(A.slice(0, st.k)); for (let i = 0; i < n; i++) { const l = lit.has(i + 1), gap = st.m && !st.ok && !l && i + 1 < st.m; g.text("i" + i, X(i), yb - 25, String(i + 1), { size: 12, c: "soft" }); g.box("b" + i, X(i), yb, u - 4, 34, { t: l ? "1" : "0", size: 16.5, bold: l, r: 6, c: l ? (st.now === i + 1 ? "g1" : st.ok || st.al ? "g2" : "g3") : gap ? "red" : "line", fill: l ? "tint" : "pane", on: st.now === i + 1, dash: gap }); } y = yb + 24; if (st.m) { const e = X(st.m - 1) + u / 2 - 4; g.line("mx", x0 + 4, y + 2, e, y + 2, { c: st.ok ? "g2" : "red", w: 4 }); } y += 12; if (st.m) chips("s", [g.t(["xa nhất ", "farthest "]) + st.m + (st.ok ? " = " : " > ") + st.k, g.t(["đếm: ", "count: "]) + st.c], (v, i) => (i || st.ok ? "g2" : "red"), { size: 14.5, h: 28 }); }
    if (st.done) ans([`${out} lần`, `${outE} time${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
