const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1019, Next Greater Node In Linked List. Nodes still waiting for a larger value always go downhill. A new value answers the last ones in that line that are smaller, then joins the line itself. Viewers play, pause, step or scrub, switch language, change speed and try random short linked lists.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[6, 3, 1, 4, 2, 7, 5]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 7, 4, 3, 5]] },
    ex1: { name: ["Giảm dần", "Going down"], input: [[5, 4, 3, 2, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 9), () => r(1, 9))];
  },
  code: [
    ["hàng chờ = trống,     đáp án = toàn số 0", "waiting = empty,     answer = all zeros"],
    ["đi dọc danh sách, với mỗi giá trị v:", "walk along the list, for each value v:"],
    ["    trong khi nút cuối hàng chờ < v:     đáp án của nó là v,     cho nó ra", "    while the last waiting node < v:     its answer is v,     let it go"],
    ["    nút này vào hàng chờ", "    this node joins the line"],
    ["ai còn chờ thì đáp án là 0", "whoever still waits keeps 0"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, answer = Array(n).fill(0), S = [], st = []; A.forEach((v, i) => { const pop = []; while (st.length && A[st.at(-1)] < v) { const j = st.pop(); answer[j] = v; pop.push(j); } st.push(i); S.push({ pop, w: [...st], a: [...answer] }); }); const sm = n <= 10 && Math.max(...A) < 1000, left = st.length; let wk = 0; A.forEach((v, i) => { for (let j = i + 1; j < n; j++) { wk++; if (A[j] > v) break; } });
    push(0, ["Số lớn hơn đầu tiên ở phía sau", "The first larger value further on"], ["Với mỗi nút của danh sách, tìm nút <b>đầu tiên phía sau</b> có giá trị lớn hơn hẳn. Không có thì ghi 0.", "For each node of the list find the <b>first node after it</b> with a strictly larger value. If there is none, write 0."], { k: 0 });
    push(0, sm ? [`Kết quả: ${answer.join(", ")}`, `Result: ${answer.join(", ")}`] : ["Một số cho mỗi nút", "One number per node"], ["Trả về một mảng theo thứ tự các nút.", "Return an array in the order of the nodes."], { k: n, a: answer });
    push(1, ["Từ mỗi nút, đi tiếp tới khi gặp?", "From each node, walk on until found?"], [`Ở đây tốn ${num(wk)} bước. Danh sách giảm dần thì nút nào cũng đi tới cuối: 10.000 nút tốn <b>50 triệu</b> bước.`, `That takes ${numE(wk)} step${es(wk)} here. In a falling list every node walks to the end: 10,000 nodes take <b>50 million</b> steps.`], { k: 0 });
    push(2, ["Những nút đang chờ luôn giảm dần", "The waiting nodes always go down"], ["Nút nào nhỏ hơn một nút sau nó thì đã được trả lời rồi. Vậy giá trị mới chỉ cần hỏi <b>từ cuối hàng chờ</b>.", "A node smaller than a later one has already been answered. So a new value only asks <b>from the end of the line</b>."], { k: 0, w: [], a: Array(n).fill(0), lines: [0] });
    if (sm) S.forEach((s, i) => push(2, s.pop.length ? [`${A[i]} trả lời cho ${s.pop.map((j) => A[j]).join(", ")}`, `${A[i]} answers ${s.pop.map((j) => A[j]).join(", ")}`] : [`${A[i]} vào hàng chờ`, `${A[i]} joins the line`], s.pop.length ? [s.w.length > 1 ? `Nút ${A[s.w.at(-2)]} không nhỏ hơn ${A[i]} nên vẫn chờ. ${A[i]} vào hàng.` : `Không còn ai chờ. ${A[i]} vào hàng.`, s.w.length > 1 ? `Node ${A[s.w.at(-2)]} is not smaller than ${A[i]}, so it keeps waiting. ${A[i]} joins.` : `Nobody else waits. ${A[i]} joins.`] : [i ? "Nút cuối hàng không nhỏ hơn nó." : "Hàng chờ đang trống.", i ? "The last one in line is not smaller." : "The line was empty."], { k: i + 1, u: i, w: s.w, a: s.a, pop: s.pop, lines: s.pop.length ? [1, 2, 3] : [1, 3] })); else push(2, ["Đi một lượt", "One walk"], [`${num(n)} nút.`, `${numE(n)} nodes.`], { k: 0, lines: [1, 2, 3] });
    push(2, [`Hết danh sách: ${num(left)} nút vẫn chờ`, `End of the list: ${numE(left)} still waiting`], ["Phía sau chúng không có số nào lớn hơn, đáp án giữ là 0.", "Nothing larger follows them, so their answer stays 0."], { k: n, w: sm ? S.at(-1).w : [], a: answer, lines: [4] });
    end([sm ? `<b>[${answer.join(", ")}]</b>` : "Đã có đáp án cho mọi nút.", sm ? `<b>[${answer.join(", ")}]</b>` : "Every node has its answer."], ["Mỗi nút vào và ra hàng chờ một lần: <b>O(n)</b>.", "Each node joins and leaves the line once: <b>O(n)</b>."], ["Tìm số <b>lớn hơn kế tiếp</b>? Giữ một <b>chồng giảm dần</b> gồm những người còn chờ.", "Looking for the <b>next larger</b>? Keep a <b>falling stack</b> of those still waiting."], { k: n, a: answer });
    return { answer, steps, A: sm ? A : [], n, sm, tx: n <= 10 && sm ? answer.join(", ") : "✓", answer };
  },

  draw(st, g, { A, n, sm, tx, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(danh sách quá dài để vẽ)", "(list too long to draw)"]); else { const sw = 58, u = Math.min(46, (W - sw - 8) / n), x0 = W / 2 - (n * u + sw) / 2 + sw, X = (i) => x0 + (i + 0.5) * u, H = 78, mx = Math.max(...A), bs = y + H + 4, w = new Set(st.w || []), pp = new Set(st.pop || []); A.forEach((v, i) => { const h = Math.max(5, (v / mx) * H), c = pp.has(i) ? "g2" : w.has(i) ? "g1" : i < st.k ? "soft" : "g0"; g.box("b" + i, X(i), bs - h / 2, u - 11, h, { r: 4, c, fill: w.has(i) ? "solid" : "tint", on: st.u === i || pp.has(i) }); }); const cy = bs + 22; g.text("l1", x0 - 6, cy, ["danh sách", "list"], { size: 12.5, c: "soft", a: "end" }); A.forEach((v, i) => { if (i) g.line("a" + i, X(i - 1) + u / 2 - 7, cy, X(i) - u / 2 + 5, cy, { c: "soft", w: 1.6, arrow: true }); g.box("v" + i, X(i), cy, u - 15, 28, { t: String(v), size: Math.max(11, Math.min(16, ((u - 17) / String(v).length) * 1.6)), bold: true, r: 7, c: pp.has(i) ? "g2" : w.has(i) ? "g1" : "line", fill: "tint", on: st.u === i }); }); y = cy + 22; if (st.a) { const c2 = y + 17; g.text("l2", x0 - 6, c2, ["đáp án", "answer"], { size: 12.5, bold: true, c: "g2", a: "end" }); st.a.forEach((v, i) => g.box("r" + i, X(i), c2, u - 7, 28, { t: v || st.k >= n && !st.w || (st.k >= n && st.u == null) ? String(v) : "", size: Math.max(11, Math.min(15, ((u - 10) / String(v).length) * 1.6)), bold: true, r: 6, c: v ? "g2" : "line", fill: v ? "tint" : "pane", on: pp.has(i) })); y = c2 + 22; } if (st.w && st.w.length) note("lg", ["cột đậm: nút đang chờ", "solid bars: nodes still waiting"], { size: 12.5, c: "g1" }); }
    if (st.done) ans([tx, tx]);
    g.text("floor", 0, y, "");
  },
};
