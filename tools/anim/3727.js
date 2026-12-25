const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3727, Maximum Alternating Sum of Squares. The order only decides which squares are added and which are subtracted, and how many of each is fixed. So subtract the smallest half and add the rest. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[-5, 2, 3, -4, 1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3]] },
    ex1: { name: ["Trừ hết cho nhau", "All cancels out"], input: [[-4, 4]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 8), () => r(-6, 6))];
  },
  code: [
    ["bp = các bình phương,  sắp tăng dần", "sq = all squares,  in increasing order"],
    ["trừ = ⌊n / 2⌋   (số ô mang dấu trừ)", "minus = ⌊n / 2⌋   (how many places are subtracted)"],
    ["return tổng các bp từ vị trí trừ trở đi  −  tổng các bp trước đó", "return sum of sq from place minus on  −  sum of sq before it"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, al = (o) => o.reduce((s, i, q) => s + (q % 2 ? -1 : 1) * A[i] * A[i], 0), id = A.map((_, i) => i), so = [...id].sort((x, y) => A[x] * A[x] - A[y] * A[y]), h = Math.floor(n / 2), lo = so.slice(0, h), hi = so.slice(h), best = []; for (let i = 0; i < n; i++) best.push(i % 2 ? lo[(i - 1) / 2] : hi[i / 2]); const answer = al(best), o0 = al(id), m = (v) => num(v).replace("-", "−"), e = (v) => numE(v).replace("-", "−"), ps = hi.reduce((s, i) => s + A[i] * A[i], 0), ms = lo.reduce((s, i) => s + A[i] * A[i], 0); let sw = null; if (n < 30) for (let p = 0; p < n; p += 2) for (let q = 1; q < n; q += 2) { const g = A[q] * A[q] - A[id[p]] * A[id[p]]; if (g > 0 && (!sw || g > sw[2])) sw = [p, q, g]; } const o1 = [...id]; if (sw) [o1[sw[0]], o1[sw[1]]] = [sw[1], sw[0]];
    push(0, ["Bình phương rồi cộng, trừ xen kẽ", "Square, then add and subtract in turn"], [`Thứ tự đang có cho điểm <b>${m(o0)}</b>. Được <b>xếp lại tùy ý</b> để điểm lớn nhất.`, `The given order scores <b>${e(o0)}</b>. You may <b>reorder freely</b> to maximize it.`], { o: id });
    push(0, [`Điểm lớn nhất: ${m(answer)}`, `The best score: ${e(answer)}`], ["Một cách xếp đạt được điểm này.", "One order that reaches it."], { o: best });
    push(1, ["Thử mọi thứ tự?", "Try every order?"], ["Có <b>n!</b> thứ tự. Riêng 20 phần tử đã hơn 2 tỉ tỉ.", "There are <b>n!</b> orders; 20 elements already give over 2 quintillion."], { o: id });
    push(1, ["Số âm nên đặt ở đâu?", "Where should negatives go?"], ["Không quan trọng: bình phương xong thì <b>dấu biến mất</b>. Chỉ còn độ lớn.", "It does not matter: squaring <b>removes the sign</b>. Only the size stays."], { o: id });
    push(2, ["Chỉ có ô cộng và ô trừ", "Only plus places and minus places"], [`Luôn có <b>${n - h}</b> ô cộng và <b>${h}</b> ô trừ. Đổi chỗ trong cùng một loại không thay đổi gì.`, `There are always <b>${n - h}</b> plus place${es(n - h)} and <b>${h}</b> minus place${es(h)}. Swaps within one kind change nothing.`], { o: id, lines: [1] });
    if (sw) push(2, ["Bình phương lớn ở ô trừ là phí", "A big square on a minus is a waste"], [`Đổi ${m(A[sw[0]])} và ${m(A[sw[1]])}: điểm tăng 2 · (${A[sw[1]] ** 2} − ${A[sw[0]] ** 2}) = <b>${2 * sw[2]}</b>.`, `Swap ${e(A[sw[0]])} and ${e(A[sw[1]])}: the score grows by 2 · (${A[sw[1]] ** 2} − ${A[sw[0]] ** 2}) = <b>${2 * sw[2]}</b>.`], { o: o1, hl: [sw[0], sw[1]], lines: [] });
    else push(2, ["Không cần đổi chỗ ở đây", "Nothing to swap here"], ["Mỗi ô cộng đã có bình phương <b>lớn hơn hoặc bằng</b> mọi ô trừ.", "Every plus place already holds a square <b>at least as large</b> as any minus place."], { o: id, lines: [] });
    push(2, ["Sắp theo bình phương", "Sort by square"], [`<b>${so.slice(0, 9).map((i) => A[i] * A[i]).join(", ")}${n > 9 ? ", …" : ""}</b>`, `<b>${so.slice(0, 9).map((i) => A[i] * A[i]).join(", ")}${n > 9 ? ", …" : ""}</b>`], { o: so, srt: -1, lines: [0] });
    push(2, [`${h} bình phương nhỏ nhất mang dấu trừ`, `The ${h} smallest get the minus`], h ? [`Tổng bị trừ: <b>${num(ms)}</b>.`, `Subtracted in all: <b>${numE(ms)}</b>.`] : ["Chỉ có một phần tử nên <b>không trừ gì</b>.", "With one element <b>nothing is subtracted</b>."], { o: so, srt: h, lines: [1] });
    push(2, ["Phần còn lại mang dấu cộng", "The rest get the plus"], [`Tổng được cộng: ${num(ps)}. Điểm: ${num(ps)} − ${num(ms)} = <b>${m(answer)}</b>.`, `Added in all: ${numE(ps)}. Score: ${numE(ps)} − ${numE(ms)} = <b>${e(answer)}</b>.`], { o: so, srt: n, h, lines: [2] });
    push(2, ["Xếp xen kẽ lại là xong", "Interleave them and done"], ["Lần lượt lấy một số từ nhóm cộng, một số từ nhóm trừ.", "Take one from the plus group, one from the minus group, in turn."], { o: best, lines: [2] });
    end([`Điểm lớn nhất là <b>${m(answer)}</b>.`, `The best score is <b>${e(answer)}</b>.`], ["Chỉ cần sắp xếp: <b>O(n log n)</b>.", "Just a sort: <b>O(n log n)</b>."], ["Được xếp lại tùy ý? Hỏi xem <b>thứ tự ảnh hưởng cái gì</b>, thường chỉ là chia nhóm.", "Free to reorder? Ask <b>what the order really decides</b>; often just a split."], { o: best, lines: [2] });
    return { answer, steps, A, n, half: h, mx: Math.max(1, ...A.map(Math.abs)) };
  },

  draw(st, g, { A, n, half, mx, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const M = (v) => String(v).replace("-", "−"), sum = A.reduce((s, v) => s + Math.max(0.12 * mx, Math.abs(v)), 0), u = Math.min(9, (W - 8 - n * 26) / sum > 0 ? (W - 12) / (sum + n * mx * 0.02) : 9, 52 / mx), wd = st.o.map((i) => Math.max(27, Math.abs(A[i]) * u * 1.0 + 4)), tot = wd.reduce((a, b) => a + b + 4, -4), sc = Math.min(1, (W - 6) / tot), base = y + 62; let x = W / 2 - (tot * sc) / 2;
    st.o.forEach((i, q) => { const w = wd[q] * sc, sd = Math.min(w, Math.max(4, Math.abs(A[i]) * u * sc)), cx = x + w / 2, plus = st.srt == null ? q % 2 === 0 : st.srt < 0 ? null : st.srt === n ? q >= half : q < st.srt ? false : null; g.box("s" + i, cx, base - sd / 2, sd, sd, { r: 3, ...look((plus === null ? "g0" : plus ? "g2" : "red") + (st.hl && st.hl.includes(i) ? "!" : "")) }); g.text("v" + i, cx, base + 14, M(A[i]), { size: 15, bold: true, c: "ink" }); g.text("q" + i, cx, base + 33, plus === null ? A[i] * A[i] : (plus ? "+" : "−") + A[i] * A[i], { size: 14, bold: plus !== null, c: plus === null ? undefined : plus ? "g2" : "red" }); x += w + 4 * sc; }); y = base + 46;
    note("n", ["diện tích hình vuông = bình phương; xanh lá: cộng, đỏ: trừ", "area = the square; green: added, red: subtracted"], { size: 13 }); if (st.srt == null && !st.done) { const s = st.o.reduce((a, i, q) => a + (q % 2 ? -1 : 1) * A[i] * A[i], 0); chips("c", [[`điểm = ${M(s)}`, `score = ${M(s)}`]], () => (s === answer ? "g2" : "g3")); } if (st.done) ans([`điểm ${M(answer)}`, `score ${M(answer)}`]);
    g.text("floor", 0, y, "");
  },
};
