const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2706, Buy Two Chocolates. The most money is left over when the two cheapest chocolates are bought. One pass with two variables finds them, and the old cheapest becomes the second cheapest when a cheaper one appears. Viewers play, pause, step or scrub, switch language, change speed and try random prices and budgets.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[7, 4, 9, 2, 6], 10] },
    ex1: { name: ["Không đủ tiền", "Not enough money"], input: [[3, 2, 3], 3] },
    ex2: { name: ["Hai thanh cùng giá rẻ nhất", "Two share the lowest price"], input: [[5, 1, 3, 1], 2] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 7), () => r(1, 15)), r(5, 25)];
  },
  code: [
    "first = second = inf",
    "for p in prices:",
    "    if p < first:",
    "        first, second = p, first",
    "    elif p < second:",
    "        second = p",
    "cost = first + second",
    "return money - cost if cost <= money else money",
  ],

  record([P, M]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = P.length, so = [...P].sort((a, b) => a - b), best = so[0] + so[1], S = []; let f = -1, s = -1, bf = Infinity, bs = Infinity;
    P.forEach((p, i) => { const of = f, os = s; let kind = 0; if (f < 0 || p < P[f]) { s = f; f = i; kind = 1; } else if (s < 0 || p < P[s]) { s = i; kind = 2; } S.push({ i, p, of, os, f, s, kind }); if (p < bf) bf = p; else if (p < bs) bs = p; });
    const cost = P[f] + P[s], answer = cost <= M ? M - cost : M; if (cost !== best) throw new Error("the two cheapest differ from the sorted list");
    const bad = bf + bs <= M ? M - bf - bs : M, B = bs === Infinity ? "∞" : bs, pairs = n * (n - 1) / 2, ok = cost <= M;
    push(0, ["Mua đúng hai thanh sô-cô-la", "Buy exactly two chocolates"], [`Có <b>${M}</b> đồng. Mua hai thanh sao cho tiền còn lại <b>nhiều nhất</b>. Không mua nổi thì giữ nguyên tiền.`, `You have <b>${M}</b> coin${es(M)}. Buy two so that the money left is <b>as much as possible</b>. If you cannot, keep it all.`], {});
    push(0, [`Còn lại nhiều nhất: ${answer}`, `The most left over: ${answer}`], ok ? [`Mua thanh giá ${P[f]} và ${P[s]}: ${M} − ${cost} = <b>${answer}</b>.`, `Buy the ones at ${P[f]} and ${P[s]}: ${M} − ${cost} = <b>${answer}</b>.`] : [`Cặp rẻ nhất đã tốn ${cost}, nhiều hơn ${M}. Giữ nguyên <b>${M}</b>.`, `Even the cheapest pair costs ${cost}, more than ${M}. Keep all <b>${M}</b>.`], { f, s, win: ok ? 1 : 0, no: ok ? 0 : 1 });
    push(1, ["Thử mọi cặp?", "Try every pair?"], [`${n} thanh có <b>${pairs} cặp</b>, tức là O(n²). Nhưng còn nhiều tiền nhất chính là <b>tiêu ít nhất</b>: chỉ cần hai thanh rẻ nhất.`, `${n} chocolates make <b>${pairs} pairs</b>, which is O(n²). But the most left means <b>the least spent</b>: only the two cheapest matter.`], {});
    push(1, ["Bẫy: quên thanh rẻ nhất cũ", "The trap: forgetting the old cheapest"], bad !== answer ? [`Nếu gặp giá rẻ hơn mà chỉ ghi đè, ta giữ ${bf} và ${B}, ra <b>${bad}</b>: sai. Giá cũ phải <b>lùi xuống hạng nhì</b>.`, `If a cheaper price just overwrites, we keep ${bf} and ${B} and get <b>${bad}</b>: wrong. The old price must <b>move down to second</b>.`] : ["Khi gặp giá rẻ hơn, đừng chỉ ghi đè: giá rẻ nhất cũ phải <b>lùi xuống hạng nhì</b>, vì nó vẫn có thể được mua.", "When a cheaper price appears, do not just overwrite: the old cheapest must <b>move down to second</b>, as it may still be bought."], bad !== answer ? { box: 1, f: P.indexOf(bf), s: bs === Infinity ? -1 : P.lastIndexOf(bs), wrong: 1 } : {});
    push(2, ["Chưa xem thanh nào", "Nothing seen yet"], ["Hai biến first và second đều bắt đầu bằng <b>∞</b>.", "Both variables, first and second, start at <b>∞</b>."], { box: 1, f: -1, s: -1, lines: [0] });
    S.forEach((q) => { const was = q.of < 0 ? "∞" : P[q.of], sec = q.os < 0 ? "∞" : P[q.os]; push(2, q.kind === 1 ? [`${q.p} < ${was}: rẻ nhất mới`, `${q.p} < ${was}: a new cheapest`] : q.kind === 2 ? [`${q.p} < ${sec}: rẻ nhì mới`, `${q.p} < ${sec}: a new second`] : [`${q.p}: bỏ qua`, `${q.p}: skip it`], q.kind === 1 ? [`first = ${q.p}. Giá cũ ${was} lùi xuống second.`, `first = ${q.p}. The old ${was} moves down to second.`] : q.kind === 2 ? [`Không rẻ hơn ${was}, nhưng rẻ hơn hạng nhì, nên second = ${q.p}.`, `Not cheaper than ${was}, but cheaper than the second, so second = ${q.p}.`] : [`Không rẻ hơn ${was}, cũng không rẻ hơn ${sec}.`, `Not cheaper than ${was}, nor than ${sec}.`], { box: 1, i: q.i, f: q.f, s: q.s, lines: q.kind === 1 ? [1, 2, 3] : q.kind === 2 ? [1, 4, 5] : [1, 2, 4] }); });
    push(2, ok ? [`${P[f]} + ${P[s]} = ${cost}: đủ tiền`, `${P[f]} + ${P[s]} = ${cost}: affordable`] : [`${P[f]} + ${P[s]} = ${cost}: không đủ tiền`, `${P[f]} + ${P[s]} = ${cost}: too expensive`], ok ? [`${cost} ≤ ${M}, còn lại ${M} − ${cost} = <b>${answer}</b>.`, `${cost} ≤ ${M}, so ${M} − ${cost} = <b>${answer}</b> is left.`] : [`${cost} > ${M}. Mọi cặp khác còn đắt hơn hoặc bằng, nên trả về <b>${M}</b>.`, `${cost} > ${M}. No other pair is cheaper, so return <b>${M}</b>.`], { box: 1, f, s, win: ok ? 1 : 0, no: ok ? 0 : 1, lines: [6, 7] });
    end([`Tiền còn lại: <b>${answer}</b>.`, `Money left: <b>${answer}</b>.`], ["Một lượt duyệt, hai biến: <b>O(n)</b> thời gian, <b>O(1)</b> bộ nhớ.", "One pass, two variables: <b>O(n)</b> time, <b>O(1)</b> memory."], ["Cần hai số nhỏ nhất? <b>Không phải sắp xếp</b>, giữ hai biến là đủ. Nhớ đẩy số nhất cũ xuống hạng nhì.", "Need the two smallest? <b>No sorting</b>, two variables do. Remember to push the old first down to second."], { box: 1, f, s, win: ok ? 1 : 0, no: ok ? 0 : 1 });
    return { answer, steps, P, M };
  },

  draw(st, g, { P, M, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    bars("p", P, 96, (v, i) => { const mine = i === st.f || i === st.s; return st.wrong && mine ? "red" : st.win && mine ? "g2#" : st.no && mine ? "red" : i === st.i ? (mine ? "g1#" : "g1") : mine ? "g3" : st.win || st.no ? "line" : "g0"; }, { max: 56 });
    y += 4;
    const v = (i) => (i === undefined || i < 0 ? "∞" : P[i]), w = Math.min(110, (W - 12) / 3), bx = (k, j, name, t, c) => { g.text(k + "n", W / 2 + (j - 1) * w, y + 8, name, { size: 13.5, bold: true, c }); g.box(k, W / 2 + (j - 1) * w, y + 34, w - 12, 34, { t: String(t), size: 17, bold: true, r: 7, c, fill: "tint", ink: "ink" }); };
    if (st.box) { bx("f", 0, "first", v(st.f), "g3"); bx("s", 1, "second", v(st.s), st.wrong ? "red" : "g3"); }
    bx("m", st.box ? 2 : 1, ["tiền có", "money"], M, "g4");
    y += 58;
    if (st.done) ans([`còn lại ${answer}`, `${answer} left`]);
    g.text("floor", 0, y, "");
  },
};
