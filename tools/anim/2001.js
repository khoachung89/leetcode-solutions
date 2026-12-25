const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2001, Number of Pairs of Interchangeable Rectangles. Rectangles with the same ratio lie on the same line through the corner. Divide width and height by their greatest common divisor to get an exact key, and each new rectangle pairs with all earlier ones of that key. Viewers play, pause, step or scrub, switch language, change speed and try random small sets of rectangles.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[4, 8], [6, 4], [3, 6], [5, 5], [9, 6], [2, 4]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[4, 8], [3, 6], [10, 20], [15, 30]]] },
    ex1: { name: ["Không cặp nào", "No pairs"], input: [[[4, 5], [7, 8]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const B = [[1, 2], [2, 1], [1, 1], [2, 3], [3, 1]]; return [arr(r(1, 8), () => { const [a, b] = B[r(0, 4)], k = r(1, 3); return [a * k, b * k]; })];
  },
  code: [
    ["đã gặp = bảng trống,     cặp = 0", "seen = empty table,     pairs = 0"],
    ["với mỗi hình w × h:", "for each rectangle w × h:"],
    ["    g = ước chung lớn nhất của w và h,     khoá = (w / g,   h / g)", "    g = greatest common divisor of w and h,     key = (w / g,   h / g)"],
    ["    cặp += đã gặp[khoá],     đã gặp[khoá] += 1", "    pairs += seen[key],     seen[key] += 1"],
    ["trả về cặp", "return pairs"],
  ],

  record([R]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = R.length, gc = (a, b) => (b ? gc(b, a % b) : a), Sn = new Map(), T = []; let answer = 0; R.forEach(([w, h], i) => { const q = gc(w, h), a = w / q, b = h / q, k = a + ":" + b, c = Sn.get(k) || 0; answer += c; Sn.set(k, c + 1); if (T.length < 12) T.push({ i, w, h, q, a, b, k, c, s: answer }); }); const ks = [...new Set(T.map((t) => t.k))], mw = Math.max(...R.map((x) => x[0])), mh = Math.max(...R.map((x) => x[1])), sm = n <= 8 && ks.length <= 6 && mw <= 60 && mh <= 60;
    push(0, ["Hình cùng tỉ lệ", "Rectangles of the same shape"], ["Hai hình chữ nhật hoán đổi được khi <b>rộng / cao</b> bằng nhau. Có bao nhiêu cặp?", "Two rectangles are interchangeable when <b>width / height</b> agrees. How many pairs are there?"], { k: n });
    push(0, [`Có ${num(answer)} cặp`, `There ${answer === 1 ? "is" : "are"} ${numE(answer)}`], ["Đặt mọi hình chung một góc: cùng tỉ lệ thì <b>góc kia nằm trên cùng một đường thẳng</b>.", "Put them all in one corner: the same ratio puts <b>the opposite corners on one line</b>."], { k: n, col: true });
    push(1, ["Lấy w / h làm khoá?", "Use w / h as the key?"], ["Số thực bị làm tròn: hai tỉ lệ bằng nhau <b>có thể ra khác nhau</b> ở chữ số cuối, và ngược lại. Còn so mọi cặp thì O(n²).", "Decimals get rounded: equal ratios <b>may differ</b> in the last digit, or the other way round. Comparing all pairs is O(n²)."], { k: n });
    push(2, ["Rút gọn phân số", "Reduce the fraction"], ["Chia cả hai cho <b>ước chung lớn nhất</b>. Mỗi tỉ lệ chỉ có đúng một dạng tối giản.", "Divide both by their <b>greatest common divisor</b>. Every ratio has exactly one reduced form."], { k: 0, c: 0, tb: true, lines: [0] });
    if (sm) T.forEach((t) => push(2, [`${t.w} × ${t.h} → ${t.a} : ${t.b}`, `${t.w} × ${t.h} → ${t.a} : ${t.b}`], t.c ? [`Đã gặp ${t.c} hình cùng tỉ lệ: thêm <b>${t.c}</b> cặp.`, `${t.c} earlier one${es(t.c)} with this ratio: <b>${t.c}</b> new pair${es(t.c)}.`] : ["Tỉ lệ này mới gặp lần đầu.", "The first one with this ratio."], { k: t.i + 1, i: t.i, col: true, c: t.s, add: t.c, tb: true, lines: [1, 2, 3] })); else push(2, ["Mỗi hình một lần tra bảng", "One lookup per rectangle"], [`Có ${num(Sn.size)} tỉ lệ khác nhau.`, `There ${Sn.size === 1 ? "is 1 ratio" : `are ${numE(Sn.size)} different ratios`}.`], { k: n, lines: [1, 2, 3] });
    end([`Có <b>${num(answer)}</b> cặp.`, `<b>${numE(answer)}</b> pair${es(answer)}.`], ["Mỗi hình một lần tính ước chung: <b>O(n log M)</b>, M là cạnh lớn nhất.", "One gcd per rectangle: <b>O(n log M)</b>, M the longest side."], ["Đếm cặp giống nhau? Tìm một <b>khoá chính xác</b> cho mỗi nhóm, tránh số thực.", "Counting equal pairs? Find an <b>exact key</b> per group and avoid decimals."], { k: n, col: true, tb: true, lines: [4] });
    return { answer, steps, T: sm ? T : [], ks, mw, mh, n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { T, ks, mw, mh, n, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều hoặc quá lớn để vẽ)", "(too many or too large to draw)"]); else { const cl = ["g0", "g1", "g2", "g3", "g4", "red"], cc = (t) => (st.col ? cl[ks.indexOf(t.k)] : "g0"); const u = Math.min((W - 70) / mw, 190 / mh, 40), x0 = W / 2 - (mw * u) / 2, yb = y + 14 + mh * u; const vis = T.slice(0, st.k); if (st.col) ks.forEach((k, z) => { const L = vis.filter((t) => t.k === k); if (!L.length) return; const m = L.reduce((a, b) => (b.w > a.w ? b : a)); g.line("ry" + z, x0, yb, x0 + m.w * u, yb - m.h * u, { c: cl[z], w: st.i != null && T[st.i].k === k ? 4 : 2.4, layer: 2 }); }); vis.slice().sort((a, b) => b.w * b.h - a.w * a.h).forEach((t) => { const cur = st.i === t.i; g.box("r" + t.i, x0 + (t.w * u) / 2, yb - (t.h * u) / 2, t.w * u, t.h * u, { t: "", r: 0, c: cc(t), fill: cur ? "tint" : "none", on: cur, layer: cur ? 0 : 1 }); g.box("d" + t.i, x0 + t.w * u, yb - t.h * u, 9, 9, { t: "", r: 4.5, c: cc(t), fill: "solid", layer: 2 }); }); g.line("ax", x0 - 6, yb, x0 + mw * u + 10, yb, { c: "soft", w: 2 }); g.line("ay", x0, yb + 6, x0, y + 6, { c: "soft", w: 2 }); y = yb + 14; chips("l", T.map((t) => `${t.w} × ${t.h}`), (_, i) => (i < st.k ? cc(T[i]) + (st.i === i ? "!" : "") : "line"), { size: 13, h: 26 }); if (st.tb && st.k) { const L = ks.map((k) => [k, vis.filter((t) => t.k === k).length]).filter((e) => e[1]); chips("k", L.map(([k, c]) => [`${k.replace(":", " : ")} có ${c}`, `${k.replace(":", " : ")} has ${c}`]), (_, i) => cl[ks.indexOf(L[i][0])] + (st.i != null && T[st.i].k === L[i][0] ? "#" : ""), { size: 13, h: 26 }); } if (st.c != null) chips("c", [[`số cặp: ${st.c}`, `pairs: ${st.c}`]], () => "ink" + (st.add ? "!" : ""), { size: 14, h: 27 }); }
    if (st.done) ans([`${out} cặp`, `${outE} pair${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
