const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 948, Bag of Tokens. Every point costs or brings exactly one point, only the power differs. So buy with the cheapest token left, and when stuck sell a point for the dearest one. Viewers play, pause, step or scrub, switch language, change speed and try random a few tokens and a starting power.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[30, 80, 50, 20, 90, 60], 40] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[100, 200, 300, 400], 200] },
    ex1: { name: ["Không mua nổi", "Too expensive"], input: [[71, 55, 82], 54] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(0, 9), () => r(1, 40)), r(0, 60)];
  },
  code: [
    ["xếp thẻ từ rẻ tới đắt,     điểm = 0,     tốt nhất = 0", "sort tokens from cheap to dear,     score = 0,     best = 0"],
    ["chừng nào còn thẻ:", "while tokens are left:"],
    ["    đủ sức mua thẻ rẻ nhất:     sức −= thẻ,     điểm += 1", "    power covers the cheapest:     power −= token,     score += 1"],
    ["    không thì,     còn điểm và còn hơn một thẻ:     sức += thẻ đắt nhất,     điểm −= 1", "    else,     with a point and over one token:     power += dearest token,     score −= 1"],
    ["    không làm được gì nữa:     dừng", "    nothing possible:     stop"],
    ["    tốt nhất = lớn hơn của (tốt nhất, điểm)", "    best = max(best, score)"],
  ],

  record([T0, p0]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const T = [...T0].sort((a, b) => a - b), n = T.length, S = [], u = Array(n).fill(0); let l = 0, h = n - 1, p = p0, s = 0, answer = 0; while (l <= h) { if (p >= T[l]) { p -= T[l]; s++; u[l] = 1; answer = Math.max(answer, s); S.push({ t: 0, i: l, v: T[l], p, s, b: answer, u: n <= 14 ? [...u] : [], q: p + T[l] }); l++; } else if (s > 0 && l < h) { p += T[h]; s--; u[h] = 2; S.push({ t: 1, i: h, v: T[h], p, s, b: answer, u: n <= 14 ? [...u] : [], q: p - T[h], ch: T[l] }); h--; } else { S.push({ t: 2, i: l, v: T[l], p, s, b: answer, u: n <= 14 ? [...u] : [], q: p, one: l === h }); break; } } const sm = n <= 12 && T.every((v) => v < 10000), o = (() => { let a = p0, k = 0; while (k < n && a >= T[k]) a -= T[k++]; return k; })(), z = Array(n).fill(0);
    push(0, ["Đổi sức lấy điểm, đổi điểm lấy sức", "Trade power for points and back"], [`Sức ban đầu ${num(p0)}, điểm 0. Mỗi thẻ dùng một lần: <b>trả sức bằng số trên thẻ để được 1 điểm</b>, hoặc <b>mất 1 điểm để nhận số sức đó</b>. Điểm cao nhất?`, `Start with power ${numE(p0)} and score 0. Each token works once: <b>pay its number in power for 1 point</b>, or <b>give 1 point and gain that power</b>. The highest score?`], { u: z, p: p0, s: 0, un: 1 });
    push(0, [`Cao nhất: ${num(answer)} điểm`, `The highest: ${numE(answer)} point${es(answer)}`], ["Điểm cao nhất từng có, không nhất thiết là điểm lúc cuối.", "The best score ever reached, not always the last one."], { u: z, p: p0, s: 0, un: 1 });
    push(1, ["Chỉ mua, từ rẻ tới đắt?", "Only buy, from cheap to dear?"], o < answer ? [`Chỉ được <b>${num(o)}</b> điểm rồi hết sức. Bán lại một điểm lấy thẻ đắt thì mua thêm được nhiều hơn.`, `It stops at <b>${numE(o)}</b> point${es(o)}, out of power. Selling one point for a dear token buys more.`] : [`Lần này cũng được ${num(o)} điểm. Nhưng thường thì bán một điểm lấy thẻ đắt sẽ mua thêm được nhiều hơn.`, `It gives ${numE(o)} here too. But often selling one point for a dear token buys more.`], { u: z.map((_, i) => (i < o ? 1 : 0)), p: p0 - T.slice(0, o).reduce((a, v) => a + v, 0), s: o });
    push(2, ["Mua rẻ, bán đắt", "Buy cheap, sell dear"], ["Thẻ nào mua cũng được <b>đúng 1 điểm</b>, bán cũng mất <b>đúng 1 điểm</b>. Vậy mua bằng thẻ <b>rẻ nhất</b>, bán lấy thẻ <b>đắt nhất</b>: hai đầu của dãy đã xếp.", "Any token buys <b>exactly 1 point</b> and any sale costs <b>exactly 1</b>. So buy with the <b>cheapest</b> and sell for the <b>dearest</b>: the two ends of the sorted row."], { u: z, p: p0, s: 0, b: 0, lines: [0] });
    if (sm) S.forEach((t) => push(2, [[`Mua bằng thẻ ${num(t.v)}`, `Buy with token ${numE(t.v)}`], [`Bán một điểm lấy thẻ ${num(t.v)}`, `Sell a point for token ${numE(t.v)}`], ["Dừng lại", "Stop"]][t.t], [[`Sức ${num(t.q)} − ${num(t.v)} = <b>${num(t.p)}</b>, điểm lên <b>${t.s}</b>.`, `Power ${numE(t.q)} − ${numE(t.v)} = <b>${numE(t.p)}</b>, score up to <b>${t.s}</b>.`], [`Sức ${num(t.q)} không đủ cho thẻ ${num(t.ch || 0)}. Sức ${num(t.q)} + ${num(t.v)} = <b>${num(t.p)}</b>, điểm còn ${t.s}.`, `Power ${numE(t.q)} does not cover ${numE(t.ch || 0)}. Power ${numE(t.q)} + ${numE(t.v)} = <b>${numE(t.p)}</b>, score down to ${t.s}.`], t.s && t.one ? [`Sức ${num(t.p)} không đủ cho thẻ ${num(t.v)}. Bán lấy thẻ cuối cùng thì không còn gì để mua.`, `Power ${numE(t.p)} does not cover ${numE(t.v)}. Selling for the last token leaves nothing to buy.`] : [`Sức ${num(t.p)} không đủ cho thẻ ${num(t.v)}, cũng không có điểm để bán.`, `Power ${numE(t.p)} does not cover ${numE(t.v)}, and there is no point to sell.`]][t.t], { u: t.u, i: t.i, p: t.p, s: t.s, b: t.b, x: t.t === 2, lines: [[1, 2, 5], [1, 3], [1, 4]][t.t] })); if (!sm || !S.length) push(2, S.length ? ["Đi từ hai đầu vào", "Move in from both ends"] : ["Không có thẻ nào", "No tokens at all"], [S.length ? `${num(n)} thẻ.` : "Điểm vẫn là 0.", S.length ? `${numE(n)} tokens.` : "The score stays 0."], { u: z, p: p0, s: 0, lines: [1, 2, 3, 4, 5] });
    end([`Điểm cao nhất: <b>${num(answer)}</b>.`, `The highest score: <b>${numE(answer)}</b>.`], ["Sắp xếp <b>O(n log n)</b>, đi hai đầu O(n).", "Sorting <b>O(n log n)</b>, two ends O(n)."], ["Khi mọi lựa chọn <b>cùng một giá</b>, chỉ cần so phần còn lại: rẻ nhất để mua, đắt nhất để bán.", "When all choices <b>cost the same</b>, compare the rest: cheapest to buy, dearest to sell."], { u: S.length ? S.at(-1).u : z, p, s, b: answer });
    return { answer, steps, T0: sm ? T0 : [], T: sm ? T : [], n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { T0, T, n, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(quá nhiều thẻ để vẽ)", "(too many tokens to draw)"]); else { if (n) { y += 4; bars("t", st.un ? T0 : T, 92, (v, i) => (st.un ? "g0" : st.x && st.i === i ? "red!" : (st.u[i] === 1 ? "g2" : st.u[i] === 2 ? "g1" : "soft") + (st.i === i ? "!" : "")), { max: 46 }); } else note("e", ["(không có thẻ)", "(no tokens)"]); chips("s", [g.t(["sức: ", "power: "]) + st.p, g.t(["điểm: ", "score: "]) + st.s].concat(st.b != null ? [g.t(["tốt nhất: ", "best: "]) + st.b] : []), (v, i) => ["g3", "g0", "g2"][i], { size: 14.5, h: 28 }); if (!st.un && n) note("lg", ["xanh: đã mua, cam: đã bán lấy sức", "green: bought, orange: sold for power"], { size: 12.5, c: "soft" }); }
    if (st.done) ans([`${out} điểm`, `${outE} point${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
