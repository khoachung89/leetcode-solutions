const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2288, Apply Discount to Prices. Split the sentence into words and test the whole word, a dollar sign and then only digits. Work in cents with whole numbers, price times what remains in percent, so nothing is ever rounded. Viewers play, pause, step or scrub, switch language, change speed and try random short sentences with prices.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["a pen is $3 not 5$ or $12x but $250", 15] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["there are $1 $2 and 5$ candies in the shop", 50] },
    ex1: { name: ["Giống giá mà không phải", "Looks like a price, but is not"], input: ["$ $$ $a1 $1a a$1", 10] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 8), () => ["$" + r(1, 99), "$" + r(1, 9), "$" + r(100, 999), r(1, 9) + "$", "$", "$" + r(1, 9) + "a", "tea", "for", "cup", String(r(1, 20)), "$$" + r(1, 9)][r(0, 10)]).join(" "), r(0, 100)];
  },
  code: [
    ["tách câu thành các từ theo dấu cách", "split the sentence into words at the spaces"],
    ["với mỗi từ w:", "for each word w:"],
    ["    w là \"$\" rồi toàn chữ số,   ít nhất một chữ số:", "    w is \"$\" followed only by digits,   at least one:"],
    ["        xu = giá × (100 − discount)          (số nguyên, chính xác)", "        cents = price × (100 − discount)          (a whole number, exact)"],
    ["        w = \"$\" + xu / 100 + \".\" + hai chữ số lẻ", "        w = \"$\" + cents / 100 + \".\" + two last digits"],
    ["ghép các từ lại", "join the words again"],
  ],

  record([s, d]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const W0 = s.split(" "), isP = (w) => /^\$\d+$/.test(w), T = [], out = W0.map((w, i) => { if (!isP(w)) { if (w.includes("$")) T.push({ i, w, no: true }); return w; } const p = +w.slice(1), c = p * (100 - d), v = "$" + Math.floor(c / 100) + "." + String(c % 100).padStart(2, "0"); T.push({ i, w, p, c, v }); return v; }), answer = out.join(" "), cnt = T.filter((t) => !t.no).length, sm = W0.length <= 20 && s.length <= 140, why = (w) => (w === "$" ? ["Chỉ có dấu $, <b>không có chữ số</b>.", "Just a $, <b>no digits</b>."] : w[0] !== "$" ? ["Dấu $ <b>không đứng đầu</b>.", "The $ is <b>not in front</b>."] : ["Sau dấu $ còn có <b>ký tự khác chữ số</b>.", "After the $ comes <b>something that is not a digit</b>."]);
    push(0, [`Giảm giá ${d}% trong câu`, `Take ${d}% off in a sentence`], ["Giá là <b>dấu $ rồi toàn chữ số</b>. Viết giá mới với đúng hai chữ số lẻ, các từ khác giữ nguyên.", "A price is <b>a $ followed only by digits</b>. Write the new price with exactly two decimals and keep other words."], { k: 0 });
    push(0, [`Có ${num(cnt)} giá cần đổi`, `${numE(cnt)} price${es(cnt)} to change`], ["Từ nào có dấu $ mà không đúng dạng thì <b>không phải giá</b>.", "Words with a $ in another shape are <b>not prices</b>."], { k: W0.length, all: true });
    push(1, ["Tính bằng số lẻ rồi làm tròn?", "Use decimals and round?"], ["Số lẻ trong máy tính <b>không chính xác tuyệt đối</b>. Giá 10 chữ số có thể sai ở chữ số cuối.", "Decimals in a computer are <b>not exact</b>. A 10-digit price may be off in its last digit."], { k: 0 });
    push(2, ["Đổi hết sang xu", "Turn everything into cents"], [`Giảm ${d}% thì còn ${100 - d}%. Giá mới đúng bằng <b>giá × ${100 - d}</b> xu, luôn là số nguyên.`, `${d}% off leaves ${100 - d}%. The new price is exactly <b>price × ${100 - d}</b> cents, always a whole number.`], { k: 0, lines: [0] });
    if (sm) T.slice(0, 14).forEach((t) => push(2, t.no ? [`${t.w}: không phải giá`, `${t.w}: not a price`] : [`${t.w} → ${t.v}`, `${t.w} → ${t.v}`], t.no ? why(t.w) : [`${num(t.p)} × ${100 - d} = <b>${num(t.c)}</b> xu.`, `${numE(t.p)} × ${100 - d} = <b>${numE(t.c)}</b> cents.`], { k: t.i + 1, i: t.i, no: !!t.no, c: t.no ? null : [num(t.c), numE(t.c)], v: t.v, lines: t.no ? [1, 2] : [1, 2, 3, 4] })); else push(2, ["Xét từng từ", "Check word by word"], ["Từ đúng dạng giá thì tính lại.", "Words shaped like a price are recomputed."], { lines: [1, 2, 3, 4] });
    end([`Đã đổi <b>${num(cnt)}</b> giá.`, `<b>${numE(cnt)}</b> price${es(cnt)} changed.`], ["Mỗi ký tự xem vài lần: <b>O(n)</b>.", "Each character is seen a few times: <b>O(n)</b>."], ["Tiền bạc? Tính bằng <b>số nguyên</b>, theo đơn vị nhỏ nhất.", "Money? Compute with <b>whole numbers</b> of the smallest unit."], { k: W0.length, all: true, lines: [5] });
    return { answer, steps, W0: sm ? W0 : [], N: sm ? out : [], P: sm ? W0.map(isP) : [], sm, d, cnt };
  },

  draw(st, g, { W0, N, P, sm, d, cnt }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(câu quá dài để vẽ)", "(sentence too long to draw)"]); else { chips("w", W0.map((w, i) => (i < st.k && P[i] ? N[i] : w)), (_, i) => (st.i === i ? (st.no ? "red!" : "g1!") : i < st.k && P[i] ? "g2" : i < st.k && W0[i].includes("$") ? "red" : ""), { size: 14, h: 29 }); if (st.c) { y += 4; chips("c", [[`${st.c[0]} xu`, `${st.c[1]} cents`], "→", st.v], (_, i) => (i === 1 ? "-" : i ? "g2" : "g3"), { size: 14, h: 29 }); } else if (!st.done) chips("c", [[`còn ${100 - d}% giá`, `${100 - d}% remains`]], () => "g3", { size: 14, h: 29 }); }
    if (st.done) ans([`đổi ${cnt} giá`, `${cnt} price${cnt === 1 ? "" : "s"} changed`]);
    g.text("floor", 0, y, "");
  },
};
