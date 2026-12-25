const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2438, Range Product Queries of Powers. The 1 bits of n are exactly the powers of two that add up to it. Multiplying powers of two just adds their exponents, so each product becomes a range sum of exponents. Viewers play, pause, step or scrub, switch language, change speed and try random small numbers and queries.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [45, [[1, 3], [0, 1], [2, 2]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [15, [[0, 1], [2, 2], [0, 3]]] },
    ex1: { name: ["Chỉ có một luỹ thừa", "A single power"], input: [2, [[0, 0]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 600), c = n.toString(2).split("1").length - 1; return [n, arr(r(1, 4), () => { const a = r(0, c - 1); return [a, r(a, c - 1)]; })];
  },
  code: [
    ["mũ = vị trí các bit 1 của n,   từ nhỏ tới lớn", "exps = positions of the 1 bits of n,   small to large"],
    ["P[0] = 0,     P[i + 1] = P[i] + mũ[i]          (tổng dồn các số mũ)", "P[0] = 0,     P[i + 1] = P[i] + exps[i]          (running sum of exponents)"],
    ["với mỗi truy vấn (l, r):", "for each query (l, r):"],
    ["    e = P[r + 1] − P[l]", "    e = P[r + 1] − P[l]"],
    ["    trả lời 2^e          (chia lấy dư cho 10⁹ + 7)", "    answer 2^e          (modulo 10⁹ + 7)"],
  ],

  record([n, Q]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const E = []; for (let b = 0; b < 31; b++) if ((n >>> b) & 1) E.push(b); const P = [0]; E.forEach((e) => P.push(P[P.length - 1] + e)); const p2 = [1]; for (let i = 1; i < 500; i++) p2.push((p2[i - 1] * 2) % 1000000007); const answer = Q.map(([l, z]) => p2[P[z + 1] - P[l]]), m = E.length, sm = m <= 9, W1 = E.map((e) => 2 ** e), T = Q.slice(0, 5).map(([l, z], i) => ({ l, z, i, e: P[z + 1] - P[l], a: answer[i] }));
    push(0, [`Tách ${num(n)} thành các luỹ thừa của 2`, `Split ${numE(n)} into powers of 2`], ["Dùng ít số hạng nhất, xếp tăng dần. Mỗi truy vấn hỏi <b>tích</b> của một đoạn trong đó.", "Use as few terms as possible, in increasing order. Each query asks for the <b>product</b> of a stretch."], { b: true });
    push(0, sm ? [`${num(n)} = ${W1.map(num).join(" + ")}`, `${numE(n)} = ${W1.map(numE).join(" + ")}`] : [`Có ${m} luỹ thừa`, `${m} powers`], [`Truy vấn (${Q[0][0]}, ${Q[0][1]}) cho kết quả <b>${num(answer[0])}</b>.`, `Query (${Q[0][0]}, ${Q[0][1]}) gives <b>${numE(answer[0])}</b>.`], { b: true, w: true, sel: Q[0] });
    push(1, ["Nhân từng số cho mỗi truy vấn?", "Multiply for every query?"], ["Tích rất lớn, dễ <b>tràn số</b>, mà có tới 100.000 truy vấn cứ nhân lại.", "Products get huge and <b>overflow</b>, and 100,000 queries would repeat the work."], { b: true, w: true });
    push(2, ["Các bit 1 chính là các luỹ thừa", "The 1 bits are the powers"], ["Bit 1 ở vị trí b ứng với <b>2 mũ b</b>. Ta chỉ cần giữ các số mũ.", "A 1 at position b stands for <b>2 to the b</b>. We only keep the exponents."], { b: true, w: true, x: true, lines: [0] });
    push(2, ["Nhân luỹ thừa là cộng số mũ", "Multiplying powers adds exponents"], ["2^a × 2^b = 2^(a + b). Vậy lập <b>tổng dồn</b> của các số mũ.", "2^a × 2^b = 2^(a + b). So build <b>running sums</b> of the exponents."], { w: true, x: true, p: true, lines: [1] });
    T.forEach((t) => push(2, [`Truy vấn (${t.l}, ${t.z}): 2^${t.e}`, `Query (${t.l}, ${t.z}): 2^${t.e}`], [`Tổng số mũ: ${P[t.z + 1]} − ${P[t.l]} = ${t.e}. Kết quả <b>${num(t.a)}</b>.`, `Exponents: ${P[t.z + 1]} − ${P[t.l]} = ${t.e}. Result <b>${numE(t.a)}</b>.`], { w: true, x: true, p: true, sel: [t.l, t.z], q: t.i + 1, lines: [2, 3, 4] }));
    end([Q.length <= 4 ? `Kết quả: <b>${answer.map(num).join(" | ")}</b>.` : `Đã trả lời ${num(Q.length)} truy vấn.`, Q.length <= 4 ? `Results: <b>${answer.map(numE).join(" | ")}</b>.` : `${numE(Q.length)} queries answered.`], ["Chuẩn bị theo số bit, mỗi truy vấn O(1): <b>O(log n + q)</b>.", "Prepare per bit, then O(1) each: <b>O(log n + q)</b>."], ["Tích của các luỹ thừa cùng cơ số? Đổi thành <b>tổng số mũ</b>.", "A product of powers of one base? Turn it into a <b>sum of exponents</b>."], { w: true, x: true, p: true, q: T.length, lines: [] });
    return { answer, steps, n, E, W0: W1, P, m, sm, qa: T.map((t) => [num(t.a), numE(t.a)]), nq: Q.length };
  },

  draw(st, g, { n, E, W0, P, m, sm, qa, nq }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) { note("b", ["(quá nhiều bit để vẽ)", "(too many bits to draw)"]); } else { const s = st.sel, inn = (i) => s && i >= s[0] && i <= s[1]; if (st.b) { const B = [...n.toString(2)], L = B.length; note("bn", [`${n} viết ở hệ nhị phân`, `${n} in binary`], { size: 12.5 }); cells("b", B, (c) => (c === "1" ? "g0" : ""), { max: 32, idx: false, h: 28 }); } if (st.w) { const cw = Math.min(50, (W - 70) / (m + 1)), x0 = W / 2 + 22 - ((m + 1) * cw) / 2, row = (k, list, f, sh, lab) => { const cy = y + 17; g.text(k + "l", Math.max(24, x0 - 27), cy, lab, { size: 12, c: "soft" }); list.forEach((v, i) => g.box(k + i, x0 + (i + 0.5 + sh) * cw, cy, cw - 4, 27, { t: String(v), size: Math.min(14, (cw - 6) / (String(v).length * 0.6)), bold: true, r: 5, ...look(f(i)) })); y = cy + 18; }; y += 4; row("w", W0, (i) => (inn(i) ? "g2!" : "g2"), 0.5, ["số", "power"]); if (st.x) row("x", E, (i) => (inn(i) ? "g1!" : "g1"), 0.5, ["mũ", "exp"]); if (st.p) row("p", P, (i) => (s && (i === s[0] || i === s[1] + 1) ? "g3!" : "g3"), 0, ["dồn", "sums"]); } if (st.q) { note("qn", ["kết quả", "results"], { size: 12.5 }); chips("qa", qa.slice(0, st.q), (_, i) => (i === st.q - 1 && !st.done ? "g0!" : "g0"), { size: 12.5, h: 24 }); } }
    if (st.done) ans([`${nq} truy vấn xong`, `${nq} quer${nq === 1 ? "y" : "ies"} done`]);
    g.text("floor", 0, y, "");
  },
};
