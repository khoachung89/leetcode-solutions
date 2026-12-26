const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 143, Reorder List. The wanted order takes nodes from the front and from the back in turn. A singly linked list cannot walk backward, so find the middle, reverse the second half and weave the two halves. Viewers play, pause, step or scrub, switch language, change speed and try random lists of 2 to 8 nodes.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 3, 4, 5, 6]] },
    ex1: { name: ["Số nút lẻ", "An odd number of nodes"], input: [[1, 2, 3, 4, 5]] },
    ex2: { name: ["Chỉ hai nút", "Just two nodes"], input: [[7, 3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 8), () => r(1, 99))];
  },
  code: [
    "slow = fast = head",
    "while fast.next and fast.next.next:",
    "    slow, fast = slow.next, fast.next.next",
    "prev, cur, slow.next = None, slow.next, None",
    "while cur:",
    "    cur.next, prev, cur = prev, cur, cur.next",
    "first, second = head, prev",
    "while second:",
    "    f, s = first.next, second.next",
    "    first.next, second.next = second, f",
    "    first, second = f, s",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, nx = A.map((_, i) => (i + 1 < n ? i + 1 : -1)), toy = n <= 10, S = [];
    let slow = 0, fast = 0; const run = (from) => { const q = []; for (let i = from; i >= 0; i = nx[i]) q.push(i); return q; };
    const list = () => (toy ? [...nx] : []);
    if (toy) S.push(["start", { slow, fast, nx: list() }]);
    while (nx[fast] >= 0 && nx[nx[fast]] >= 0) { slow = nx[slow]; fast = nx[nx[fast]]; if (toy) S.push(["walk", { slow, fast, nx: list() }]); }
    const h = slow + 1; let prev = -1, cur = nx[slow]; nx[slow] = -1;
    if (toy) S.push(["split", { nx: list(), half: true }]);
    while (cur >= 0) { const next = nx[cur]; nx[cur] = prev; prev = cur; cur = next; if (toy) S.push(["turn", { nx: list(), half: true, prev, cur }]); }
    const back = run(prev); if (toy && n > 1) S.push(["ready", { nx: list(), half: true, flip: true }]);
    let first = 0, second = prev, k = 0;
    while (second >= 0) { const f = nx[first], s = nx[second]; nx[first] = second; nx[second] = f; if (toy) S.push(["weave", { nx: list(), half: true, flip: true, wove: ++k, a: first, b: second }]); first = f; second = s; }
    const order = run(0), answer = order.map((i) => A[i]);
    // Independent check: two indexes walking in from both ends of the array.
    { const q = []; for (let i = 0, j = n - 1; i <= j; i++, j--) { q.push(A[i]); if (i < j) q.push(A[j]); } if (q.join() !== answer.join()) throw new Error("differs from two indexes"); }
    const V = (i) => num(A[i]), arrow = order.slice(0, 10).map(V).join(" → "), walk0 = Array.from({ length: Math.floor(n / 2) }, (_, i) => n - 1 - 2 * i).reduce((a, b) => a + b, 0);
    push(0, ["Đầu, cuối, đầu, cuối…", "Front, back, front, back…"], ["Xếp lại danh sách: nút đầu, nút cuối, nút thứ hai, nút áp chót… Chỉ được <b>đổi mũi tên</b>, không đổi giá trị.", "Reorder the list: first node, last node, second, second to last… Only the <b>arrows may change</b>, not the values."], { nx: A.slice(0, 10).map((_, i) => (i + 1 < n ? i + 1 : -1)) });
    push(0, [`Kết quả: ${arrow}`, `Result: ${arrow}`], ["Hai màu là hai nửa: nửa đầu đọc xuôi, nửa sau đọc <b>ngược</b>.", "The two colours are the two halves: the first read forward, the second <b>backward</b>."], { nx: [...nx], line: true });
    push(1, ["Cứ đi tới cuối để lấy nút cuối?", "Walk to the end for every last node?"], [`Danh sách đơn không lùi được, nên lần nào cũng đi lại từ đầu: ở đây ${num(walk0)} bước. Với 50.000 nút là khoảng <b>625 triệu</b> bước.`, `A singly linked list cannot step back, so each time you walk again: ${numE(walk0)} step${es(walk0)} here. With 50,000 nodes that is about <b>625 million</b> steps.`], { nx: A.slice(0, 10).map((_, i) => (i + 1 < n ? i + 1 : -1)), far: true });
    push(1, ["Đảo nửa sau là đi xuôi được", "Reverse the second half and walk forward"], ["Ba việc quen thuộc: <b>tìm giữa</b>, <b>đảo nửa sau</b>, <b>đan hai nửa</b>. Không cần thêm bộ nhớ.", "Three familiar jobs: <b>find the middle</b>, <b>reverse the second half</b>, <b>weave</b>. No extra memory."], { nx: A.slice(0, 10).map((_, i) => (i + 1 < n ? i + 1 : -1)), tint: true });
    for (const [w, x] of S) {
      if (w === "start") push(2, ["slow và fast cùng ở đầu", "slow and fast start at the head"], [nx.length > 2 ? "slow đi 1, fast đi 2. fast hết đường thì slow ở giữa." : "fast không đi thêm được hai bước: slow đã ở đúng chỗ.", nx.length > 2 ? "slow takes 1 step, fast takes 2. When fast runs out, slow is in the middle." : "fast cannot take two steps: slow is already in place."], { ...x, lines: [0, 1] });
      if (w === "walk") push(2, [`slow tới ${V(x.slow)}, fast tới ${V(x.fast)}`, `slow reaches ${V(x.slow)}, fast reaches ${V(x.fast)}`], x.slow === h - 1 ? [`fast không còn đủ hai bước. Nửa đầu <b>dừng ở ${V(x.slow)}</b>.`, `fast has no two steps left. The first half <b>ends at ${V(x.slow)}</b>.`] : ["Còn đi tiếp được.", "There is room to go on."], { ...x, lines: [1, 2] });
      if (w === "split") push(2, [`Cắt sau ${V(h - 1)}`, `Cut after ${V(h - 1)}`], [`Nửa đầu ${num(h)} nút, nửa sau ${num(n - h)} nút.`, `${numE(h)} node${es(h)} in the first half, ${numE(n - h)} in the second.`], { ...x, lines: [3] });
      if (w === "turn") push(2, x.nx[x.prev] < 0 ? [`${V(x.prev)} thành nút cuối`, `${V(x.prev)} becomes the last node`] : [`${V(x.prev)} quay mũi tên về ${V(x.nx[x.prev])}`, `${V(x.prev)} turns its arrow to ${V(x.nx[x.prev])}`], x.cur >= 0 ? [`Đã nhớ nút kế là ${V(x.cur)} trước khi quay.`, `The next node, ${V(x.cur)}, was saved before the turn.`] : ["Hết nửa sau.", "The second half is done."], { ...x, lines: [4, 5] });
      if (w === "ready") push(2, ["Hai danh sách đều đi xuôi", "Both lists now run forward"], [`Nửa sau giờ bắt đầu từ ${V(back[0])}.`, `The second half now starts at ${V(back[0])}.`], { ...x, lines: [6] });
      if (w === "weave") push(2, [`Nối ${V(x.a)} → ${V(x.b)}`, `Join ${V(x.a)} → ${V(x.b)}`], x.nx[x.b] >= 0 ? [`Rồi ${V(x.b)} trỏ về nút kế của nửa đầu, ${V(x.nx[x.b])}.`, `Then ${V(x.b)} points to the next node of the first half, ${V(x.nx[x.b])}.`] : ["Đó là nút cuối cùng.", "That is the last node."], { ...x, lines: [7, 8, 9, 10] });
    }
    if (!toy) push(2, ["Tìm giữa, đảo, đan", "Find the middle, reverse, weave"], [`${num(n)} nút.`, `${numE(n)} nodes.`], { nx: [], lines: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10] });
    end([`<b>${arrow}</b>.`, `<b>${arrow}</b>.`], ["Ba lượt đi, mỗi lượt <b>O(n)</b>, thêm <b>O(1)</b> bộ nhớ.", "Three passes of <b>O(n)</b> each, with <b>O(1)</b> extra memory."], ["Cần đọc danh sách đơn từ cuối về? <b>Tìm giữa rồi đảo nửa sau</b>. Bài 234 cũng dùng mẹo này.", "Need a singly linked list from the back? <b>Find the middle and reverse the second half</b>. Problem 234 uses the same trick."], { nx: toy ? [...nx] : [], line: true });
    return { answer, steps, A, n, h, order, back, toy };
  },

  draw(st, g, { A, n, h, order, back, toy }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    if (!toy) note("b", ["(danh sách không tiện vẽ)", "(list not practical to draw)"]); else {
      const p = Math.min(62, (W - 16) / n), s = Math.min(38, p * .72), X = (i) => W / 2 + (i - (n - 1) / 2) * p, y1 = 54, y2 = 118, y3 = 182, wove = 2 * (st.wove || 0), full = st.wove && wove >= n - 1;
      const at = (i) => { if (st.line) return [X(order.indexOf(i)), y1]; const o = order.indexOf(i); if (st.wove && (o < wove || full)) return [X(o), y3]; if (st.half && i >= h) return [st.flip ? X(back.indexOf(i)) : X(i), y2]; return [X(i), y1]; };
      A.forEach((v, i) => { const [a, b] = at(i), now = st.slow === i || st.fast === i || st.prev === i || st.a === i || st.b === i, two = st.half || st.line || st.tint; g.box("n" + i, a, b, s, s, { t: String(v), size: Math.min(17, s * .46), bold: true, r: s / 2, c: two && i >= h ? "g3" : "g0", ink: "ink", fill: "tint", on: now }); });
      A.forEach((_, i) => { const j = st.nx[i]; if (j === undefined || j < 0) return; const [a, b] = at(i), [c, d] = at(j), len = Math.hypot(c - a, d - b) || 1, q = s / 2 + 2, hot = st.prev === i || st.a === i || st.b === i; g.line("l" + i, a + (c - a) / len * q, b + (d - b) / len * q, c - (c - a) / len * q, d - (d - b) / len * q, { arrow: true, c: hot ? "g1" : "soft", w: hot ? 3 : 2, bend: Math.abs(a - c) < 1 && Math.abs(b - d) > 80 ? 36 : 0 }); });
      if (st.far && n > 1) g.line("far", X(0), y1 + s / 2 + 8, X(n - 1), y1 + s / 2 + 8, { arrow: true, c: "red", w: 3, bend: -16 });
      if (st.slow !== undefined) { g.text("slow", Math.max(18, X(st.slow)), 12, "slow", { size: 14, bold: true, c: "g1" }); g.line("slowl", X(st.slow), 20, X(st.slow), y1 - s / 2 - 3, { c: "g1", w: 2 }); g.tag("fast", X(st.fast), y1 + s / 2 + 2, y1 + s / 2 + 16, "fast", "g4"); }
      y = 208;
      note("k", st.wove ? ["hàng dưới: phần đã đan xong", "bottom row: the woven part"] : st.half ? ["xanh: nửa đầu    tím: nửa sau", "blue: first half    purple: second half"] : [" ", " "], { size: 13.5 });
    }
    g.text("floor", 0, y, "");
  },
};
