const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 849, Maximize Distance to Closest Person. A gap between two people is worth half its width, but a gap at a wall is worth all of it, because there is a neighbour on one side only. Viewers play, pause, step or scrub, switch language, change speed and try random a row of up to fourteen seats.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 1, 0, 0]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 0, 0, 0, 1, 0, 1]] },
    ex1: { name: ["Trống ở cuối hàng", "Free seats at the end"], input: [[1, 0, 0, 0]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(2, 14), a = arr(n, () => (r(0, 2) ? 0 : 1)); a[r(0, n - 1)] = 1; if (a.every((v) => v)) a[r(0, n - 1)] = 0; return [a];
  },
  code: [
    ["trước = chưa có ai, xa nhất = 0", "prev = nobody, best = 0"],
    ["với mỗi người ngồi ở ghế i:", "for each person at seat i:"],
    ["    là người đầu tiên:     xa nhất = i", "    the first person:     best = i"],
    ["    ngược lại:     xét (i − trước) // 2", "    otherwise:     consider (i − prev) // 2"],
    ["    trước = i", "    prev = i"],
    ["sau người cuối cùng:     xét n − 1 − trước", "after the last person:     consider n − 1 − prev"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, P = []; A.forEach((v, i) => { if (v) P.push(i); }); const R = []; if (P[0] > 0) R.push({ a: 0, b: P[0] - 1, s: 0, d: P[0], k: 1 }); for (let i = 1; i < P.length; i++) if (P[i] - P[i - 1] > 1) R.push({ a: P[i - 1] + 1, b: P[i] - 1, s: P[i - 1] + ((P[i] - P[i - 1]) >> 1), d: (P[i] - P[i - 1]) >> 1, k: 2, p: P[i - 1], q: P[i] }); if (P.at(-1) < n - 1) R.push({ a: P.at(-1) + 1, b: n - 1, s: n - 1, d: n - 1 - P.at(-1), k: 3 }); let b = 0; R.forEach((t, i) => { if (t.d > R[b].d) b = i; }); const answer = R[b].d, sm = n <= 14, w = R.reduce((a, t) => (t.b - t.a > a.b - a.a ? t : a), R[0]), md = w.a + ((w.b - w.a) >> 1), nd = Math.min(...P.map((p) => Math.abs(p - md))), at = P.map((p) => Math.abs(p - R[b].s)), Z = R.map((t) => ({ ...t }));
    push(0, ["Ngồi cách người gần nhất xa nhất", "Sit as far from the nearest person as you can"], [`Dãy ${num(n)} ghế, chấm là ghế đã có người. Chọn một ghế trống sao cho <b>người gần nhất ở xa nhất</b>. Khoảng cách đó là bao nhiêu?`, `${numE(n)} seats, a dot is a taken one. Pick a free seat so that <b>the nearest person is as far as possible</b>. How far is that?`], { z: 0 });
    push(0, [`Xa nhất là ${num(answer)}`, `The best is ${numE(answer)}`], [`Ngồi ở ghế ${num(R[b].s)}.`, `By taking seat ${numE(R[b].s)}.`], { z: 0, pk: R[b].s, d: answer });
    push(1, ["Ngồi giữa khoảng trống dài nhất?", "The middle of the longest free run?"], nd < answer ? [`Khoảng dài nhất có ${num(w.b - w.a + 1)} ghế, ngồi giữa chỉ cách <b>${num(nd)}</b>. Khoảng sát tường tuy ngắn hơn nhưng <b>chỉ có người ở một phía</b>, nên ngồi hẳn vào sát tường được ${num(answer)}.`, `The longest run has ${numE(w.b - w.a + 1)} seat${es(w.b - w.a + 1)}, its middle is only <b>${numE(nd)}</b> away. A run at a wall <b>has a person on one side only</b>, so the wall seat gives ${numE(answer)}.`] : ["Ở đây đúng, nhưng khoảng sát tường <b>chỉ có người ở một phía</b>: phải ngồi sát tường chứ không ngồi giữa. Còn đo từng ghế sang hai bên thì tốn O(n²).", "Right here, but a run at a wall <b>has a person on one side only</b>: take the wall seat, not the middle. Measuring both ways from every seat costs O(n²)."], { z: 0, pk: md, d: nd, bad: nd < answer });
    push(2, ["Chia ghế trống thành từng khoảng", "Split the free seats into runs"], ["Có ba loại. <b>Giữa hai người</b>: ngồi giữa, được một nửa khoảng cách. <b>Sát tường trái</b> hoặc <b>sát tường phải</b>: ngồi sát tường, được cả khoảng.", "There are three kinds. <b>Between two people</b>: sit in the middle for half the distance. <b>At the left</b> or <b>right wall</b>: sit at the wall for all of it."], { z: 0, lines: [0] });
    if (sm) R.forEach((t, i) => push(2, t.k === 2 ? [`Giữa ghế ${t.p} và ${t.q}: ${t.q - t.p} // 2 = ${t.d}`, `Between ${t.p} and ${t.q}: ${t.q - t.p} // 2 = ${t.d}`] : t.k === 1 ? [`Sát tường trái: được ${t.d}`, `At the left wall: ${t.d}`] : [`Sát tường phải: được ${t.d}`, `At the right wall: ${t.d}`], [`Ngồi ghế ${t.s}. Xa nhất tới giờ: <b>${Math.max(...R.slice(0, i + 1).map((x) => x.d))}</b>.`, `Take seat ${t.s}. Best so far: <b>${Math.max(...R.slice(0, i + 1).map((x) => x.d))}</b>.`], { z: i + 1, cur: i, pk: t.s, d: t.d, lines: t.k === 1 ? [1, 2, 4] : t.k === 2 ? [1, 3, 4] : [5] })); else push(2, ["Đi một lượt, nhớ người vừa gặp", "One pass, remembering the last person"], [`${num(R.length)} khoảng trống.`, `${numE(R.length)} free run${es(R.length)}.`], { z: 0, lines: [1, 2, 3, 4, 5] });
    end([`Khoảng cách lớn nhất: <b>${num(answer)}</b>.`, `The largest distance: <b>${numE(answer)}</b>.`], ["Một lượt, chỉ nhớ người ngồi gần nhất vừa gặp: <b>O(n)</b>, bộ nhớ O(1).", "One pass, keeping only the last person met: <b>O(n)</b> time, O(1) memory."], ["Hai đầu dãy thường là <b>trường hợp riêng</b>. Tách hẳn chúng ra thì công thức nào cũng đơn giản.", "The two ends are often <b>special cases</b>. Treat them apart and each formula stays simple."], { z: R.length, pk: R[b].s, d: answer });
    return { answer, steps, A: sm ? A : [], Z: sm ? Z : [], n, sm, answer };
  },

  draw(st, g, { A, Z, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(dãy quá dài để vẽ)", "(row too long to draw)"]); else { const u = Math.min(42, (W - 12) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * u, y1 = y + 62, r = Math.min(13, u / 2 - 2); for (let i = 0; i < n; i++) { const pk = st.pk === i, q = st.cur != null && i >= Z[st.cur].a && i <= Z[st.cur].b; g.box("s" + i, X(i), y1, u - 3, 36, { r: 6, c: pk ? (st.bad ? "red" : "g1") : q ? "g0" : "line", fill: q || pk ? "tint" : "pane", on: pk, layer: 0 }); if (A[i]) g.box("p" + i, X(i), y1, 2 * r, 2 * r, { t: "", r, c: "g2", fill: "solid" }); g.text("n" + i, X(i), y1 + 28, String(i), { size: 12, c: pk ? "g1" : "soft", bold: pk }); } if (st.pk != null) { const c = st.bad ? "red" : "g1", L = A.map((v, i) => i).filter((i) => A[i] && Math.abs(i - st.pk) === st.d); L.forEach((i, k) => { g.line("a" + k, X(st.pk), y1 - 26, X(i), y1 - 26, { c, w: 2.4, arrow: true }); if (Math.abs(X(i) - X(st.pk)) > 14) g.text("al" + k, (X(st.pk) + X(i)) / 2, y1 - 40, String(st.d), { size: 14, bold: true, c }); }); } const y2 = y1 + 56; Z.forEach((t, k) => { if (k < st.z) { const bt = st.done && t.d === answer; g.line("z" + k, X(t.a) - u / 2 + 3, y2 - 10, X(t.b) + u / 2 - 3, y2 - 10, { c: bt ? "g2" : st.cur === k ? "g1" : "g0", w: 3 }); g.text("zt" + k, (X(t.a) + X(t.b)) / 2, y2 + 6, String(t.d), { size: 15, bold: true, c: bt ? "g2" : st.cur === k ? "g1" : "g0" }); } }); y = y2 + 24; note("lg", ["dưới: khoảng cách tốt nhất của mỗi khoảng trống", "below: the best distance in each free run"], { size: 12.5, c: "soft" }); }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
