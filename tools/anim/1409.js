const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1409, Queries on a Permutation With Key. Leave as many empty seats in front as there are queries. Moving a value to the front then means sitting in the next empty seat, and nobody else shifts. A position is just the number of taken seats before it. Viewers play, pause, step or scrub, switch language, change speed and try random lists of queries.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 2, 4, 1], 5] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 1, 2, 1], 5] },
    ex1: { name: ["Hỏi mãi một số", "Asking for one value"], input: [[3, 3, 3], 3] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(1, 6), n = r(1, Math.min(5, m)); return [arr(n, () => r(1, m)), m];
  },
  code: [
    ["trục dài n + m chỗ,     chừa trống n chỗ đầu,     số v ngồi ở chỗ n + v", "a line of n + m seats,     the first n left empty,     value v sits at n + v"],
    ["với mỗi câu hỏi v:", "for each query v:"],
    ["    trả lời = số chỗ có người đứng trước v          (cây Fenwick: O(log))", "    answer = taken seats before v          (Fenwick tree: O(log))"],
    ["    v rời chỗ cũ,     ngồi vào chỗ trống sát bên trái mọi người", "    v leaves its seat     and takes the empty one just left of everybody"],
    ["trả về các câu trả lời", "return the answers"],
  ],

  record([Q, m]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = Q.length, z = n + m, tr = Array(z + 1).fill(0), ad = (i, d) => { for (; i <= z; i += i & -i) tr[i] += d; }, pf = (i) => { let s = 0; for (; i > 0; i -= i & -i) s += tr[i]; return s; }, P = [0]; for (let v = 1; v <= m; v++) { P.push(n + v); ad(n + v, 1); } const answer = [], T = [], sm = z <= 13; let f = n; const P0 = [...P]; Q.forEach((q, i) => { const o = P[q], a = pf(o) - 1; answer.push(a); const bf = [...P]; ad(o, -1); P[q] = f; ad(f, 1); if (sm) T.push({ i, q, a, o, bf, af: [...P], f }); f--; }); const txt = n <= 14 ? answer.join(", ") : "", mvs = answer.reduce((a, b) => a + b, 0);
    push(0, ["Hỏi vị trí rồi đưa lên đầu", "Ask for the place, then move to the front"], [`Dãy bắt đầu là 1, 2, …, ${num(m)}. Mỗi câu hỏi là một số: ghi <b>vị trí hiện tại</b> của nó (đếm từ 0), rồi <b>đưa nó lên đầu</b>.`, `The list starts as 1, 2, …, ${numE(m)}. Each query is a value: note its <b>current place</b> (from 0), then <b>move it to the front</b>.`], { P: P0, k: 0 });
    push(0, txt ? [`Trả lời: ${txt}`, `Answers: ${txt}`] : [`Đủ ${num(n)} câu trả lời`, `All ${numE(n)} answers`], [sm ? `Các câu hỏi: ${Q.join(", ")}.` : "Mỗi câu hỏi một vị trí.", sm ? `The queries: ${Q.join(", ")}.` : "One place per query."], { P: P0, k: n });
    push(1, ["Dời cả dãy mỗi lần?", "Shift the list each time?"], ["Đưa một số lên đầu thì mọi số trước nó phải <b>dịch sang phải</b>. Với đề này vẫn kịp, nhưng dãy 100.000 số thì rất chậm.", "Moving a value to the front <b>shifts everything before it</b>. Fine for these limits, but very slow with 100,000 values."], { P: P0, k: 0 });
    push(2, ["Chừa sẵn chỗ trống ở đầu", "Leave empty seats in front"], [`Có ${num(n)} câu hỏi thì chừa <b>${num(n)} chỗ trống</b>. Đưa lên đầu chỉ là ngồi vào chỗ trống kế bên, <b>không ai phải dịch</b>.`, `With ${numE(n)} quer${n === 1 ? "y" : "ies"}, leave <b>${numE(n)} empty seat${es(n)}</b>. Moving to the front is just taking the next one, and <b>nobody shifts</b>.`], { P: P0, k: 0, st0: 1, lines: [0] });
    if (sm) T.forEach((t) => { push(2, [`Hỏi ${t.q}: có ${t.a} số đứng trước`, `Query ${t.q}: ${t.a} value${es(t.a)} before it`], ["Vị trí chính là <b>số chỗ có người ở phía trước</b>. Chỗ trống không tính.", "Its place is <b>the number of taken seats in front</b>. Empty seats do not count."], { P: t.bf, k: t.i + 1, q: t.q, cnt: 1, st0: 1, lines: [1, 2] }); push(2, [`Đưa ${t.q} lên đầu`, `Move ${t.q} to the front`], ["Nó ngồi vào chỗ trống sát bên trái mọi người.", "It takes the empty seat just left of everybody."], { P: t.af, k: t.i + 1, q: t.q, o: t.o, st0: 1, lines: [3] }); }); else push(2, ["Đếm bằng cây Fenwick", "Count with a Fenwick tree"], ["Đếm và sửa đều chỉ vài bước.", "Counting and updating take only a few steps."], { P: P0, k: 0, lines: [1, 2, 3] });
    end([txt ? `<b>${txt}</b>` : `Đủ ${num(n)} câu trả lời.`, txt ? `<b>${txt}</b>` : `All ${numE(n)} answers.`], ["Mỗi câu hỏi vài phép trên cây Fenwick: <b>O((n + m) log(n + m))</b>.", "A few Fenwick operations per query: <b>O((n + m) log(n + m))</b>."], ["Hay phải chèn lên đầu? <b>Chừa chỗ trước</b>, rồi vị trí là số người đứng trước.", "Many inserts at the front? <b>Reserve room in advance</b>; a place is then the count of those before it."], { P: sm ? [...P] : P0, k: n, st0: 1, lines: [4] });
    return { answer, steps, Q: sm ? Q : [], an: sm ? [...answer] : [], n, z, sm, txt: txt.length <= 34 && txt ? txt : "✓", answer };
  },

  draw(st, g, { Q, an, n, z, sm, txt }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều số để vẽ)", "(too many values to draw)"]); else { const u = Math.min(44, (W - 14) / z), x0 = W / 2 - (z * u) / 2 - (st.st0 ? 0 : (n * u) / 2), X = (p) => x0 + (p - 0.5) * u, y0 = y + 24, m = st.P.length - 1; if (st.st0) for (let p = 1; p <= z; p++) g.box("e" + p, X(p), y0, u - 5, 36, { t: "", r: 7, c: st.o === p ? "g1" : "line", fill: "none", dash: true, layer: 0 }); const q0 = st.q ? st.P[st.q] : 0; let c = 0; const sr = st.P.slice(1).map((p, i) => [p, i + 1]).sort((a, b) => a[0] - b[0]); sr.forEach(([p, v]) => { const bf = st.cnt && p < q0, me = st.q === v; g.box("v" + v, X(p), y0, u - 7, 34, { t: String(v), size: 17, bold: true, r: 7, c: me ? "g1" : bf ? "g2" : "g0", fill: "tint", on: me }); if (bf) g.text("c" + v, X(p), y0 + 30, String(++c), { size: 14, bold: true, c: "g2" }); }); y = y0 + 44; const w = 46, xs = W / 2 - (n * w) / 2 + 22, h = 32; [["q", ["hỏi", "ask"]], ["a", ["trả lời", "answer"]]].forEach(([k, nm], r) => { g.text(k + "l", xs - 10, y + 14 + r * h, nm, { size: 13.5, c: "soft", a: "end" }); for (let i = 0; i < n; i++) { const sh = r === 0 || i < st.k, cur = st.q && i === st.k - 1; g.box(k + i, xs + (i + 0.5) * w, y + 14 + r * h, w - 8, 27, { t: sh ? String(r ? an[i] : Q[i]) : "", size: 15, bold: true, r: 7, c: !sh ? "line" : r ? "g2" : cur ? "g1" : "soft", fill: sh ? "tint" : "pane", dash: !sh, on: !!cur }); } }); y += 2 * h + 4; }
    if (st.done) ans(txt);
    g.text("floor", 0, y, "");
  },
};
