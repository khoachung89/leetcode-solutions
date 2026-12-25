const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2856, Minimum Array Length After Pair Removals. Only the most frequent value can block the removals. If it fills more than half, each other number takes one copy away and the rest stay; if not, joining each number with the one half an array further always works. Viewers play, pause, step or scrub, switch language, change speed and try random short sorted arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 3, 4, 4, 4, 4, 4, 6]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 1, 2, 2, 3, 3]] },
    ex1: { name: ["Lẻ phần tử, không ai quá nửa", "Odd length, no majority"], input: [[1, 2, 2, 5, 5, 6, 8]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 10), () => r(1, r(0, 1) ? 3 : 6)).sort((a, b) => a - b)];
  },
  code: [
    ["m = số lần của giá trị hay gặp nhất", "m = count of the most frequent value"],
    ["2m > n:   trả về 2m − n          (mỗi số khác lấy đi một bản)", "2m > n:   return 2m − n          (each other number removes one copy)"],
    ["nếu không:   trả về n mod 2          (ghép i với i + n/2)", "otherwise:   return n mod 2          (join i with i + n/2)"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, H = new Map(); for (const v of A) H.set(v, (H.get(v) || 0) + 1); let m = 0, w = A[0]; for (const [v, c] of H) if (c > m) { m = c; w = v; } const big = 2 * m > n, answer = big ? 2 * m - n : n % 2, sm = n <= 12, Q = [], h = Math.floor(n / 2); if (sm) { if (big) { const I = [], O = []; A.forEach((v, i) => (v === w ? I : O).push(i)); const Lf = O.filter((i) => i < I[0]), Rg = O.filter((i) => i > I[0]); Lf.reverse().forEach((o, q) => Q.push([o, I[q]])); Rg.forEach((o, q) => Q.push([I[I.length - 1 - q], o])); } else for (let i = 0; i < h; i++) Q.push([i, i + h]); }
    push(0, ["Xóa từng cặp số khác nhau", "Remove pairs of different numbers"], ["Mỗi lần xóa hai số <b>khác nhau</b>. Mảng ngắn nhất còn lại mấy số?", "Each time remove two <b>different</b> numbers. How short can the array get?"], {});
    push(0, [`Còn lại ${num(answer)} số`, `${numE(answer)} number${es(answer)} left`], [`Số ${num(w)} xuất hiện nhiều nhất: <b>${num(m)}</b> lần trong ${num(n)}.`, `${numE(w)} is the most frequent: <b>${numE(m)}</b> of ${numE(n)}.`], { w: true });
    push(1, ["Cứ xóa hai số khác nhau đầu tiên?", "Just remove the first two that differ?"], ["Có thể dùng hết các số lẻ loi quá sớm, để lại nhiều số <b>giống nhau</b>.", "It may use up the rare numbers too early and leave many <b>equal</b> ones."], {});
    push(2, ["Chỉ số hay gặp nhất cản được ta", "Only the most frequent value blocks"], big ? [`${num(m)} > ${num(n)} / 2: nó chiếm <b>quá nửa</b>. Mỗi số khác chỉ kéo đi được một bản.`, `${numE(m)} > ${numE(n)} / 2: it holds <b>more than half</b>. Each other number takes just one copy away.`] : [`${num(m)} ≤ ${num(n)} / 2: không ai quá nửa. Ghép vị trí i với <b>i + ${num(h)}</b> thì hai số luôn khác nhau.`, `${numE(m)} ≤ ${numE(n)} / 2: no majority. Joining place i with <b>i + ${numE(h)}</b> always gives different numbers.`], { w: true, lines: big ? [0, 1] : [0, 2] });
    Q.forEach((q, i) => push(2, [`Xóa ${A[q[0]]} và ${A[q[1]]}`, `Remove ${A[q[0]]} and ${A[q[1]]}`], [`Còn <b>${n - 2 * i - 2}</b> số.`, `<b>${n - 2 * i - 2}</b> number${es(n - 2 * i - 2)} left.`], { w: big, q: i + 1, lines: big ? [1] : [2] })); if (!Q.length) push(2, sm ? ["Không xóa được cặp nào", "No pair can be removed"] : ["Ghép đôi đến khi hết cách", "Pair up until nothing is left"], sm ? ["Mọi số đều <b>giống nhau</b>.", "All numbers are <b>equal</b>."] : ["Chỉ cần đếm, không cần mô phỏng.", "Counting is enough, no simulation."], { w: true, q: 0, lines: big ? [1] : [2] });
    end([big ? `2 × ${num(m)} − ${num(n)} = <b>${num(answer)}</b>.` : `${num(n)} mod 2 = <b>${num(answer)}</b>.`, big ? `2 × ${numE(m)} − ${numE(n)} = <b>${numE(answer)}</b>.` : `${numE(n)} mod 2 = <b>${numE(answer)}</b>.`], ["Chỉ đếm một lượt: <b>O(n)</b>.", "Just one count: <b>O(n)</b>."], ["Ghép cặp khác nhau? Nhìn vào <b>nhóm đông nhất</b>, nó có quá nửa không.", "Pairing different things? Look at the <b>largest group</b>: is it over half?"], { w: big, q: Q.length, fin: true, lines: big ? [1] : [2] });
    return { answer, steps, A, w, Q, sm, out: num(answer), outE: numE(answer), m: num(m), mE: numE(m), nn: num(n), nE: numE(n) };
  },

  draw(st, g, { A, w, Q, sm, out, outE, m, mE, nn, nE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá lớn để vẽ)", "(array too large to draw)"]); else { y += 62; const top = y, D = (st.q || 0), gone = new Set(Q.slice(0, D).flat()), last = D && !st.fin ? Q[D - 1] : null, C = cells("a", A, (v, i) => (last && last.includes(i) ? "g1!" : gone.has(i) ? "-" : st.fin ? "g2!" : st.w && v === w ? "g0!" : ""), { max: 42 }); Q.slice(0, D).forEach((q, i) => { const d = Math.abs(C.X(q[1]) - C.X(q[0])); g.line("p" + i, C.X(q[0]), top - 2, C.X(q[1]), top - 2, { c: last && i === D - 1 ? "g1" : "soft", w: last && i === D - 1 ? 3 : 1.6, bend: Math.min(56, 10 + d * 0.28) }); }); }
    chips("z", [[`nhiều nhất: ${m}`, `most frequent: ${mE}`], [`độ dài: ${nn}`, `length: ${nE}`]], (_, i) => (i ? "soft" : "g0"), { size: 13 });
    if (st.done) ans([`còn ${out}`, `${outE} left`]);
    g.text("floor", 0, y, "");
  },
};
