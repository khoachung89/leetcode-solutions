const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2975, Maximum Square Area by Removing Fences From a Field. Any two horizontal lines can become the top and bottom, whatever stands between is removed. So every difference between two lines is a possible height, likewise for widths. The best square side is the largest number in both sets. Viewers play, pause, step or scrub, switch language, change speed and try random a small field with a few inner fences.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [7, 9, [3, 4], [2, 6]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [4, 3, [2, 3], [2]] },
    ex1: { name: ["Không có ô vuông nào", "No square is possible"], input: [6, 7, [2], [4]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const m = r(4, 10), n = r(4, 11), f = (q) => { const S = new Set(); for (let i = r(1, 3); i > 0; i--) S.add(r(2, q - 1)); return [...S]; }; return [m, n, f(m), f(n)];
  },
  code: [
    ["ngang = {1, m} và các rào ngang,     dọc = {1, n} và các rào dọc", "rows = {1, m} and the horizontal fences,     cols = {1, n} and the vertical ones"],
    ["cao = tập mọi hiệu của hai số trong ngang", "heights = set of all differences of two in rows"],
    ["với mỗi hiệu w của hai số trong dọc:", "for each difference w of two in cols:"],
    ["    w có trong cao:   cạnh = max(cạnh, w)", "    w is in heights:   side = max(side, w)"],
    ["trả về cạnh² mod 1.000.000.007,     hoặc −1", "return side² mod 1,000,000,007,     or −1"],
  ],

  record([m, n, H, V]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const h = [1, ...[...H].sort((a, b) => a - b), m], v = [1, ...[...V].sort((a, b) => a - b), n], df = (L) => { const M = new Map(); for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) if (!M.has(L[j] - L[i])) M.set(L[j] - L[i], [L[i], L[j]]); return M; }, Hs = df(h), Vs = df(v); let s = 0; for (const w of Vs.keys()) if (Hs.has(w) && w > s) s = w; const answer = s ? Number(BigInt(s) * BigInt(s) % 1000000007n) : -1, sm = m <= 14 && n <= 14, HL = [...Hs.keys()].sort((a, b) => a - b), VL = [...Vs.keys()].sort((a, b) => a - b), sq = s ? [Hs.get(s), Vs.get(s)] : null;
    push(0, ["Gỡ rào để được ô vuông lớn nhất", "Remove fences for the largest square"], ["Rào quanh biên giữ nguyên, rào bên trong gỡ tùy ý.", "The border fences stay, the inner ones can go."], {});
    push(0, s ? [`Cạnh lớn nhất là ${num(s)}`, `The largest side is ${numE(s)}`] : ["Không được ô vuông nào", "No square is possible"], s ? [`Diện tích ${num(s)} × ${num(s)}${s > 31622 ? " (lấy phần dư)" : ` = <b>${num(answer)}</b>`}.`, `Area ${numE(s)} × ${numE(s)}${s > 31622 ? " (taken as a remainder)" : ` = <b>${numE(answer)}</b>`}.`] : ["Đáp án là <b>−1</b>.", "The answer is <b>−1</b>."], { sq });
    push(1, ["Thử mọi tập rào để gỡ?", "Try every set of fences to remove?"], [`Có <b>2 mũ ${H.length + V.length}</b> tập. Quá nhiều.`, `There are <b>2 to the ${H.length + V.length}</b> sets. Too many.`], {});
    push(2, ["Chỉ cần chọn 4 cạnh", "Just choose 4 sides"], ["Hai đường ngang, hai đường dọc. Rào <b>nằm giữa</b> cứ gỡ hết.", "Two horizontal lines and two vertical ones. Whatever is <b>between</b> goes."], { lines: [0] });
    push(2, ["Mọi hiệu là một chiều cao", "Every difference is a height"], [`Các đường ngang ở ${h.length > 7 ? h.slice(0, 7).join(", ") + ", …" : h.map((q) => num(q)).join(", ")}: có <b>${num(HL.length)}</b> chiều cao.`, `Horizontal lines at ${h.length > 7 ? h.slice(0, 7).join(", ") + ", …" : h.map((q) => numE(q)).join(", ")}: <b>${numE(HL.length)}</b> height${es(HL.length)}.`], { hs: true, hh: true, lines: [1] });
    push(2, ["Tương tự với chiều rộng", "The same for widths"], [`Các đường dọc ở ${v.length > 7 ? v.slice(0, 7).join(", ") + ", …" : v.map((q) => num(q)).join(", ")}: có <b>${num(VL.length)}</b> chiều rộng.`, `Vertical lines at ${v.length > 7 ? v.slice(0, 7).join(", ") + ", …" : v.map((q) => numE(q)).join(", ")}: <b>${numE(VL.length)}</b> width${es(VL.length)}.`], { hs: true, vs: true, vv: true, lines: [2] });
    const cm = VL.filter((w) => Hs.has(w)); if (sm) cm.slice(-3).forEach((w) => push(2, [`${w} có ở cả hai`, `${w} is in both`], [`Cao từ ${Hs.get(w).join(" đến ")}, rộng từ ${Vs.get(w).join(" đến ")}: ô vuông cạnh <b>${w}</b>.`, `Rows ${Hs.get(w).join(" to ")}, columns ${Vs.get(w).join(" to ")}: a square of side <b>${w}</b>.`], { hs: true, vs: true, sq: [Hs.get(w), Vs.get(w)], w, lines: [2, 3] })); if (!sm || !cm.length) push(2, cm.length ? ["Lấy số lớn nhất có ở cả hai", "Take the largest in both"] : ["Không số nào có ở cả hai", "No number is in both"], cm.length ? [`Đó là <b>${num(s)}</b>.`, `That is <b>${numE(s)}</b>.`] : ["Không có ô vuông: trả về −1.", "No square: return −1."], { hs: true, vs: true, w: s, lines: [2, 3] });
    end(s ? [`Diện tích: <b>${num(answer)}</b>.`, `The area: <b>${numE(answer)}</b>.`] : ["Không có ô vuông: <b>−1</b>.", "No square: <b>−1</b>."], ["Mọi cặp đường mỗi chiều: <b>O(h² + v²)</b>.", "All pairs per direction: <b>O(h² + v²)</b>."], ["Đừng chọn thứ để <b>gỡ</b>, hãy chọn thứ để <b>giữ</b>: chỉ còn 4 đường.", "Do not choose what to <b>remove</b> but what to <b>keep</b>: just 4 lines."], { sq, lines: [4] });
    return { answer, steps, m, n, h, v, sm, s, HL, VL, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { m, n, h, v, sm, s, HL, VL, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(cánh đồng quá lớn để vẽ)", "(field too large to draw)"]); else { const u = Math.min(30, (W - 50) / (n - 1), 200 / (m - 1)), x0 = W / 2 - (n - 1) * u / 2 + 8, y1 = y + 24, X = (q) => x0 + (q - 1) * u, Y = (q) => y1 + (q - 1) * u, Q = st.sq; if (Q) g.box("sq", (X(Q[1][0]) + X(Q[1][1])) / 2, (Y(Q[0][0]) + Y(Q[0][1])) / 2, (Q[1][1] - Q[1][0]) * u, (Q[0][1] - Q[0][0]) * u, { t: Q[0][1] - Q[0][0], size: 17, bold: true, r: 1, ...look("g2") }); h.forEach((q, i) => { const ed = i === 0 || i === h.length - 1, on = Q && Q[0].includes(q); g.line("h" + i, X(1), Y(q), X(n), Y(q), { c: on ? "g2" : st.hh ? "g0" : ed ? "ink" : "soft", w: on || st.hh ? 3.4 : ed ? 3 : 2, dash: !ed && !on && !st.hh }); g.text("ht" + i, X(1) - 12, Y(q), q, { size: 12.5, bold: true, c: "g0" }); }); v.forEach((q, i) => { const ed = i === 0 || i === v.length - 1, on = Q && Q[1].includes(q); g.line("v" + i, X(q), Y(1), X(q), Y(m), { c: on ? "g2" : st.vv ? "g1" : ed ? "ink" : "soft", w: on || st.vv ? 3.4 : ed ? 3 : 2, dash: !ed && !on && !st.vv }); g.text("vt" + i, X(q), Y(1) - 13, q, { size: 12.5, bold: true, c: "g1" }); }); y = Y(m) + 12; const ro = (k, L, c, nm) => { note(k + "n", nm, { size: 13 }); chips(k, L.length > 14 ? L.slice(-14) : L, (q) => (st.w === q ? "g2#" : c), { size: 14, h: 24, min: 28 }); }; if (st.hs) ro("a", HL, "g0", ["các chiều cao:", "heights:"]); if (st.vs) ro("w", VL, "g1", ["các chiều rộng:", "widths:"]); }
    if (st.done) ans(s ? [`diện tích ${out}`, `area ${outE}`] : "−1");
    g.text("floor", 0, y, "");
  },
};
