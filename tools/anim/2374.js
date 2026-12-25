const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2374, Node With Highest Edge Score. Do not explore the graph. Let every arrow deliver its own label to the node it points at, in one pass. Then pick the largest score, keeping the smaller label on a tie. Viewers play, pause, step or scrub, switch language, change speed and try random small arrow maps.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 2, 0, 2, 1, 4, 4]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 0, 0, 0, 0, 7, 7, 5]] },
    ex1: { name: ["Hoà điểm", "A tie"], input: [[2, 0, 0, 2]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(2, 9); return [Array.from({ length: n }, (_, i) => { const x = r(0, n - 2); return x >= i ? x + 1 : x; })];
  },
  code: [
    ["điểm = [0, 0, …, 0]", "score = [0, 0, …, 0]"],
    ["với mỗi đỉnh i:     điểm[edges[i]] += i", "for each node i:     score[edges[i]] += i"],
    ["tốt = 0", "best = 0"],
    ["với mỗi đỉnh v:     điểm[v] > điểm[tốt]  thì  tốt = v          (bằng nhau: giữ số nhỏ)", "for each node v:     score[v] > score[best]  then  best = v          (tie: keep the smaller)"],
    ["trả về tốt", "return best"],
  ],

  record([E]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = E.length, S = Array(n).fill(0), C = Array(n).fill(0), T = [], sm = n <= 10; E.forEach((t, i) => { S[t] += i; C[t]++; if (sm) T.push({ i, t, S: [...S] }); }); let answer = 0; for (let v = 1; v < n; v++) if (S[v] > S[answer]) answer = v; let mc = 0; for (let v = 1; v < n; v++) if (C[v] > C[mc]) mc = v; const ties = S.filter((x) => x === S[answer]).length;
    push(0, ["Đỉnh nào được nhiều điểm nhất?", "Which node scores the most?"], ["Mỗi đỉnh có một mũi tên đi ra. Điểm của một đỉnh là <b>tổng số hiệu các đỉnh trỏ tới nó</b>.", "Every node has one outgoing arrow. A node scores the <b>sum of the labels pointing at it</b>."], { all: true });
    push(0, [`Đỉnh ${num(answer)} được ${num(S[answer])} điểm`, `Node ${numE(answer)} scores ${numE(S[answer])}`], ["Nếu hoà thì lấy số hiệu nhỏ hơn.", "On a tie take the smaller label."], { all: true, S, best: answer });
    push(1, ["Chọn đỉnh nhiều mũi tên nhất?", "Pick the node with the most arrows?"], mc !== answer ? [`Đỉnh ${num(mc)} có ${num(C[mc])} mũi tên nhưng chỉ được <b>${num(S[mc])}</b> điểm; đỉnh ${num(answer)} được ${num(S[answer])}. Phải cộng <b>số hiệu</b>.`, `Node ${numE(mc)} has ${numE(C[mc])} arrow${es(C[mc])} but only <b>${numE(S[mc])}</b> points; node ${numE(answer)} has ${numE(S[answer])}. Add up the <b>labels</b>.`] : ["Lần này trùng, nhưng điểm là <b>tổng số hiệu</b>, không phải số mũi tên.", "It agrees here, but the score is <b>the sum of labels</b>, not the number of arrows."], { all: true, S, wr: mc, best: mc !== answer ? answer : null });
    push(2, ["Mũi tên tự mang điểm tới", "Arrows deliver the points"], ["Không cần đi khắp đồ thị: mũi tên từ i chỉ việc <b>cộng i</b> cho đích.", "No need to explore the graph: the arrow from i simply <b>adds i</b> to its target."], { S: Array(n).fill(0), k: 0, lines: [0] });
    if (sm) T.forEach((q, z) => push(2, [`Đỉnh ${q.i} gửi ${q.i} điểm cho đỉnh ${q.t}`, `Node ${q.i} sends ${q.i} to node ${q.t}`], [`Đỉnh ${q.t} giờ có <b>${q.S[q.t]}</b> điểm.`, `Node ${q.t} now has <b>${q.S[q.t]}</b>.`], { S: q.S, k: z + 1, cur: q.i, to: q.t, lines: [1] }));
    push(2, [`Lớn nhất là đỉnh ${num(answer)}`, `The largest is node ${numE(answer)}`], ties > 1 ? [`Có ${num(ties)} đỉnh cùng ${num(S[answer])} điểm: giữ <b>số hiệu nhỏ nhất</b>.`, `${numE(ties)} nodes have ${numE(S[answer])}: keep the <b>smallest label</b>.`] : ["Duyệt từ trái sang, chỉ đổi khi <b>lớn hơn hẳn</b>.", "Scan from the left and switch only when <b>strictly larger</b>."], { S, k: n, best: answer, lines: [2, 3] });
    end([`Đỉnh <b>${num(answer)}</b>, với ${num(S[answer])} điểm.`, `Node <b>${numE(answer)}</b>, with ${numE(S[answer])} point${es(S[answer])}.`], ["Hai lượt duyệt: <b>O(n)</b>.", "Two passes: <b>O(n)</b>."], ["Tổng có thể tới 5 tỉ: dùng kiểu số <b>64 bit</b>.", "The sum can reach 5 billion: use a <b>64-bit</b> number."], { S, all: true, best: answer, lines: [4] });
    return { answer, steps, E: sm ? E : [], n, sm, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { E, n, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều đỉnh để vẽ)", "(too many nodes to draw)"]); else { const cw = Math.min(46, (W - 70) / n), x0 = W / 2 + 24 - (cw * n) / 2, X = (i) => x0 + (i + 0.5) * cw, r = Math.min(14, cw / 2 - 2), y1 = y + r + 2, y2 = y1 + 108, y3 = y2 + 36, lb = x0 - 28; g.text("a", lb, y1, ["từ", "from"], { size: 12.5, c: "soft" }); g.text("b", lb, y2, ["tới", "to"], { size: 12.5, c: "soft" }); g.text("s", lb, y3, ["điểm", "score"], { size: 12.5, c: "soft" }); E.forEach((t, i) => { const cur = st.cur === i, hot = cur || (st.best != null && t === st.best), wr = st.wr === t, dn = st.all || i < st.k; const dx = X(t) - X(i), dy = y2 - y1, L = Math.hypot(dx, dy), k = (r + 3) / L; g.line("e" + i, X(i) + dx * k, y1 + dy * k, X(t) - dx * k, y2 - dy * k, { c: cur ? "g1" : hot ? "g2" : wr ? "red" : dn ? "g0" : "soft", w: cur || hot || wr ? 3 : 1.5, arrow: true, dim: !dn && !cur }); }); for (let i = 0; i < n; i++) { g.box("u" + i, X(i), y1, 2 * r, 2 * r, { t: String(i), size: Math.min(14.5, r + 2), bold: true, r, c: st.cur === i ? "g1" : "g0", fill: "tint", on: st.cur === i }); const c = st.best === i ? "g2" : st.wr === i ? "red" : st.to === i ? "g1" : "g3"; g.box("v" + i, X(i), y2, 2 * r, 2 * r, { t: String(i), size: Math.min(14.5, r + 2), bold: true, r, c, fill: "tint", on: st.best === i || st.wr === i || st.to === i }); if (st.S) g.box("s" + i, X(i), y3, cw - 4, 25, { t: String(st.S[i]), size: Math.min(14.5, cw * 0.42), bold: true, r: 5, c: st.S[i] || st.best === i ? c : "", fill: st.S[i] ? "tint" : "pane", on: st.best === i || st.to === i }); } y = y3 + 22; }
    if (st.done) ans([`đỉnh ${out}`, `node ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
