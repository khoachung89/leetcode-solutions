const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2943, Maximize Area of Square Hole in Grid. Height and width are independent. Removing k neighboring bars opens a gap of k + 1, so find the longest run of consecutive bars each way; the square's side is the smaller of the two gaps. Viewers play, pause, step or scrub, switch language, change speed and try random a small grid with some removable bars.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [5, 7, [5, 2, 3], [7, 3, 5, 4]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [2, 1, [2, 3], [2]] },
    ex1: { name: ["Không có hai thanh liền nhau", "No two neighboring bars"], input: [6, 6, [2, 4, 6], [3, 5]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(2, 7), m = r(2, 8), f = (q) => { const S = new Set(); for (let i = r(1, 5); i > 0; i--) S.add(r(2, q + 1)); return [...S]; }; return [n, m, f(n), f(m)];
  },
  code: [
    ["khe(thanh):   xếp tăng dần,     tìm chuỗi số liên tiếp dài nhất, dài L", "gap(bars):   sort them,     find the longest run of consecutive numbers, of length L"],
    ["    trả về L + 1          (gỡ L thanh liền nhau thì gộp L + 1 ô)", "    return L + 1          (removing L neighboring bars merges L + 1 cells)"],
    ["cạnh = min(khe(thanh ngang),   khe(thanh dọc))", "side = min(gap(horizontal bars),   gap(vertical bars))"],
    ["trả về cạnh × cạnh", "return side × side"],
  ],

  record([n, m, H, V]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const f = (L) => { const S = [...L].sort((a, b) => a - b); let b = 1, a = 0, ru = 1; for (let i = 1; i < S.length; i++) { ru = S[i] === S[i - 1] + 1 ? ru + 1 : 1; if (ru > b) { b = ru; a = i - ru + 1; } } return { S, L: b, from: S[a] - 1, a }; }, h = f(H), v = f(V), s = Math.min(h.L, v.L) + 1, answer = s * s, sm = n <= 10 && m <= 11, sq = [h.from, h.from + s, v.from, v.from + s];
    push(0, ["Gỡ thanh để có lỗ vuông lớn nhất", "Remove bars for the largest square hole"], ["Chỉ các thanh <b>nét đứt</b> gỡ được. Diện tích lỗ vuông lớn nhất là bao nhiêu?", "Only the <b>dashed</b> bars can go. What is the area of the largest square hole?"], {});
    push(0, [`Cạnh lớn nhất là ${num(s)}`, `The largest side is ${numE(s)}`], [`Diện tích ${num(s)} × ${num(s)} = <b>${num(answer)}</b>.`, `Area ${numE(s)} × ${numE(s)} = <b>${numE(answer)}</b>.`], { sq });
    push(1, ["Thử mọi nhóm thanh để gỡ?", "Try every group of bars?"], [`Có <b>2 mũ ${H.length + V.length}</b> nhóm.`, `There are <b>2 to the ${H.length + V.length}</b> groups.`], {});
    push(2, ["Chiều cao và chiều rộng độc lập", "Height and width are independent"], ["Thanh ngang quyết định chiều cao, thanh dọc quyết định chiều rộng. Xét <b>từng chiều</b>.", "Horizontal bars set the height, vertical ones the width. Treat <b>each on its own</b>."], { lines: [2] });
    push(2, [`Thanh ngang: khe cao nhất ${num(h.L + 1)}`, `Horizontal: tallest gap ${numE(h.L + 1)}`], [`Chuỗi liên tiếp dài nhất: <b>${h.S.slice(h.a, h.a + Math.min(h.L, 6)).join(", ")}${h.L > 6 ? ", …" : ""}</b>. Gỡ ${num(h.L)} thanh gộp ${num(h.L + 1)} ô.`, `The longest run: <b>${h.S.slice(h.a, h.a + Math.min(h.L, 6)).join(", ")}${h.L > 6 ? ", …" : ""}</b>. Removing ${numE(h.L)} bar${es(h.L)} merges ${numE(h.L + 1)} cells.`], { hg: [h.from, h.from + h.L + 1], lines: [0, 1] });
    push(2, [`Thanh dọc: khe rộng nhất ${num(v.L + 1)}`, `Vertical: widest gap ${numE(v.L + 1)}`], [`Chuỗi liên tiếp dài nhất: <b>${v.S.slice(v.a, v.a + Math.min(v.L, 6)).join(", ")}${v.L > 6 ? ", …" : ""}</b>. Gỡ ${num(v.L)} thanh gộp ${num(v.L + 1)} ô.`, `The longest run: <b>${v.S.slice(v.a, v.a + Math.min(v.L, 6)).join(", ")}${v.L > 6 ? ", …" : ""}</b>. Removing ${numE(v.L)} bar${es(v.L)} merges ${numE(v.L + 1)} cells.`], { hg: [h.from, h.from + h.L + 1], vg: [v.from, v.from + v.L + 1], lines: [0, 1] });
    push(2, [`Hình vuông: lấy số nhỏ hơn, ${num(s)}`, `A square takes the smaller, ${numE(s)}`], [`min(${num(h.L + 1)}, ${num(v.L + 1)}) = <b>${num(s)}</b>.`, `min(${numE(h.L + 1)}, ${numE(v.L + 1)}) = <b>${numE(s)}</b>.`], { sq, lines: [2] });
    end([`Diện tích: <b>${num(answer)}</b>.`, `The area: <b>${numE(answer)}</b>.`], ["Chỉ sắp xếp hai danh sách thanh, n và m <b>không cần dùng</b>.", "Just sort the two lists; n and m are <b>not even needed</b>."], ["Hai chiều không ảnh hưởng nhau thì <b>giải riêng</b> từng chiều.", "When two directions do not interact, <b>solve them apart</b>."], { sq, lines: [3] });
    return { answer, steps, n, m, sm, hs: h.S, vs: v.S, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { n, m, sm, hs, vs, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) { note("b", ["(lưới quá lớn để vẽ)", "(grid too large to draw)"]); } else { const u = Math.min(32, (W - 50) / (m + 1), 220 / (n + 1)), x0 = W / 2 - (m + 1) * u / 2 + 8, y1 = y + 24, X = (q) => x0 + (q - 1) * u, Y = (q) => y1 + (q - 1) * u, Q = st.sq; const inH = (q, G2) => G2 && q > G2[0] && q < G2[1]; if (Q) g.box("sq", (X(Q[2]) + X(Q[3])) / 2, (Y(Q[0]) + Y(Q[1])) / 2, (Q[3] - Q[2]) * u, (Q[1] - Q[0]) * u, { t: `${Q[1] - Q[0]} × ${Q[1] - Q[0]}`, size: 16, bold: true, r: 1, ...look("g2") }); else { if (st.hg) g.box("bh", (X(1) + X(m + 2)) / 2, (Y(st.hg[0]) + Y(st.hg[1])) / 2, (m + 1) * u, (st.hg[1] - st.hg[0]) * u, { t: "", r: 1, ...look("g0") }); if (st.vg) g.box("bv", (X(st.vg[0]) + X(st.vg[1])) / 2, (Y(1) + Y(n + 2)) / 2, (st.vg[1] - st.vg[0]) * u, (n + 1) * u, { t: "", r: 1, ...look("g1") }); } const HG = Q ? [Q[0], Q[1]] : st.hg, VG = Q ? [Q[2], Q[3]] : st.vg; for (let q = 1; q <= n + 2; q++) { const rm = hs.includes(q); if (!inH(q, HG)) g.line("h" + q, X(1), Y(q), X(m + 2), Y(q), { c: rm ? "g0" : "ink", w: rm ? 2 : 2.8, dash: rm, layer: 1 }); g.text("ht" + q, X(1) - 12, Y(q), q, { size: 12, bold: rm, c: rm ? "g0" : "soft" }); } for (let q = 1; q <= m + 2; q++) { const rm = vs.includes(q); if (!inH(q, VG)) g.line("v" + q, X(q), Y(1), X(q), Y(n + 2), { c: rm ? "g1" : "ink", w: rm ? 2 : 2.8, dash: rm, layer: 1 }); g.text("vt" + q, X(q), Y(1) - 13, q, { size: 12, bold: rm, c: rm ? "g1" : "soft" }); } y = Y(n + 2) + 10; } 
    if (st.hg || st.vg) chips("z", [...(st.hg ? [[`khe cao: ${st.hg[1] - st.hg[0]}`, `height: ${st.hg[1] - st.hg[0]}`]] : []), ...(st.vg ? [[`khe rộng: ${st.vg[1] - st.vg[0]}`, `width: ${st.vg[1] - st.vg[0]}`]] : [])], (_, i) => (i ? "g1" : "g0"), { size: 14 });
    if (st.done) ans([`diện tích ${out}`, `area ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
