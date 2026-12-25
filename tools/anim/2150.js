const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2150, Find All Lonely Numbers in the Array. Positions do not matter, only which values exist and how often. One table of counts answers all three questions about a value at once. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[8, 2, 4, 11, 7, 4]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[10, 6, 5, 8]] },
    ex1: { name: ["Không ai cô đơn", "Nobody is lonely"], input: [[1, 2, 3, 4]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 9), () => r(0, 12))];
  },
  code: [
    ["đếm = số lần xuất hiện của mỗi giá trị", "count = how often each value appears"],
    ["với mỗi giá trị x:", "for each value x:"],
    ["    đếm[x] = 1,   không có x − 1,   không có x + 1:     x cô đơn", "    count[x] = 1,   no x − 1,   no x + 1:     x is lonely"],
    ["trả về các số cô đơn", "return the lonely numbers"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const C = new Map(); A.forEach((v) => C.set(v, (C.get(v) || 0) + 1)); const ks = [...C.keys()], lon = (x) => C.get(x) === 1 && !C.has(x - 1) && !C.has(x + 1), answer = ks.filter(lon), lo = Math.min(...A) - 1, hi = Math.max(...A) + 1, sm = hi - lo <= 14 && Math.max(...C.values()) <= 4, once = ks.filter((x) => C.get(x) === 1).length, V = [], ls = answer.slice(0, 8).join(", ") || ["không có", "none"], lv = typeof ls === "string" ? [ls, ls] : ls;
    push(0, ["Số nào đang cô đơn?", "Which numbers are lonely?"], ["x cô đơn khi nó có mặt <b>đúng một lần</b>, và cả <b>x − 1</b> lẫn <b>x + 1</b> đều vắng mặt.", "x is lonely if it appears <b>exactly once</b> and both <b>x − 1</b> and <b>x + 1</b> are absent."], { raw: true });
    push(0, [`Cô đơn: ${lv[0]}`, `Lonely: ${lv[1]}`], ["Hai bên của chúng đều trống.", "Both sides of them are empty."], { D: ks });
    push(1, ["Chỉ cần có mặt một lần?", "Is appearing once enough?"], once > answer.length ? [`Có ${num(once)} số như vậy, nhưng chỉ ${num(answer.length)} số cô đơn. Phải xem cả <b>hai hàng xóm</b>.`, `There are ${numE(once)} such numbers, but only ${numE(answer.length)} lonely. Check <b>both neighbours</b> too.`] : ["Lần này đủ, nhưng nếu có <b>hàng xóm</b> kề bên thì không tính.", "Enough here, but a <b>neighbour</b> right beside would rule it out."], { raw: true });
    push(2, ["Đếm một lần, hỏi thoải mái", "Count once, ask freely"], ["Quét mảng cho mỗi số thì O(n²). Lập <b>bảng đếm</b> rồi, mỗi câu hỏi trả lời tức thì.", "Scanning the array per number is O(n²). With a <b>table of counts</b> every question is instant."], { D: [], lines: [0] });
    if (sm) ks.forEach((x) => { V.push(x); const c = C.get(x), a = C.has(x - 1), b = C.has(x + 1), ok = lon(x); push(2, ok ? [`${x}: cô đơn`, `${x}: lonely`] : [`${x}: không`, `${x}: no`], c > 1 ? [`Có mặt ${c} lần.`, `It appears ${c} times.`] : a || b ? [`Có hàng xóm ${a ? x - 1 : x + 1}.`, `Its neighbour ${a ? x - 1 : x + 1} is there.`] : [`Một lần, không có ${x - 1} và ${x + 1}.`, `Once, with neither ${x - 1} nor ${x + 1}.`], { D: [...V], x, lines: [1, 2] }); }); else push(2, ["Xét từng giá trị", "Check each value"], ["Ba lần tra bảng cho mỗi giá trị.", "Three lookups per value."], { lines: [1, 2] });
    end([`Các số cô đơn: <b>${lv[0]}</b>.`, `The lonely numbers: <b>${lv[1]}</b>.`], ["Đếm rồi tra bảng: <b>O(n)</b>.", "Count, then look up: <b>O(n)</b>."], ["Chỉ hỏi “có không, mấy lần”? <b>Bảng đếm</b>.", "Only asking “is it there, how often”? <b>A table of counts</b>."], { D: ks, lines: [3] });
    return { answer, steps, A: sm ? A : [], C0: sm ? [...C] : [], lo, hi, sm, lv, answer };
  },

  draw(st, g, { A, C0, lo, hi, sm, lv, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(giá trị cách nhau quá xa để vẽ)", "(values too far apart to draw)"]); else { chips("a", A.map(String), (_, i) => (st.x === A[i] ? "g1!" : "g0"), { size: 16, h: 31, min: 34 }); if (!st.raw) { const M1 = new Map(C0), m = hi - lo + 1, s = Math.min(34, (W - 8) / m), X = (v) => W / 2 + (v - lo - (m - 1) / 2) * s, mc = Math.max(...M1.values()), yb = y + 14 + mc * 28; g.line("ax", X(lo) - s / 2, yb, X(hi) + s / 2, yb, { c: "soft", w: 1.8 }); for (let v = lo; v <= hi; v++) { const c = M1.get(v) || 0, cur = st.x === v, nb = st.x != null && Math.abs(st.x - v) === 1, dn = st.D.includes(v), ok = dn && answer.includes(v); for (let z = 0; z < c; z++) g.box(`d${v}_${z}`, X(v), yb - 14 - z * 28, Math.min(24, s - 4), 23, { t: "", r: 6, c: ok ? "g2" : cur || nb ? (nb || c > 1 ? "red" : "g1") : dn ? "soft" : "g0", fill: ok || cur || nb ? "solid" : dn ? "pane" : "tint" }); if (nb && !c) g.box("e" + v, X(v), yb - 14, Math.min(24, s - 4), 23, { t: "", r: 6, c: "g2", fill: "none", dash: true }); g.text("x" + v, X(v), yb + 13, v < 0 ? "" : String(v), { size: 13, bold: cur, c: cur ? "ink" : "soft" }); } y = yb + 28; note("lg", ["xanh lá: cô đơn, xám: bị loại", "green: lonely, grey: ruled out"], { size: 12.5, c: "soft" }); } }
    if (st.done) ans(lv);
    g.text("floor", 0, y, "");
  },
};
