const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 514, Freedom Trail. A ring of letters turns under a pointer while a small table keeps the cheapest way to have each copy of the current letter on top. Viewers play, pause, step or scrub, switch language, change speed and try random rings. It reads like a dynamic programming visualizer.",
  limit: 60,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["caacbdab", "adc"] },
    godding: { name: ["godding, gd", "godding, gd"], input: ["godding", "gd"] },
    same: { name: ["Nhiều chữ giống nhau", "Many equal letters"], input: ["abbaba", "bab"] },
  },
  random() {
    const n = 5 + Math.floor(Math.random() * 4), ring = Array.from({ length: n }, () => "abcd"[Math.floor(Math.random() * 4)]);
    return [ring.join(""), Array.from({ length: 2 + Math.floor(Math.random() * 2) }, () => ring[Math.floor(Math.random() * n)]).join("")];
  },
  code: [
    "cost = {0: 0}",
    "for ch in key:",
    "    next_cost = {}",
    "    for j in positions[ch]:",
    '        best = float("inf")',
    "        for p, c in cost.items():",
    "            d = abs(p - j)",
    "            best = min(best, c + min(d, n - d))",
    "        next_cost[j] = best",
    "    cost = next_cost",
    "return min(cost.values()) + len(key)",
  ],

  record([ring, key]) {
    const n = ring.length, m = key.length, steps = [], where = {};
    [...ring].forEach((c, i) => { (where[c] ??= []).push(i); });
    const dist = (p, j) => Math.min(Math.abs(p - j), n - Math.abs(p - j));
    const T = (d) => `${d} turn${d === 1 ? "" : "s"}`;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, top: 0, rows: 0, ...extra });
    // How the ring moves to bring j on top when p is there. Letters are written clockwise.
    const turn = (p, j) => { const d = dist(p, j), ahead = (j - p + n) % n; return d === 0 ? ["không cần xoay", "no turn needed"] : ahead === d ? [`xoay ngược chiều kim đồng hồ ${d} bước`, `turn ${d} step${d === 1 ? "" : "s"} anticlockwise`] : [`xoay theo chiều kim đồng hồ ${d} bước`, `turn ${d} step${d === 1 ? "" : "s"} clockwise`]; };

    // The table: rows[r][j] = [cost, best previous position].
    const rows = [{ 0: [0, null] }];
    for (const ch of key) {
      const next = {};
      for (const j of where[ch]) {
        let best = null;
        for (const p in rows.at(-1)) { const c = rows.at(-1)[p][0] + dist(+p, j); if (!best || c < best[0]) best = [c, +p]; }
        next[j] = best;
      }
      rows.push(next);
    }
    const end = Object.keys(rows[m]).map(Number).reduce((a, b) => rows[m][b][0] < rows[m][a][0] ? b : a), turns = rows[m][end][0], answer = turns + m;
    const path = [end];
    for (let r = m; r; r--) path.unshift(rows[r][path[0]][1]);
    const greedy = [0];
    let far = 0;
    for (const ch of key) { const p = greedy.at(-1), j = where[ch].reduce((a, b) => dist(p, b) < dist(p, a) ? b : a); far += dist(p, j); greedy.push(j); }
    const long = (x) => x.length > 10 ? x.slice(0, 10) + "…" : x;

    push(0, ["Xoay vòng để đánh vần", "Turn the ring to spell"], [`Xoay vòng để chữ cần tìm lên đỉnh, rồi bấm nút. Mỗi bước xoay tính 1, mỗi lần bấm tính 1. Từ cần đánh vần: <b>${long(key)}</b>.`, `Turn the ring until the letter you need is on top, then press the button. Each step of turning costs 1, each press costs 1. The word is <b>${long(key)}</b>.`]);
    push(0, [`Ít nhất ${answer} thao tác`, `At least ${answer} actions`], [`Số lần bấm luôn là <b>${m}</b>, bằng độ dài từ. Phần tiết kiệm được chỉ là số bước xoay: ở đây ít nhất là <b>${turns}</b>.`, `There ${m === 1 ? "is" : "are"} always <b>${m}</b> press${m === 1 ? "" : "es"}, one per letter. Only the turning can be reduced: here at least <b>${T(turns)}</b>.`]);
    push(1, ["Luôn chọn chữ gần nhất?", "Always the nearest letter?"], far > turns
      ? [`Mỗi lần cứ xoay tới bản gần nhất thì tốn <b>${far}</b> bước, trong khi tốt nhất là <b>${turns}</b>. Gần bây giờ nhưng có thể <b>xa chữ kế tiếp</b>.`, `Always turning to the nearest copy costs <b>${T(far)}</b>, while the best is <b>${turns}</b>. Close now can mean <b>far from the next letter</b>.`]
      : [`Ở ví dụ này cách đó cũng ra <b>${far}</b> bước, nhưng không phải lúc nào cũng vậy: gần bây giờ có thể <b>xa chữ kế tiếp</b>.`, `On this example it also gives <b>${T(far)}</b>, but not always: close now can mean <b>far from the next letter</b>.`], { path: greedy, way: true, top: greedy[m] });
    let ways = 1n;
    for (const ch of key) ways *= BigInt(where[ch].length);
    push(1, ["Thử mọi cách chọn", "Try every choice"], [`Mỗi chữ có thể lấy ở nhiều vị trí. Ở đây có <b>${ways}</b> cách. Từ dài 100, mỗi chữ có 3 bản thì là <b>3¹⁰⁰</b> cách.`, `Each letter can come from several positions. Here there ${ways === 1n ? "is" : "are"} <b>${ways}</b> way${ways === 1n ? "" : "s"}. A word of 100 letters with 3 copies each has <b>3¹⁰⁰</b>.`], { all: true });

    push(2, ["Chỉ cần nhớ vị trí trên đỉnh", "Only the top position matters"], ["Sau khi đánh vần được vài chữ, phần còn lại chỉ phụ thuộc <b>ô nào đang ở đỉnh</b>. Nên với mỗi ô như vậy, chỉ giữ <b>chi phí xoay ít nhất</b>.", "After some letters, what remains depends only on <b>which position is on top</b>. So for each such position, keep just the <b>fewest turns</b>."]);
    push(2, ["Lúc đầu", "At the start"], ["Vị trí 0 đang ở đỉnh, chưa xoay bước nào: chi phí 0. Bảng có một hàng cho mỗi chữ của từ, một cột cho mỗi vị trí trên vòng.", "Position 0 is on top and nothing has turned: cost 0. The table has one row per letter of the word and one column per ring position."], { lines: [0], hot: [0, 0] });
    for (let r = 1; r <= m; r++) {
      const ch = key[r - 1], prev = Object.keys(rows[r - 1]).map(Number);
      where[ch].forEach((j, k) => {
        const [c, p] = rows[r][j], d = dist(p, j), w = turn(p, j);
        push(2, [`Chữ ${ch} ở vị trí ${j}: ${c}`, `Letter ${ch} at position ${j}: ${c}`], prev.length > 1
          ? [`Có thể đến từ ${prev.length} vị trí. Rẻ nhất là từ ${p}: đã tốn ${rows[r - 1][p][0]}, ${w[0]}, tổng <b>${c}</b>.`, `It can be reached from ${prev.length} positions. The cheapest is ${p}: ${rows[r - 1][p][0]} so far, ${w[1]}, total <b>${c}</b>.`]
          : [`Chỉ có thể đến từ vị trí ${p}: đã tốn ${rows[r - 1][p][0]}, ${w[0]}, tổng <b>${c}</b>.`, `It can only be reached from position ${p}: ${rows[r - 1][p][0]} so far, ${w[1]}, total <b>${c}</b>.`],
          { rows: r, upto: k, top: p, aim: j, hot: [r, j], from: prev, lines: [1, 2, 3, 4, 5, 6, 7, 8], calc: prev.slice(0, 4).map((q) => ({ c: q === p ? "g2" : "g0", t: [`từ ${q}: ${rows[r - 1][q][0]} + ${dist(q, j)} = <strong>${rows[r - 1][q][0] + dist(q, j)}</strong>`, `from ${q}: ${rows[r - 1][q][0]} + ${dist(q, j)} = <strong>${rows[r - 1][q][0] + dist(q, j)}</strong>`] })) });
      });
    }
    push(2, ["Chọn số nhỏ nhất ở hàng cuối", "Take the least in the last row"], [`Ít bước xoay nhất là <b>${turns}</b>. Lần ngược các mũi tên để biết phải đi qua những vị trí nào.`, `The fewest turns is <b>${turns}</b>. Follow the arrows back to see which positions were used.`], { rows: m, path, top: path[m], lines: [10] });
    let sum = 0;
    for (let r = 1; r <= m && m <= 8; r++) {
      const w = turn(path[r - 1], path[r]);
      sum += dist(path[r - 1], path[r]) + 1;
      push(2, [`Đi thật: chữ ${key[r - 1]}`, `For real: letter ${key[r - 1]}`], [`Từ vị trí ${path[r - 1]}, ${w[0]} để vị trí ${path[r]} lên đỉnh, rồi bấm nút. Tổng cộng đã <b>${sum}</b> thao tác.`, `From position ${path[r - 1]}, ${w[1]} so position ${path[r]} is on top, then press. That makes <b>${sum}</b> action${sum === 1 ? "" : "s"} so far.`], { rows: m, path: path.slice(0, r + 1), top: path[r], press: true, lines: [10] });
    }
    if (m <= 8 && sum !== answer) throw new Error("the replayed path does not cost the answer");
    const last = { rows: m, path, top: path[m], lines: [10] };
    push(3, ["Đáp án", "Answer"], [`${turns} bước xoay + ${m} lần bấm = <b>${answer}</b>.`, `${T(turns)} + ${m} press${m === 1 ? "" : "es"} = <b>${answer}</b>.`], last);
    push(3, ["Chi phí", "Cost"], ["Mỗi chữ chỉ so các vị trí của nó với các vị trí của chữ trước: nhiều nhất <b>O(m · n²)</b> thời gian, với n, m ≤ 100 là rất nhẹ. Bộ nhớ O(n).", "Each letter only compares its positions with those of the previous letter: at most <b>O(m · n²)</b> time, tiny for n, m ≤ 100. Memory is O(n)."], last);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi chọn tham lam bị sai vì lựa chọn hôm nay ảnh hưởng ngày mai, hãy hỏi: <b>ngày mai cần biết gì về hôm nay?</b> Đó là trạng thái của quy hoạch động.", "When greedy fails because today's choice affects tomorrow, ask: <b>what does tomorrow need to know about today?</b> That is the state of the dynamic program."], last);
    return { answer, steps, n, m, ring, key, table: rows, where };
  },

  draw(st, g, { n, m, ring, key, table, where }) {
    const { W } = g, wide = W > 600, R = wide ? 112 : 66, ringW = wide ? 330 : W, cy = wide ? 176 : 109, node = Math.min(wide ? 42 : 30, 2 * R * Math.sin(Math.PI / Math.max(n, 3)) - 3);
    const label = wide ? 60 : 38, pitch = Math.min(wide ? 62 : 44, ((wide ? W - ringW - 30 : W) - label - 4) / n), total = wide ? ringW + 30 + label + pitch * n : W, left = (W - total) / 2, cx = wide ? left + ringW / 2 : W / 2;
    const angle = (p) => (p - st.top) / n * 2 * Math.PI - Math.PI / 2, at = (p, r) => [cx + Math.cos(angle(p)) * r, cy + Math.sin(angle(p)) * r];
    // The ring and its pointer.
    g.box("ring", cx, cy, 2 * R, 2 * R, { r: R, fill: "none", c: "line", edge: 2, layer: 0 });
    g.line("needle", cx, cy - R - node / 2 - 22, cx, cy - R - node / 2 - 4, { c: "red", w: 4, arrow: true });
    if (st.press) g.text("press", cx + 14, cy - R - node / 2 - 16, ["bấm nút", "press"], { a: "start", c: "red", bold: true, size: 14 });
    [...ring].forEach((ch, p) => {
      const [x, y] = at(p, R), [ix, iy] = at(p, R - node / 2 - 11), aim = st.aim === p, top = st.top === p;
      g.box("r" + p, x, y, node, node, { t: ch, r: node / 2, size: node * .52, c: aim ? "g2" : top ? "red" : "soft", fill: aim || top ? "tint" : "pane", on: aim || top });
      g.text("ri" + p, ix, iy, p, { size: 13 });
    });
    if (st.aim !== undefined && st.aim !== st.top) {
      const r = R - node / 2 - 24, [x1, y1] = at(st.top, r), [x2, y2] = at(st.aim, r);
      g.line("go", x2, y2, x1, y1, { c: "g2", w: 3, arrow: true });
    }
    // The table: one row per letter of the word, one column per ring position.
    const tx = wide ? left + ringW + 30 : (W - label - pitch * n) / 2, X = (p) => tx + label + (p + .5) * pitch, ty = wide ? Math.max(24, cy - (m + 1) * 25 - 10) : cy + R + node / 2 + 16, rowH = wide ? 54 : 37, c = Math.min(wide ? 40 : 28, pitch - 4), Y = (r) => ty + (wide ? 32 : 26) + r * rowH;
    [...ring].forEach((ch, p) => g.text("h" + p, X(p), ty, ch + p, { size: 14, c: st.top === p ? "red" : "soft", bold: st.top === p }));
    const inPath = (r, p) => st.path && st.path[r] === p;
    for (let r = 0; r <= m; r++) {
      const now = st.hot?.[0] === r;
      g.text("k" + r, tx + label / 2 - 4, Y(r), r ? key[r - 1] : ["đầu", "start"], { size: r ? 20 : 14, bold: r > 0, c: now ? "red" : "ink" });
      g.line("rule" + r, tx + label - 4, Y(r) + rowH / 2, X(n - 1) + pitch / 2, Y(r) + rowH / 2, { c: "line", w: 1 });
      for (const p of r ? where[key[r - 1]] : [0]) {
        const known = st.way ? inPath(r, p) : r < st.rows || r === 0 || r === st.rows && (st.upto === undefined || where[key[r - 1]].indexOf(p) <= st.upto);
        const hot = st.hot && st.hot[0] === r && st.hot[1] === p, on = inPath(r, p), src = st.from && r === st.hot[0] - 1 && p === st.top;
        g.box(`c${r}-${p}`, X(p), Y(r), c, c, { t: st.way || st.all || !known ? "" : table[r][p][0], size: 17, c: hot ? "g2" : src ? "red" : on ? st.way ? "g1" : "g0" : "soft", fill: hot || src || on ? "tint" : known ? "pane" : "none", on: hot || on || src, dash: !known, r: 8 });
        if (r && st.all) for (const q of r > 1 ? where[key[r - 2]] : [0]) g.line(`e${r}-${q}-${p}`, X(q), Y(r - 1) + c / 2, X(p), Y(r) - c / 2, { c: "g1", w: 1.5 });
        else if (r && known && !st.way && !hot) g.line(`e${r}-${table[r][p][1]}-${p}`, X(table[r][p][1]), Y(r - 1) + c / 2, X(p), Y(r) - c / 2 - 1, { c: on ? "g0" : "soft", w: on ? 4 : 1.5, dim: st.path && !on });
      }
    }
    if (st.way) for (let r = 1; r <= m; r++) g.line(`e${r}-${st.path[r - 1]}-${st.path[r]}`, X(st.path[r - 1]), Y(r - 1) + c / 2, X(st.path[r]), Y(r) - c / 2 - 1, { c: "g1", w: 4 });
    if (st.from) for (const q of st.from) g.line(`e${st.hot[0]}-${q}-${st.hot[1]}`, X(q), Y(st.hot[0] - 1) + c / 2, X(st.hot[1]), Y(st.hot[0]) - c / 2 - 1, { c: q === st.top ? "g2" : "soft", w: q === st.top ? 4 : 2, dash: q !== st.top });
    g.text("floor", 0, Math.max(cy + R + node / 2, Y(m) + c / 2), "");
  },
};
