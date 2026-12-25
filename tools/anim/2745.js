const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2745, Construct the Longest New String. Look at which block may follow which. AA and BB must alternate strictly, while AB blocks can all stand together, before an AA or after a BB. So the build goes: pairs, one spare block, then every AB. Viewers play, pause, step or scrub, switch language, change speed and try random small counts of the three kinds of blocks.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [2, 4, 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [2, 5, 1] },
    ex1: { name: ["Hai loại bằng nhau", "Equal counts"], input: [3, 3, 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, 5), r(1, 5), r(1, 4)];
  },
  code: [
    ["AA chỉ đi sau BB hoặc AB,     BB chỉ đi sau AA          (xen kẽ)", "AA follows only BB or AB,     BB follows only AA          (they alternate)"],
    ["AB đi được sau BB và sau AB:     dùng hết z khối", "AB can follow BB and AB:     use all z blocks"],
    ["số khối = 2 × min(x, y)   +   (x khác y ? 1 : 0)   +   z", "blocks = 2 × min(x, y)   +   (x differs from y ? 1 : 0)   +   z"],
    ["trả về 2 × số khối", "return 2 × blocks"],
  ],

  record([x, y, z]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = Math.min(x, y), e = x === y ? 0 : 1, cnt = 2 * m + e + z, answer = 2 * cnt, sm = cnt <= 14, bb = y > x, mk = (p, s, q) => { const L = []; if (s && bb) L.push("BB"); for (let i = 0; i < q; i++) L.push("AB"); for (let i = 0; i < p; i++) L.push("AA", "BB"); if (s && !bb) L.push("AA"); return L; }, F = sm ? mk(m, e, z) : null, o = (L, nw) => (sm ? { L, nw } : {}), lf = Math.abs(x - y) - e;
    push(0, ["Nối khối AA, BB, AB thật dài", "Join AA, BB, AB blocks as long as possible"], ["Chuỗi không được chứa <b>AAA</b> hay <b>BBB</b>. Khối nào thừa thì bỏ.", "The string may not contain <b>AAA</b> or <b>BBB</b>. Leftover blocks are dropped."], {});
    push(0, [`Dài nhất là ${num(answer)}`, `The longest is ${numE(answer)}`], [`Dùng <b>${num(cnt)}</b> trong ${num(x + y + z)} khối.`, `It uses <b>${numE(cnt)}</b> of ${numE(x + y + z)} blocks.`], o(F, null));
    push(1, ["Thử mọi thứ tự?", "Try every order?"], ["Số thứ tự tăng <b>rất nhanh</b>. Quy hoạch động thì được, nhưng có công thức gọn hơn.", "Orders grow <b>very fast</b>. Dynamic programming works, but there is a neat formula."], {});
    push(2, ["Khối nào được đứng sau khối nào?", "Which block may follow which?"], ["Sau AA chỉ có <b>BB</b>. Sau BB: <b>AA hoặc AB</b>. Sau AB: <b>AA hoặc AB</b>.", "After AA only <b>BB</b>. After BB: <b>AA or AB</b>. After AB: <b>AA or AB</b>."], { rule: true, lines: [0, 1] });
    if (sm) { for (let i = 1; i <= m && i <= 4; i++) { const q = i === 4 ? m : i; push(2, [`Xen kẽ AA và BB: ${q} cặp`, `Alternate AA and BB: ${q} pair${es(q)}`], [`Được <b>${2 * q}</b> khối.`, `That is <b>${2 * q}</b> blocks.`], { ...o(mk(q, 0, 0), [2 * q - 2, 2 * q - 1]), lines: [0, 2] }); } push(2, e ? [`Thêm một khối ${bb ? "BB" : "AA"} ở ${bb ? "đầu" : "cuối"}`, `One more ${bb ? "BB" : "AA"} at the ${bb ? "front" : "back"}`] : ["Hai loại bằng nhau: không thừa", "Equal counts: nothing left over"], e ? [`Loại nhiều hơn chỉ chen thêm được <b>một</b> khối${lf ? `. Còn thừa ${lf}, phải bỏ` : ""}.`, `The larger kind fits only <b>one</b> more${lf ? `. ${lf} ${lf === 1 ? "is" : "are"} left over` : ""}.`] : ["Dãy xen kẽ đã dùng hết cả hai loại.", "The alternating row used them all."], { ...o(mk(m, e, 0), e ? [bb ? 0 : 2 * m] : null), lines: [2] }); push(2, z ? [`Chèn cả ${z} khối AB`, `Insert all ${z} AB block${es(z)}`] : ["Không có khối AB", "There are no AB blocks"], z ? [bb ? "Đặt ngay <b>sau khối BB đầu tiên</b>, không phá gì cả." : "Đặt ở <b>đầu, trước khối AA</b>, không phá gì cả.", bb ? "Right <b>after the first BB</b>; nothing breaks." : "At the <b>front, before AA</b>; nothing breaks."] : ["Giữ nguyên dãy.", "The row stays."], { ...o(F, z ? Array.from({ length: z }, (_, i) => i + (bb ? 1 : 0)) : null), lines: [1, 2] }); } else push(2, ["Cộng theo công thức", "Use the formula"], [`2 × ${m}${e ? " + 1" : ""} + ${z} = <b>${cnt}</b> khối.`, `2 × ${m}${e ? " + 1" : ""} + ${z} = <b>${cnt}</b> blocks.`], { lines: [2] });
    end([`2 × ${num(cnt)} = <b>${num(answer)}</b>.`, `2 × ${numE(cnt)} = <b>${numE(answer)}</b>.`], ["Chỉ một công thức: <b>O(1)</b>.", "Just a formula: <b>O(1)</b>."], ["Hỏi <b>cái gì được đứng sau cái gì</b>: nhiều khi ra luôn công thức.", "Ask <b>what may follow what</b>: often a formula falls out."], { ...o(F, null), lines: [3] });
    return { answer, steps, x, y0: y, z, sm, answer };
  },

  draw(st, g, { x, y0, z, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const CL = { AA: "g0", BB: "g1", AB: "g3" }, L = st.L || [], used = (k) => L.filter((v) => v === k).length;
    chips("k", [["AA", x], ["BB", y0], ["AB", z]].map(([k, c]) => (st.L ? `${k}: ${used(k)} / ${c}` : `${k} × ${c}`)), (_, i) => ["g0", "g1", "g3"][i], { size: 14, h: 28 });
    if (st.rule) { const Q = [["AA", ["BB"]], ["BB", ["AA", "AB"]], ["AB", ["AA", "AB"]]]; Q.forEach(([a, T], r) => { const yy = y + 18 + r * 36; g.box("f" + a, W / 2 - 70, yy, 44, 28, { t: a, size: 14, bold: true, ...look(CL[a] + "!") }); g.line("l" + a, W / 2 - 44, yy, W / 2 - 14, yy, { c: "soft", w: 2.4, arrow: true }); T.forEach((b, i) => g.box(`t${a}${b}`, W / 2 + 12 + i * 52, yy, 44, 28, { t: b, size: 14, bold: true, ...look(CL[b]) })); }); y += 112; }
    if (st.L) { if (!sm) note("b", ["(dãy quá dài để vẽ)", "(row too long to draw)"]); else { const per = 7, u = Math.min(46, (W - 10) / per), rows = Math.ceil(L.length / per); y += 6; L.forEach((k, i) => { const r = Math.floor(i / per), c = i % per, n = Math.min(per, L.length - r * per); g.box("b" + i, W / 2 + (c + 0.5 - n / 2) * u, y + 18 + r * 40, u - 4, 32, { t: k, size: 15, bold: true, ...look(CL[k] + (st.nw && st.nw.includes(i) ? "!" : "")) }); }); y += rows * 40 + 4; } }
    if (st.done) ans([`dài ${answer}`, `length ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
