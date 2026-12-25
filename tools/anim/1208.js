const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1208, Get Equal Substrings Within Budget. Forget the letters: only the cost at each position matters. Grow a window to the right and, when it goes over budget, let go from the left; neither end ever moves back. Viewers play, pause, step or scrub, switch language, change speed and try random short strings and budgets.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["acbeddf", "cbbhecf", 5] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["abcd", "bcdf", 3] },
    ex1: { name: ["Không có đồng nào", "No budget"], input: ["abcd", "acde", 0] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(1, 10), w = () => Array.from({ length: n }, () => "abcdefg"[r(0, 6)]).join(""); return [w(), w(), r(0, 12)];
  },
  code: [
    ["trái = 0,     chi phí = 0,     kết quả = 0", "left = 0,     cost = 0,     answer = 0"],
    ["với từng phải:     cộng thêm |s[phải] − t[phải]|", "for each right:     add |s[right] − t[right]|"],
    ["    khi chi phí > ngân sách:     trừ phần ở trái,     trái + 1", "    while cost > budget:     subtract the part at left,     left + 1"],
    ["    kết quả = lớn nhất(kết quả, phải − trái + 1)", "    answer = max(answer, right − left + 1)"],
    ["trả về kết quả", "return the answer"],
  ],

  record([s, t, B]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, C = [...s].map((c, i) => Math.abs(c.charCodeAt(0) - t.charCodeAt(i))), T = []; let l = 0, c = 0, answer = 0, bw = [0, -1]; for (let i = 0; i < n; i++) { c += C[i]; const c1 = c, l0 = l; while (c > B) { c -= C[l]; l++; } if (i - l + 1 > answer) { answer = i - l + 1; bw = [l, i]; } if (T.length < 60) { if (c1 > B) T.push({ r: i, l: l0, c: c1, o: 1 }); T.push({ r: i, l, c, o: 0, l0, a: answer }); } } const sm = n <= 11, tot = C.reduce((a, b) => a + b, 0), sh = []; T.forEach((x) => { sh.push(x); });
    push(0, [`Đổi một đoạn của s thành t, tốn không quá ${num(B)}`, `Turn a piece of s into t for at most ${numE(B)}`], ["Đổi chữ này thành chữ kia tốn bằng <b>khoảng cách trong bảng chữ cái</b>. Đoạn liền nhau dài nhất đủ tiền?", "Changing a letter costs its <b>distance in the alphabet</b>. How long a stretch can we afford?"], { r: -1 });
    push(0, [`Dài nhất ${num(answer)}`, `The longest is ${numE(answer)}`], [answer ? `Đổi cả chuỗi tốn ${num(tot)}.` : "Không đủ tiền đổi chữ nào.", answer ? `Changing the whole string costs ${numE(tot)}.` : "Not even one letter is affordable."], { r: bw[1], l: bw[0], k: 1, a: answer });
    push(1, ["Thử mọi điểm đầu và điểm cuối?", "Try every start and end?"], [`Ở đây ${num((n * (n + 1)) / 2)} đoạn, với 100.000 chữ là <b>5 tỉ</b> đoạn.`, `${numE((n * (n + 1)) / 2)} piece${es((n * (n + 1)) / 2)} here, <b>5 billion</b> for 100,000 letters.`], { r: -1 });
    push(2, ["Chỉ cần dãy chi phí", "Only the row of costs matters"], ["Chi phí <b>không âm</b>, nên đoạn đã quá tiền thì kéo dài thêm vẫn quá. Vậy cửa sổ chỉ cần mở phải, thu trái.", "Costs are <b>never negative</b>, so a piece over budget stays over when extended. Grow on the right, shrink on the left."], { r: -1, k: 1, lines: [0] });
    if (sm) sh.forEach((x) => push(2, x.o ? [`Thêm cột ${x.r}: tốn ${x.c}, quá ${B}`, `Add column ${x.r}: cost ${x.c}, over ${B}`] : x.l > x.l0 ? [x.l > x.r ? "Bỏ hết từ bên trái, cửa sổ rỗng" : `Bỏ bớt bên trái: còn ${x.c}`, x.l > x.r ? "Drop all from the left, empty window" : `Drop from the left: now ${x.c}`] : [`Thêm cột ${x.r}: tốn ${x.c}`, `Add column ${x.r}: cost ${x.c}`], x.o ? ["Phải nhả bớt từ bên trái.", "Something must go on the left."] : [`Dài ${x.r - x.l + 1}. Dài nhất: <b>${x.a}</b>.`, `Length ${x.r - x.l + 1}. Longest: <b>${x.a}</b>.`], { r: x.r, l: x.l, c: x.c, o: x.o, k: 1, a: x.o ? undefined : x.a, lines: x.o ? [1] : x.l > x.l0 ? [2, 3] : [1, 3] })); else push(2, ["Mở phải, thu trái", "Grow right, shrink left"], ["Mỗi đầu chỉ đi tới.", "Each end only moves forward."], { r: -1, k: 1, lines: [1, 2, 3] });
    end([`Dài nhất <b>${num(answer)}</b>.`, `The longest has <b>${numE(answer)}</b>.`], ["Mỗi cột vào một lần, ra nhiều nhất một lần: <b>O(n)</b>.", "Each column enters once and leaves at most once: <b>O(n)</b>."], ["\"Đoạn dài nhất có tổng không quá B\" với số <b>không âm</b>: cửa sổ trượt.", "\"Longest stretch with total at most B\" and <b>non-negative</b> numbers: a sliding window."], { r: bw[1], l: bw[0], k: 1, a: answer, lines: [4] });
    return { answer, steps, s: sm ? s : "", t: sm ? t : "", C, B, n, sm, mx: Math.max(B, ...T.map((x) => x.c), 1), out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { s, t, C, B, n, sm, mx, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(the strings are too long to draw)"]); else { const sw = 48, u = Math.min(42, (W - sw - 10) / n), x0 = sw + (W - sw - 10 - n * u) / 2, X = (i) => x0 + (i + 0.5) * u, y0 = y + 20, h = 34, has = st.r >= 0 && st.r >= st.l, inn = (i) => has && i >= st.l && i <= st.r; if (has) g.box("win", (X(st.l) + X(st.r)) / 2, y0 + h, (st.r - st.l + 1) * u + 1, 3 * h + 6, { t: "", r: 9, c: st.o ? "red" : "g2", fill: "tint", on: true, layer: 0 }); [["s", s], ["t", t]].forEach(([q, w], a) => { g.text("l" + q, x0 - 9, y0 + a * h, q, { size: 14, bold: true, c: "soft", a: "end" }); [...w].forEach((c, i) => g.box(q + i, X(i), y0 + a * h, u - 8, h - 7, { t: c, size: 15.5, r: 6, c: "g0", fill: "pane", layer: 2 })); }); g.text("lc", x0 - 9, y0 + 2 * h, ["tốn", "cost"], { size: 13, bold: true, c: "soft", a: "end" }); C.forEach((v, i) => g.box("v" + i, X(i), y0 + 2 * h, u - 8, h - 7, { t: st.k ? String(v) : "", size: 15.5, bold: true, r: 6, c: !st.k ? "line" : v ? "g1" : "g2", fill: st.k && inn(i) ? "tint" : "pane", layer: 2 })); y = y0 + 2 * h + 28; if (st.k) { const cc = has ? C.slice(st.l, st.r + 1).reduce((a, b) => a + b, 0) : 0, bw = Math.min(W - 60, 300), bx = W / 2 - bw / 2, px = bw / mx; g.box("tr", W / 2, y + 8, bw, 16, { t: "", r: 4, c: "line", fill: "pane", layer: 0 }); if (cc) g.box("br", bx + (cc * px) / 2, y + 8, cc * px, 16, { t: "", r: 4, c: cc > B ? "red" : "g2", fill: "solid" }); g.line("bl", bx + B * px, y - 5, bx + B * px, y + 21, { c: "ink", w: 2.4, layer: 2 }); y += 26; const L = [g.t(["tốn ", "cost "]) + cc + " / " + B]; if (st.a != null) L.push(g.t(["dài nhất ", "longest "]) + st.a); chips("cp", L, (v, i) => (i ? "g3" : cc > B ? "red" : "g2"), { size: 13.5, h: 26 }); } }
    if (st.done) ans([`dài ${out}`, `length ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
