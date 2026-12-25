const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1503, Last Moment Before All Ants Fall Out of a Plank. Two ants that meet and turn back look exactly like two ants that walk through each other. So forget the meetings: every ant just walks straight to its own edge. Viewers play, pause, step or scrub, switch language, change speed and try random planks with ants.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [10, [4, 7], [2, 5]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [4, [4, 3], [0, 1]] },
    ex1: { name: ["Cùng đi một phía", "All walk the same way"], input: [7, [], [0, 1, 2, 3, 4, 5, 6, 7]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(1, 10), P = Array.from({ length: n + 1 }, (_, i) => i).sort(() => r(0, 1) - 0.5).slice(0, r(1, Math.min(6, n + 1))), L = [], R = []; P.forEach((p) => (r(0, 1) ? L : R).push(p)); return [n, L, R];
  },
  code: [
    ["con đi sang trái ở vị trí p:     cần p giây", "an ant walking left from place p:     needs p seconds"],
    ["con đi sang phải ở vị trí p:     cần n − p giây", "an ant walking right from place p:     needs n − p seconds"],
    ["trả về số lớn nhất", "return the largest"],
  ],

  record([n, L, R]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const a = L.length ? Math.max(...L) : -1, b = R.length ? n - Math.min(...R) : -1, answer = Math.max(a, b), sm = n <= 10; let pr = null, hits = 0; if (sm) R.forEach((x) => L.forEach((z) => { if (x < z) { hits++; if (!pr || z - x < pr[1] - pr[0]) pr = [x, z]; } })); const s = (v) => `${num(v)} giây`, sE = (v) => `${numE(v)} second${es(v)}`, tm = pr ? (pr[1] - pr[0]) / 2 : 0;
    push(0, ["Khi nào con kiến cuối cùng rơi?", "When does the last ant fall?"], [`Tấm ván dài <b>${num(n)}</b>. Mỗi con đi 1 đơn vị một giây theo hướng của nó. Hai con gặp nhau thì <b>cùng quay đầu</b>. Tới mép thì rơi.`, `The plank is <b>${numE(n)}</b> long. Each ant walks 1 unit a second its own way. When two meet, <b>both turn back</b>. At the edge they fall.`], { t: 0 });
    push(0, [`Sau ${s(answer)}`, `After ${sE(answer)}`], ["Đó là lúc không còn con nào trên ván.", "That is when no ant is left on the plank."], { t: 0 });
    push(1, ["Mô phỏng từng lần gặp?", "Simulate every meeting?"], hits ? [`Các con đi ngược chiều sẽ chạm mặt nhiều lần, có khi ở <b>giữa hai vạch</b>. Theo dõi từng con rất rối.`, `Ants walking toward each other keep meeting, sometimes <b>between two marks</b>. Tracking each one gets messy.`] : ["Ở đây không con nào gặp nhau. Nhưng khi có, theo dõi từng lần quay đầu rất rối.", "Nobody meets here. But when they do, tracking every turn gets messy."], { t: 0 });
    if (pr) { push(2, ["Hai con sắp gặp nhau", "Two ants about to meet"], ["Chỉ nhìn hai con này. Chúng sẽ chạm mặt rồi <b>cùng quay đầu</b>.", "Watch only these two. They will touch and <b>both turn back</b>."], { t: tm - 0.5, pr }); push(2, ["Quay đầu hay đi xuyên qua?", "Turned back, or walked through?"], ["Trông <b>y hệt nhau</b>: vẫn một con đi trái, một con đi phải, ở đúng hai chỗ đó. Đề không hỏi con nào, nên cứ coi như <b>đi xuyên qua</b>.", "It looks <b>exactly the same</b>: one ant going left, one going right, in the same two spots. Nobody asks which is which, so let them <b>walk through</b>."], { t: tm + 0.5, pr }); } else push(2, ["Gặp nhau cũng như đi xuyên qua", "Meeting is like walking through"], ["Hai con quay đầu trông <b>y hệt</b> hai con đi xuyên qua nhau. Nên lần gặp nào cũng bỏ qua được.", "Two ants turning back look <b>exactly like</b> two walking through each other. So every meeting can be ignored."], { t: 0 });
    if (L.length) push(2, [`Đi sang trái: lâu nhất ${s(a)}`, `Walking left: at most ${sE(a)}`], [`Con ở vị trí p đi thẳng tới mép trái mất p giây. Xa nhất là con ở <b>${num(a)}</b>.`, `From place p, the left edge is p seconds away. The farthest ant is at <b>${numE(a)}</b>.`], { t: 0, L: 1, hi: a >= b ? 0 : null, lines: [0] });
    if (R.length) push(2, [`Đi sang phải: lâu nhất ${s(b)}`, `Walking right: at most ${sE(b)}`], [`Con ở vị trí p mất ${num(n)} − p giây. Xa nhất là con ở <b>${num(n - b)}</b>.`, `From place p it takes ${numE(n)} − p seconds. The farthest ant is at <b>${numE(n - b)}</b>.`], { t: 0, L: 1, R: 1, lines: [1] });
    end([`Sau <b>${num(answer)}</b> giây.`, `After <b>${numE(answer)}</b> second${es(answer)}.`], ["Xem mỗi con một lần: <b>O(số kiến)</b>.", "One look at each ant: <b>O(number of ants)</b>."], ["Thứ gì <b>đề không phân biệt</b> thì mình được đổi tên cho nhau, có khi khó khăn biến mất.", "Things the question <b>does not tell apart</b> can swap names, and the difficulty may vanish."], { t: 0, L: 1, R: 1, best: 1, lines: [2] });
    return { answer, steps, n, L: sm ? L : [], R: sm ? R : [], sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { n, L, R, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(tấm ván quá dài để vẽ)", "(plank too long to draw)"]); else { const u = Math.min(46, (W - 56) / n), x0 = W / 2 - (n * u) / 2, X = (p) => x0 + p * u, y0 = y + 20, A = [...L.map((p) => [p, -1]), ...R.map((p) => [p, 1])], rr = Math.min(12, Math.max(9, u / 2 - 1.5)); g.box("pl", W / 2, y0 + 18, n * u + 8, 8, { t: "", r: 3, c: "g4", fill: "solid", layer: 0 }); for (let i = 0; i <= n; i++) g.text("tk" + i, X(i), y0 + 34, String(i), { size: 12.5, c: "soft" }); A.forEach(([p, d], i) => { const q = Math.max(0, Math.min(n, p + d * st.t)), hot = st.pr && ((d > 0 && p === st.pr[0]) || (d < 0 && p === st.pr[1])); if (st.pr && !hot) return; g.box("an" + i, X(q), y0, 2 * rr, 2 * rr, { t: d < 0 ? "←" : "→", size: rr > 10 ? 14 : 12, bold: true, r: rr, c: d < 0 ? "g1" : "g0", fill: hot ? "solid" : "tint", on: hot }); }); y = y0 + 46; if (st.L || st.R) { const sh = A.map((z, i) => [z, i]).filter(([[, d]]) => (d < 0 ? st.L : st.R)); sh.forEach(([[p, d], i], k) => { const yy = y + 10 + k * 19, len = d < 0 ? p : n - p, top = st.best && len === answer, c = top ? "g2" : d < 0 ? "g1" : "g0"; if (len) g.line("w" + i, X(p), yy, X(d < 0 ? 0 : n), yy, { c, w: top ? 4.5 : 2.6, arrow: true }); g.text("s" + i, X(p) - d * 13, yy, String(len), { size: 13.5, bold: true, c }); }); y += A.length * 19 + 8; } }
    if (st.done) ans([`${out} giây`, `${outE} s`]);
    g.text("floor", 0, y, "");
  },
};
