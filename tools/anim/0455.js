const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 455, Assign Cookies. Children and cookies are sorted, and each cookie goes to the least greedy child still waiting. Viewers play, pause, step or scrub, switch language, change speed and try random cookies. It reads like a greedy matching visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[10, 9, 8, 7], [5, 6, 7, 8]] },
    more: { name: ["Dư bánh", "Plenty of cookies"], input: [[1, 2], [1, 2, 3]] },
    small: { name: ["Bánh quá nhỏ", "Cookies too small"], input: [[5], [1, 2, 3, 4]] },
  },
  random() { const f = (m) => Array.from({ length: m + Math.floor(Math.random() * 5) }, () => 1 + Math.floor(Math.random() * 9)); return [f(2), f(1)]; },
  code: [
    "g.sort()",
    "s.sort()",
    "child = 0",
    "for size in s:",
    "    if child < len(g) and size >= g[child]:",
    "        child += 1",
    "return child",
  ],

  record([kids, cookies]) {
    // Each item keeps its first position so that sorting can be shown as movement.
    const order = (list) => list.map((v, k) => ({ v, k })).sort((a, b) => a.v - b.v || a.k - b.k), A = order(kids), B = order(cookies), steps = [], pairs = [], bad = [];
    // Reference answer: the largest m such that the m largest cookies feed the m least greedy children.
    let plain = 0;
    for (let m = 1; m <= Math.min(A.length, B.length); m++) if (A.slice(0, m).every((x, k) => B[B.length - m + k].v >= x.v)) plain = m;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, pairs: pairs.map((p) => [...p]), bad: [...bad], sorted: part > 1, ...extra }), sum = () => [{ c: "g2", t: [`no bụng <strong>${pairs.length}</strong>`, `content <strong>${pairs.length}</strong>`] }];

    push(0, ["Chia bánh cho các bé", "Hand out cookies to children"], ["Mỗi bé cần bánh có cỡ <b>ít nhất bằng độ thèm</b> của mình, và nhận nhiều nhất một cái. Làm vui được nhiều nhất mấy bé?", "Each child needs a cookie <b>at least as big as their greed</b> and gets at most one. How many can be made content?"]);
    push(0, [`Ở đây nhiều nhất ${plain} bé`, `Here at most ${plain}`], [`Có ${kids.length} bé và ${cookies.length} cái bánh.`, `There ${kids.length === 1 ? "is 1 child" : `are ${kids.length} children`} and ${cookies.length} cookie${cookies.length === 1 ? "" : "s"}.`]);
    push(1, ["Đưa bánh to cho bé dễ tính?", "Give a big cookie to an easy child?"], ["Phí: bé thèm nhiều sau đó <b>không còn bánh đủ to</b>.", "A waste: a greedier child may then find <b>no cookie big enough</b>."]);
    push(1, ["Bánh nhỏ nhất đi trước", "The smallest cookie goes first"], ["Nếu nó không đủ cho bé <b>dễ tính nhất</b> thì không đủ cho ai cả. Nếu đủ, cho bé đó là <b>ít phí nhất</b>.", "If it cannot please the <b>least greedy</b> child, it pleases nobody. If it can, that is <b>the least wasteful use</b>."]);

    push(2, ["Sắp xếp cả hai", "Sort both"], ["Bé dễ tính và bánh nhỏ đứng <b>bên trái</b>.", "Easy children and small cookies stand <b>on the left</b>."], { calc: sum(), lines: [0, 1, 2] });
    B.forEach(({ v }, c) => {
      const child = pairs.length;
      if (child >= A.length) {
        bad.push(c);
        push(2, [`Bánh ${v}: không còn bé nào chờ`, `Cookie ${v}: nobody is waiting`], ["Mọi bé đều đã có bánh. Bánh này để dư.", "Every child has a cookie. This one is left over."], { c, calc: sum(), lines: [3, 4] });
        return;
      }
      const need = A[child].v, ok = v >= need;
      if (ok) pairs.push([child, c]); else bad.push(c);
      push(2, ok ? [`Bánh ${v} đủ cho bé thèm ${need}`, `Cookie ${v} suits greed ${need}`] : [`Bánh ${v} quá nhỏ cho bé thèm ${need}`, `Cookie ${v} is too small for greed ${need}`], ok ? [`${v} ≥ ${need}. Sang bé tiếp theo.`, `${v} ≥ ${need}. On to the next child.`] : ["Các bé sau còn thèm hơn, nên <b>bỏ luôn cái bánh này</b>.", "The later children want even more, so <b>drop this cookie for good</b>."], { c, child, ok, calc: sum(), lines: ok ? [3, 4, 5] : [3, 4] });
    });
    const answer = pairs.length;
    if (answer !== plain) throw new Error("recorded run differs from the largest feasible count");

    push(3, ["Xong", "Done"], [`Trả về <b>${answer}</b>.`, `Return <b>${answer}</b>.`], { lines: [6] });
    push(3, ["Chi phí", "Cost"], ["Sắp xếp là phần tốn nhất: thời gian <b>O(n log n + m log m)</b>. Lượt chia bánh chỉ <b>O(m)</b>.", "Sorting dominates: <b>O(n log n + m log m)</b> time. Handing out takes only <b>O(m)</b>."]);
    push(3, ["Điều nên nhớ", "What to remember"], ["Ghép hai nhóm theo ngưỡng: <b>sắp xếp cả hai rồi đi hai con trỏ</b>, luôn dùng thứ nhỏ nhất vừa đủ.", "Matching two groups by a threshold: <b>sort both and walk two pointers</b>, always using the smallest thing that fits."]);
    return { kids, cookies, A, B, answer, steps };
  },

  draw(st, g, { kids, cookies, A, B }) {
    const { W } = g, n = Math.max(kids.length, cookies.length, 4), pitch = Math.min(76, (W - 8) / n), c = Math.min(50, pitch - 6), y1 = 56, y2 = 188, X = (k, len) => W / 2 + (k - (len - 1) / 2) * pitch, size = (v) => Math.min(c * .44, (c - 6) / String(v).length * 1.7);
    g.text("la", W / 2, 14, ["độ thèm của các bé", "greed of the children"], { size: 15, c: "g0" });
    g.text("lb", W / 2, y2 + c / 2 + 20, cookies.length ? ["cỡ bánh", "cookie sizes"] : ["không có bánh", "no cookies"], { size: 15, c: "g1" });
    A.forEach(({ v, k }, r) => { const fed = st.pairs.some((p) => p[0] === r), now = st.child === r; g.box("a" + k, X(st.sorted ? r : k, kids.length), y1, c, c, { t: String(v), size: size(v), r: c / 2, c: now && !st.ok ? "red" : fed ? "g2" : "g0", fill: fed ? "tint" : "pane", on: now }); });
    B.forEach(({ v, k }, r) => { const used = st.pairs.some((p) => p[1] === r), bad = st.bad.includes(r), now = st.c === r; g.box("b" + k, X(st.sorted ? r : k, cookies.length), y2, c, c, { t: String(v), size: size(v), c: used ? "g2" : now ? "red" : "g1", fill: used ? "tint" : "pane", on: now, dim: bad && !now && .35 }); });
    st.pairs.forEach(([a, b]) => g.line("p" + a, X(a, kids.length), y1 + c / 2 + 4, X(b, cookies.length), y2 - c / 2 - 4, { c: "g2", w: st.child === a ? 4 : 2 }));
    if (st.child !== undefined && !st.ok) g.line("no", X(st.child, kids.length), y1 + c / 2 + 4, X(st.c, cookies.length), y2 - c / 2 - 4, { c: "red", dash: true });
    g.text("floor", 0, y2 + c / 2 + 32, "");
  },
};
