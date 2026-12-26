const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3492, Maximum Containers on a Ship. Two limits act independently, the number of cells on the deck and the number of containers the ship can carry, so the smaller one is the answer. Viewers play, pause, step or scrub, switch language, change speed and try random decks and weights.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [3, 5, 20] },
    ex1: { name: ["Boong hết chỗ trước", "The deck fills up first"], input: [2, 3, 15] },
    ex2: { name: ["Một container cũng quá nặng", "Even one is too heavy"], input: [1, 1000, 999] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(2, 5), w = r(1, 9); return [n, w, r(1, Math.round(n * n * w * 1.5))];
  },
  code: [
    "cells = n * n",
    "by_weight = maxWeight // w",
    "return min(cells, by_weight)",
  ],

  record([n, w, M]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const cells = n * n, q = Math.floor(M / w); let answer = 0; while (answer < cells && (answer + 1) * w <= M) answer++;
    if (answer !== Math.min(cells, q)) throw new Error("loading one by one differs from the formula");
    const heavy = cells * w > M;
    push(0, [`Boong ${num(n)} × ${num(n)}, chở được mấy container?`, `A ${numE(n)} × ${numE(n)} deck: how many containers?`], [`Mỗi ô chứa tối đa một container, mỗi container nặng <b>${num(w)}</b>. Tổng không được quá <b>${num(M)}</b>.`, `Each cell holds at most one container, and each container weighs <b>${numE(w)}</b>. The total must not exceed <b>${numE(M)}</b>.`], { load: 0 });
    push(0, [`Nhiều nhất: ${num(answer)}`, `At most: ${numE(answer)}`], [answer ? `${num(answer)} × ${num(w)} = <b>${num(answer * w)}</b>, không quá ${num(M)}.` : `Một container nặng ${num(w)}, đã quá ${num(M)}.`, answer ? `${numE(answer)} × ${numE(w)} = <b>${numE(answer * w)}</b>, within ${numE(M)}.` : `One container weighs ${numE(w)}, already over ${numE(M)}.`], { load: answer, ok: 1 });
    if (heavy) push(1, ["Cứ xếp đầy boong?", "Just fill the deck?"], [`${num(cells)} container nặng ${num(cells)} × ${num(w)} = <b>${num(cells * w)}</b>, vượt ${num(M)}. Còn ô trống chưa chắc đã chở thêm được.`, `${numE(cells)} container${es(cells)} would weigh ${numE(cells)} × ${numE(w)} = <b>${numE(cells * w)}</b>, over ${numE(M)}. A free cell does not mean you may load more.`], { load: cells, bad: 1 });
    else push(1, ["Chỉ nhìn tải trọng?", "Look at the weight only?"], [q > cells ? `Tải trọng cho phép ${num(q)} container, nhưng boong chỉ có <b>${num(cells)}</b> ô.` : `Tải trọng cho phép ${num(q)} container, vừa khéo bằng số ô. Lần khác có thể không may vậy.`, q > cells ? `The weight limit allows ${numE(q)} containers, but the deck has only <b>${numE(cells)}</b> cell${es(cells)}.` : `The weight limit allows ${numE(q)} container${es(q)}, which happens to equal the number of cells. Next time it may not.`], { load: cells, seg: q, bad: q > cells ? 1 : 0 });
    push(1, ["Hai giới hạn, không dính gì nhau", "Two limits, independent of each other"], ["Container nào cũng như nhau, nên không cần xếp thử từng cái. Tính <b>riêng từng giới hạn</b>, rồi lấy số nhỏ hơn.", "All containers are alike, so there is no need to load them one by one. Work out <b>each limit alone</b>, then take the smaller."], { load: 0 });
    push(2, [`Theo chỗ trên boong: ${num(cells)}`, `By deck space: ${numE(cells)}`], [`${num(n)} × ${num(n)} = <b>${num(cells)}</b> ô.`, `${numE(n)} × ${numE(n)} = <b>${numE(cells)}</b> cell${es(cells)}.`], { load: 0, hot: 1, a: 1, lines: [0] });
    push(2, [`Theo tải trọng: ${num(q)}`, `By weight: ${numE(q)}`], [`${num(M)} chia ${num(w)}, bỏ phần dư: <b>${num(q)}</b> container nặng ${num(q * w)}.`, `${numE(M)} divided by ${numE(w)}, rounded down: <b>${numE(q)}</b> container${es(q)} weigh${q === 1 ? "s" : ""} ${numE(q * w)}.`], { load: 0, seg: q, a: 1, b: 1, lines: [1] });
    push(2, [`Thêm một cái nữa là quá tải`, `One more would be too much`], [`${num(q + 1)} × ${num(w)} = <b>${num((q + 1) * w)}</b>, lớn hơn ${num(M)}. Vậy tải trọng chặn ở ${num(q)}.`, `${numE(q + 1)} × ${numE(w)} = <b>${numE((q + 1) * w)}</b> is more than ${numE(M)}. So the weight stops us at ${numE(q)}.`], { load: 0, seg: q + 1, a: 1, b: 1, bad: 1, lines: [1] });
    push(2, [`Số nhỏ hơn: ${num(answer)}`, `The smaller one: ${numE(answer)}`], [cells === q ? "Hai giới hạn bằng nhau." : cells < q ? `${num(cells)} < ${num(q)}: <b>boong hết chỗ</b> trước.` : `${num(q)} < ${num(cells)}: <b>hết tải trọng</b> trước.`, cells === q ? "The two limits are equal." : cells < q ? `${numE(cells)} < ${numE(q)}: <b>the deck</b> runs out first.` : `${numE(q)} < ${numE(cells)}: <b>the weight</b> runs out first.`], { load: answer, a: 1, b: 1, mn: 1, ok: 1, lines: [2] });
    end([`Chở được nhiều nhất <b>${num(answer)}</b> container.`, `The ship carries at most <b>${numE(answer)}</b> container${es(answer)}.`], ["Một phép nhân, một phép chia: <b>O(1)</b>. Xếp thử từng cái có thể tốn tới 1.000.000 lần.", "One multiplication and one division: <b>O(1)</b>. Loading one by one could take 1,000,000 rounds."], ["Các giới hạn không phụ thuộc nhau? Đáp án thường là <b>số nhỏ nhất</b> trong chúng.", "Limits that do not depend on each other? The answer is usually the <b>smallest</b> of them."], { load: answer, a: 1, b: 1, mn: 1, ok: 1 });
    return { answer, steps, n, w, M, cells, q, as: num(answer) };
  },

  draw(st, g, { n, w, M, cells, q, as }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const seg = st.seg ?? st.load, top = Math.max(M, (q + 1) * w, cells * w), big = st.bad && seg * w > M;
    if (n <= 6) table("d", Array.from({ length: n }, () => Array(n).fill("").map((_, j) => (j < 0 ? "" : " "))), (v, i, j) => { const id = i * n + j; return id < st.load ? (big ? "red" : st.ok ? "g2#" : "g0") : st.hot ? "g1" : "soft-"; }, { max: 44, h: 40 }); else { y += 4; note("nd", [`(boong ${n} × ${n}, quá lớn để vẽ)`, `(a ${n} × ${n} deck, too large to draw)`]); }
    y += 6; const x0 = 10, full = W - 20, sc = full / top, bw = seg * w * sc, lim = x0 + M * sc;
    g.text("wl", x0, y + 8, g.t(["nặng ", "weight "]) + seg * w + " / " + M, { size: 14, bold: true, a: "start", c: big ? "red" : "ink" }); y += 22;
    g.box("fr", x0 + M * sc / 2, y + 14, M * sc, 28, { t: "", r: 4, c: "soft", fill: "pane", layer: 0 });
    if (seg <= 45) for (let i = 0; i < seg; i++) { const sw = w * sc; g.box("sg" + i, x0 + (i + .5) * sw, y + 14, Math.max(2, sw - 2), 22, { t: sw > 18 ? String(w) : "", size: 13, bold: true, r: 3, c: (i + 1) * w > M ? "red" : "g0", fill: "tint", ink: "ink" }); } else g.box("sga", x0 + bw / 2, y + 14, bw, 22, { t: "", r: 3, c: big ? "red" : "g0", fill: "tint" });
    g.line("lm", lim, y - 4, lim, y + 32, { c: "g1", w: 3 }); y += 42;
    if (st.a) chips("c", [[`ô: ${st.a ? cells : "?"}`, `cells: ${st.a ? cells : "?"}`], [`theo tải trọng: ${st.b ? q : "?"}`, `by weight: ${st.b ? q : "?"}`]], (v, i) => (st.mn ? ((i ? q <= cells : cells <= q) ? "g2#" : "soft") : (i ? st.b : st.a) ? "g1" : "line"), { min: 96 });
    if (st.done) ans([as, as.replace(/\./g, ",")]);
    g.text("floor", 0, y, "");
  },
};
