const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3751, Total Waviness of Numbers in Range I. At most a hundred thousand numbers of at most six digits: check every inner digit against its two neighbours, strictly, and add up peaks and valleys. Viewers play, pause, step or scrub, switch language, change speed and try random ranges.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [8457, 8462] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [120, 130] },
    ex1: { name: ["Quá ít chữ số", "Too few digits"], input: [8, 14] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const a = r(1, 4) > 1 ? r(100, 99980) : r(1, 120); return [a, a + r(0, 9)];
  },
  code: [
    ["tổng = 0", "total = 0"],
    ["với mỗi số x từ num1 đến num2:", "for each number x from num1 to num2:"],
    ["    d = các chữ số của x", "    d = the digits of x"],
    ["    với mỗi chữ số ở giữa d[i]:", "    for each inner digit d[i]:"],
    ["        nếu d[i] > cả hai chữ số kề   (đỉnh):   tổng += 1", "        if d[i] > both neighbours   (peak):   total += 1"],
    ["        nếu d[i] < cả hai chữ số kề   (đáy):   tổng += 1", "        if d[i] < both neighbours   (valley):   total += 1"],
    ["return tổng", "return total"],
  ],

  record([lo, hi]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const wv = (x) => { const s = String(x), o = []; for (let i = 1; i < s.length - 1; i++) { if (s[i] > s[i - 1] && s[i] > s[i + 1]) o.push([i, 1]); else if (s[i] < s[i - 1] && s[i] < s[i + 1]) o.push([i, 0]); } return o; }; let tot = 0; const L = []; for (let x = lo; x <= hi; x++) { const o = wv(x); tot += o.length; if (L.length < 14) L.push({ x, o, tot }); } const answer = tot, b = L.reduce((p, q) => (q.o.length > p.o.length ? q : p), L[0]), ds = (q, w) => q.o.map(([i, p]) => { const s = String(q.x), sg = p ? [" < ", " > "] : [" > ", " < "]; return `${s[i - 1]}${sg[0]}<b>${s[i]}</b>${sg[1]}${s[i + 1]} ${p ? w[0] : w[1]}`; }).join("; ");
    push(0, ["Đỉnh và đáy trong một số", "Peaks and valleys in a number"], b.o.length ? [`${num(b.x)}: ${ds(b, ["là đỉnh", "là đáy"])}. Độ gợn là ${b.o.length}.`, `${numE(b.x)}: ${ds(b, ["is a peak", "is a valley"])}. Its waviness is ${b.o.length}.`] : ["Chữ số ở giữa <b>lớn hơn cả hai bên</b> là đỉnh, <b>nhỏ hơn cả hai bên</b> là đáy.", "An inner digit <b>above both neighbours</b> is a peak, <b>below both</b> a valley."], { x: b.x, o: b.o });
    push(0, [`Tổng từ ${num(lo)} đến ${num(hi)}: ${num(answer)}`, `Total from ${numE(lo)} to ${numE(hi)}: ${numE(answer)}`], ["Cộng độ gợn của <b>mọi số</b> trong đoạn.", "Add the waviness of <b>every number</b> in the range."], { x: b.x, o: b.o, t: L.length });
    push(1, ["Hai chữ số bằng nhau thì sao?", "What if two digits are equal?"], ["Không tính. Phải lớn hơn <b>hẳn</b> hoặc nhỏ hơn <b>hẳn</b> cả hai bên, nên 200 có độ gợn 0.", "They do not count. It must be <b>strictly</b> above or below both, so 200 has waviness 0."], { x: b.x, o: b.o });
    push(1, ["Cần công thức khéo léo?", "Is a clever formula needed?"], ["Đoạn chỉ tới 100.000: vài trăm nghìn phép so sánh. <b>Duyệt thẳng</b> là đủ.", "The range ends at 100,000: a few hundred thousand comparisons. <b>Checking them all</b> is fine."], { x: b.x, o: b.o });
    push(2, ["Duyệt từng số trong đoạn", "Go through the range"], ["Với mỗi số, chỉ xét <b>các chữ số ở giữa</b>.", "For each number, look at <b>the inner digits</b> only."], { x: lo, o: [], t: 0, tot: 0, lines: [0, 1] });
    L.slice(0, 12).forEach((q, i) => push(2, [`${num(q.x)}: độ gợn ${q.o.length}`, `${numE(q.x)}: waviness ${q.o.length}`], q.o.length ? [`${ds(q, ["đỉnh", "đáy"])}.`, `${ds(q, ["peak", "valley"])}.`] : String(q.x).length < 3 ? ["<b>Không có chữ số nào ở giữa</b>.", "<b>There is no inner digit</b>."] : ["Không có đỉnh hay đáy.", "No peak and no valley."], { x: q.x, o: q.o, t: i + 1, at: i, tot: num(q.tot), lines: q.o.length ? [2, 3, ...new Set(q.o.map((w) => (w[1] ? 4 : 5)))] : [2, 3] }));
    if (hi - lo + 1 > 12) push(2, ["Cứ thế tới hết đoạn", "And so on to the end"], [`Tổng thành <b>${num(answer)}</b>.`, `The total becomes <b>${numE(answer)}</b>.`], { x: hi, o: wv(hi), t: L.length, tot: num(answer), lines: [1] });
    end([`Tổng độ gợn là <b>${num(answer)}</b>.`, `The total waviness is <b>${numE(answer)}</b>.`], ["Số lượng số nhân số chữ số: <b>vài trăm nghìn</b> bước.", "Numbers times digits: <b>a few hundred thousand</b> steps."], ["Đọc giới hạn trước. Đoạn nhỏ thì <b>duyệt thẳng</b>, đoạn khổng lồ mới cần quy hoạch động.", "Read the limits first. A small range: <b>check them all</b>; only a huge one needs dynamic programming."], { x: b.x, o: b.o, t: L.length, lines: [6] });
    return { answer, steps, V: L.map((q) => [q.x, q.o.length]), more: hi - lo + 1 > L.length };
  },

  draw(st, g, { V, more, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const s = String(st.x), m = s.length, dx = Math.min(56, (W - 40) / m), X = (i) => W / 2 + (i - (m - 1) / 2) * dx, H = 92, y0 = y + 18, Y = (d) => y0 + H - (H * d) / 9, O = new Map(st.o); [...s].forEach((d, i) => { if (i) g.line("l" + i, X(i - 1), Y(+s[i - 1]), X(i), Y(+d), { c: "line", w: 2.5 }); }); [...s].forEach((d, i) => g.box("d" + i, X(i), Y(+d), 30, 30, { t: d, size: 17, bold: true, r: 15, ...look(O.has(i) ? (O.get(i) ? "g1!" : "g0!") : "") }));
    y = y0 + H + 22; note("n", ["cao thấp theo chữ số; cam: đỉnh, xanh: đáy", "height = digit; orange: peak, blue: valley"], { size: 13 });
    if (st.t != null) { chips("v", V.slice(0, 12).map(([x, k], i) => (i < st.t ? `${x}: ${k}` : x)).concat(more || V.length > 12 ? ["…"] : []), (v, i) => (i === st.at ? "g2!" : i < st.t && V[i] && V[i][1] ? "g2" : i < st.t ? "" : "-"), { size: 13, h: 26 }); } if (st.tot != null && !st.done) chips("s", [[`tổng = ${st.tot}`, `total = ${st.tot}`]], () => "g3"); if (st.done) ans([`tổng ${answer}`, `total ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
