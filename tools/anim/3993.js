const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3993, Maximum Value of an Alternating Sequence. Climb by the full m on every rise and give back only 1 on every fall, starting with a rise, and the peak after the last rise is a one-line formula. Viewers play, pause, step or scrub, switch language, change speed and try random n, s and m.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [7, 3, 4] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [4, 3, 5] },
    ex1: { name: ["Mỗi bước chỉ 1", "Steps of just 1"], input: [5, 1, 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, 9), r(1, 20), r(1, 8)];
  },
  code: [
    ["nếu n == 1:   return s", "if n == 1:   return s"],
    ["lên = ⌊n / 2⌋        (số bước đi lên)", "ups = ⌊n / 2⌋        (number of rises)"],
    ["xuống = lên − 1      (xen giữa các bước lên)", "downs = ups − 1      (between the rises)"],
    ["return s + lên · m − xuống", "return s + ups · m − downs"],
  ],

  record([n, s, m]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const u = n >> 1, answer = n === 1 ? s : s + u * m - (u - 1), N = Math.min(n, 10), up = [s], dn = [s]; for (let i = 1; i < N; i++) { up.push(up[i - 1] + (i % 2 ? m : -1)); dn.push(dn[i - 1] + (i % 2 ? -1 : m)); } const bestDn = n > 2 ? s + ((n - 1) >> 1) * (m - 1) : s, peak = up.lastIndexOf(Math.max(...up)), ud = n - 1 >> 1, big = Array.from({ length: N }, (_, i) => up[0] + (i % 2 ? m : 0));
    push(0, ["Dãy lên xuống luân phiên", "A sequence that goes up and down"], [`Có ${num(n)} số, bắt đầu từ <b>${num(s)}</b>. Mỗi bước đổi từ 1 đến ${num(m)}, lên rồi xuống hoặc xuống rồi lên.`, `There ${n === 1 ? "is 1 number" : `are ${numE(n)} numbers`}, starting at <b>${numE(s)}</b>. Each step changes by 1 to ${numE(m)}, alternating up and down.`], { P: n > 1 ? "big" : "up" });
    push(0, ["Leo cao nhất tới đâu?", "How high can it climb?"], [`Giá trị lớn nhất có thể có là <b>${num(answer)}</b>.`, `The largest value possible is <b>${numE(answer)}</b>.`], { P: "up", peak: n <= 10 });
    push(1, ["Thử mọi dãy?", "Try every sequence?"], ["n có thể tới <b>một tỉ</b>. Chỉ viết một dãy ra thôi cũng đã quá lâu.", "n can be <b>one billion</b>. Even writing out one sequence takes too long."], {});
    push(1, ["Lên hết cỡ thì xuống cũng hết cỡ?", "Rise by m, fall by m?"], m > 1 ? [`Vậy thì cứ quay về ${num(s)}, chỉ tới được ${num(s + (n > 1 ? m : 0))}. Bước xuống <b>chỉ cần mất 1</b>.`, `Then we keep returning to ${numE(s)} and reach only ${numE(s + (n > 1 ? m : 0))}. A fall <b>only needs to cost 1</b>.`] : ["Với m = 1 thì lên 1 xuống 1, không có cách nào khác. Khi m lớn hơn, bước xuống <b>chỉ cần mất 1</b>.", "With m = 1 there is no other way than up 1, down 1. For larger m, a fall <b>only needs to cost 1</b>."], { P: "big", bad: m > 1 });
    if (n > 1) { push(2, ["Lên hết cỡ, xuống ít nhất", "Rise fully, fall least"], [`Mỗi bước lên <b>+${num(m)}</b>, mỗi bước xuống <b>−1</b>. Cứ một cặp lên xuống thì lãi ${num(m - 1)}.`, `Every rise is <b>+${numE(m)}</b>, every fall is <b>−1</b>. Each pair gains ${numE(m - 1)}.`], { P: "up", lines: [1, 2] });
      push(2, ["Bắt đầu bằng bước lên", "Start with a rise"], [`Bắt đầu xuống thì cao nhất chỉ ${num(Math.max(s, bestDn))}. Bắt đầu lên thì có <b>${num(u)}</b> bước lên, không bao giờ ít hơn.`, `Starting with a fall peaks at ${numE(Math.max(s, bestDn))}. Starting with a rise gives <b>${numE(u)}</b> rise${es(u)}, never fewer.`], { P: "both", lines: [1] });
      for (let i = 1; i <= Math.min(peak, 9); i++) push(2, i % 2 ? [`Bước ${i}: lên ${num(up[i])}`, `Step ${i}: up to ${numE(up[i])}`] : [`Bước ${i}: xuống ${num(up[i])}`, `Step ${i}: down to ${numE(up[i])}`], i % 2 ? [`${num(up[i - 1])} + ${num(m)} = <b>${num(up[i])}</b>.`, `${numE(up[i - 1])} + ${numE(m)} = <b>${numE(up[i])}</b>.`] : [`Bắt buộc phải xuống, nhưng chỉ mất 1: ${num(up[i - 1])} − 1 = <b>${num(up[i])}</b>.`, `It has to go down, but only by 1: ${numE(up[i - 1])} − 1 = <b>${numE(up[i])}</b>.`], { P: "up", upto: i, lines: i % 2 ? [1] : [2] });
      push(2, ["Gộp thành một công thức", "Fold it into one formula"], [`${num(u)} bước lên, ${num(u - 1)} bước xuống xen giữa: ${num(s)} + ${num(u)} × ${num(m)} − ${num(u - 1)} = <b>${num(answer)}</b>.`, `${numE(u)} rise${es(u)}, ${numE(u - 1)} fall${es(u - 1)} in between: ${numE(s)} + ${numE(u)} × ${numE(m)} − ${numE(u - 1)} = <b>${numE(answer)}</b>.`], { P: "up", peak: n <= 10, f: true, lines: [3] }); }
    else push(2, ["Chỉ có một số", "Only one number"], [`Không có bước nào, nên lớn nhất chính là <b>${num(s)}</b>.`, `There is no step at all, so the largest is <b>${numE(s)}</b>.`], { P: "up", lines: [0] });
    end([`Lớn nhất là <b>${num(answer)}</b>.`, `The largest is <b>${numE(answer)}</b>.`], ["Vài phép tính, dù n là một tỉ: <b>O(1)</b>.", "A few operations even when n is a billion: <b>O(1)</b>."], ["Làm từng bước <b>có lợi nhất trong mức cho phép</b>, rồi đếm số bước thay vì đi từng bước.", "Make each step <b>as good as the rules allow</b>, then count steps instead of walking them."], { P: "up", peak: n <= 10, f: n > 1, lines: [n > 1 ? 3 : 0] });
    return { answer, steps, n, s, m, up, dn, big, u, peak };
  },

  draw(st, g, { n, s, m, up, dn, big, u, peak, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    chips("h", [`n = ${n}`, `s = ${s}`, `m = ${m}`], () => "g0", { size: 14 });
    const all = [...up, ...dn, ...big], lo = Math.min(...all), hi = Math.max(...all), H = 130, top = y + 16, N = up.length, c = Math.min(46, (W - 44) / Math.max(1, N - 1)), X = (i) => W / 2 + (i - (N - 1) / 2) * c, Y = (v) => top + (hi === lo ? H / 2 : (hi - v) / (hi - lo) * H);
    const path = (k, L, col, dim) => { const lim = st.upto ?? N - 1; L.forEach((v, i) => { if (i && i <= lim) g.line(k + "l" + i, X(i - 1), Y(L[i - 1]), X(i), Y(v), { c: col, w: 3, dash: dim }); }); L.forEach((v, i) => { if (i > lim) return; const on = i === st.upto || (st.peak && k === "u" && i === peak); g.box(k + "p" + i, X(i), Y(v), Math.max(26, String(v).length * 8 + 10), 23, { t: v, size: 14, bold: true, r: 11, c: on ? "g2" : col, ink: "ink", fill: "tint", on }); }); };
    if (st.P === "up") path("u", up, "g0"); if (st.P === "big") path("b", big, st.bad ? "red" : "g0"); if (st.P === "both" && N < 3) path("u", up, "g0");
    if (st.P === "both" && N > 2) { path("u", up, "g0"); dn.forEach((v, i) => { if (i) g.line("dl" + i, X(i - 1), Y(dn[i - 1]), X(i), Y(v), { c: "red", w: 2, dash: true }); }); }
    y = top + H + 20; if (st.P === "both" && N > 2) note("bn", ["xanh: lên trước; đỏ nét đứt: xuống trước", "blue: up first; dashed red: down first"], { size: 13 }); if (st.P && n > N) note("mn", [`mới vẽ ${N} số đầu`, `only the first ${N} are drawn`], { size: 13 });
    if (st.f) chips("f", [`${s} + ${u} × ${m} − ${u - 1}`], () => "g1"); if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
