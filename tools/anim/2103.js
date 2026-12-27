const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2103, Rings and Rods. Only which colours a rod has matters, not how many rings, so each rod keeps three bits, every ring switches one on, and rods with all three bits on are counted. Viewers play, pause, step or scrub, switch language, change speed and try random strings of 5 to 9 rings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["R3G3R5R3B5G5R8"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["B0B6G0R6R0R6G9"] },
    ex1: { name: ["Mỗi cột một vòng", "One ring per rod"], input: ["R1G2B3"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(5, 9), p = [r(0, 4), r(5, 9)]; return [arr(n, () => "RGB"[r(0, 2)] + p[r(0, 1)]).join("")];
  },
  code: [
    "bit = {\"R\": 1, \"G\": 2, \"B\": 4}",
    "masks = [0] * 10",
    "for i in range(0, len(rings), 2):",
    "    rod = int(rings[i + 1])",
    "    masks[rod] |= bit[rings[i]]",
    "return sum(1 for m in masks if m == 7)",
  ],

  record([s]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const bit = { R: 1, G: 2, B: 4 }, vi = { R: "đỏ", G: "xanh lá", B: "xanh dương" }, en = { R: "red", G: "green", B: "blue" }, P = s.match(/../g), n = P.length, m = Array(10).fill(0), S = [];
    P.forEach((p, i) => { const c = p[0], d = +p[1], old = m[d]; m[d] |= bit[c]; S.push({ i, c, d, old, now: m[d], m: [...m] }); });
    const answer = m.filter((v) => v === 7).length, sets = Array.from({ length: 10 }, (_, d) => new Set(P.filter((p) => +p[1] === d).map((p) => p[0])).size), cnt = Array.from({ length: 10 }, (_, d) => P.filter((p) => +p[1] === d).length);
    if (answer !== sets.filter((v) => v === 3).length) throw new Error("recorded run differs from sets");
    const three = cnt.filter((v) => v >= 3).length, lure = cnt.findIndex((v, d) => v >= 3 && sets[d] < 3), zero = Array(10).fill(0), full = m.flatMap((v, d) => (v === 7 ? [d] : [])), good = full.length === 10 ? "0–9" : full.join(", ");
    push(0, ["Cột nào có đủ ba màu?", "Which rods have all three colours?"], ["Cứ hai ký tự là một vòng: <b>màu</b> (R đỏ, G xanh lá, B xanh dương) rồi tới <b>số cột</b> từ 0 đến 9.", "Every two characters are one ring: its <b>colour</b> (R red, G green, B blue), then its <b>rod</b>, 0 to 9."], { c: 0 });
    push(0, answer ? [`${answer} cột đủ màu`, `${answer} rod${es(answer)} with all three`] : ["Không cột nào đủ màu: 0", "No rod has all three: 0"], answer ? [`Cột <b>${good}</b> có cả R, G và B.`, `Rod${es(answer)} <b>${good}</b> ${answer === 1 ? "has" : "have"} R, G and B.`] : ["Cột nào cũng thiếu ít nhất một màu.", "Every rod misses at least one colour."], { c: n, win: true });
    push(1, lure >= 0 ? ["Đếm cột có từ 3 vòng trở lên?", "Count the rods with 3 rings or more?"] : ["Đếm số vòng thôi thì chưa đủ", "Counting rings is not enough"], lure >= 0 ? [`Cách đó ra ${three}. Nhưng cột ${lure} có ${cnt[lure]} vòng mà chỉ ${sets[lure]} màu: <b>vòng trùng màu</b> không thêm được gì.`, `That gives ${three}. But rod ${lure} has ${cnt[lure]} rings in only ${sets[lure]} colour${es(sets[lure])}: a <b>repeated colour</b> adds nothing.`] : ["Ba vòng trên một cột có thể <b>trùng màu</b>. Số vòng không nói lên số màu.", "Three rings on one rod may <b>repeat a colour</b>. The number of rings does not tell the number of colours."], { c: n, lure });
    push(1, ["Mỗi màu một bit", "One bit per colour"], ["Chỉ cần nhớ màu nào <b>đã có mặt</b>: R = 1, G = 2, B = 4. Cộng đủ ba bit là <b>7</b>. Gặp lại màu cũ thì phép OR không đổi gì.", "Only remember which colours <b>are there</b>: R = 1, G = 2, B = 4. All three bits make <b>7</b>. Meeting a colour again changes nothing under OR."], { c: 0 });
    push(2, ["Mười cột, mặt nạ đều bằng 0", "Ten rods, every mask is 0"], ["Chưa thả vòng nào. Số dưới mỗi cột là <b>mặt nạ</b> màu của nó.", "No ring yet. The number under each rod is its colour <b>mask</b>."], { c: 0, m: zero, lines: [0, 1] });
    S.forEach((q) => push(2, [`${q.c}${q.d}: vòng ${vi[q.c]} vào cột ${q.d}`, `${q.c}${q.d}: a ${en[q.c]} ring on rod ${q.d}`], q.now === q.old ? [`${q.old} OR ${bit[q.c]} = <b>${q.now}</b>: màu này đã có, mặt nạ không đổi.`, `${q.old} OR ${bit[q.c]} = <b>${q.now}</b>: this colour was there already, so the mask stays.`] : [`${q.old} OR ${bit[q.c]} = <b>${q.now}</b>${q.now === 7 ? ": đủ ba màu!" : "."}`, `${q.old} OR ${bit[q.c]} = <b>${q.now}</b>${q.now === 7 ? ": all three colours!" : "."}`], { c: q.i + 1, i: q.i, d: q.d, m: q.m, lines: [2, 3, 4] }));
    push(2, ["Đếm các mặt nạ bằng 7", "Count the masks equal to 7"], answer ? [`Có <b>${answer}</b> cột: ${good}.`, `There ${answer === 1 ? "is" : "are"} <b>${answer}</b>: rod${es(answer)} ${good}.`] : ["Không có mặt nạ nào bằng 7.", "No mask equals 7."], { c: n, m: [...m], win: true, lines: [5] });
    end([`Số cột đủ ba màu: <b>${answer}</b>.`, `Rods with all three colours: <b>${answer}</b>.`], ["Mỗi vòng một phép OR: <b>O(n)</b>. Mười mặt nạ: bộ nhớ O(1).", "One OR per ring: <b>O(n)</b>. Ten masks: O(1) memory."], ["Chỉ cần biết <b>có hay không</b> của một nhóm nhỏ thì gói cả nhóm vào <b>vài bit</b> của một số.", "When a small group only needs <b>there or not there</b>, pack it into <b>a few bits</b> of one number."], { c: n, m: [...m], win: true, lines: [5] });
    return { answer, steps, P, m, tall: Math.max(...cnt) };
  },

  draw(st, g, { P, m, tall, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const col = { R: "red", G: "g2", B: "g0" }, k = P.length;
    chips("p", P, (v, i) => (i === st.i ? "g1#" : i < st.c && !st.done && !st.win ? "line" : "g0"), { size: 14, h: 26, min: 34 });
    y += 8;
    const c = Math.min(46, (W - 8) / 10), X = (d) => W / 2 + (d - 4.5) * c, rh = 21, base = y + tall * rh + 14, up = Array(10).fill(0);
    for (let d = 0; d < 10; d++) g.line("rod" + d, X(d), base - tall * rh - 10, X(d), base, { c: d === st.d ? "g1" : "line", w: 3, layer: 0 });
    g.line("floor0", X(0) - c / 2, base, X(9) + c / 2, base, { c: "soft", w: 2 });
    P.slice(0, st.c).forEach((p, i) => { const d = +p[1], h = up[d]++; g.box("r" + i, X(d), base - 11 - h * rh, c - 5, 18, { t: p[0], size: 13, bold: true, r: 8, c: col[p[0]], fill: "tint", ink: "ink", on: i === st.i, from: [X(d), base - tall * rh - 8] }); });
    for (let d = 0; d < 10; d++) { const win = st.win && m[d] === 7; g.box("n" + d, X(d), base + 16, c - 5, 24, { t: d, size: 14, bold: true, r: 5, c: win ? "g2" : st.lure === d ? "red" : d === st.d ? "g1" : "line", fill: win || st.lure === d || d === st.d ? "solid" : "pane", ink: win || st.lure === d || d === st.d ? undefined : "ink" }); if (st.m) g.text("m" + d, X(d), base + 42, st.m[d], { size: 15, bold: true, c: st.m[d] === 7 ? "g2" : st.m[d] ? "ink" : "soft" }); }
    y = base + (st.m ? 54 : 32);
    note("cap", st.m ? ["hàng trên: số cột, hàng dưới: mặt nạ", "upper row: rod, lower row: mask"] : ["số cột", "rod number"], { size: 13 });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
