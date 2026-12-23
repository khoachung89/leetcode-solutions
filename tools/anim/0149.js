const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 149, Max Points on a Line. From one point at a time, arrows go to the others, each direction is reduced by its greatest common divisor, and points with the same direction gather on one line. Viewers play, pause, step or scrub, switch language, change speed and try random points.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 1], [3, 2], [5, 3], [4, 1], [2, 3], [1, 4]]] },
    vertical: { name: ["Có đường thẳng đứng", "A vertical line"], input: [[[2, 0], [2, 4], [6, 1], [2, 2], [4, 2]]] },
    cross: { name: ["Hai đường cắt nhau", "Two crossing lines"], input: [[[0, 0], [1, 1], [-1, -1], [2, 2], [1, -1], [2, -2]]] },
  },
  random() {
    const seen = new Set(), out = [], count = 5 + Math.floor(Math.random() * 2);
    while (out.length < count) {
      const p = [Math.floor(Math.random() * 6), Math.floor(Math.random() * 5)];
      if (!seen.has(p.join())) { seen.add(p.join()); out.push(p); }
    }
    return [out];
  },
  code: [
    "if n <= 2: return n",
    "for i in range(n):",
    "    slopes = {}",
    "    for j in range(i + 1, n):",
    "        dx, dy = points[j] - points[i]",
    "        g = gcd(dx, dy); dx //= g; dy //= g",
    ["        # một hướng, một cách viết: dx > 0, hoặc dx = 0 và dy > 0", "        # one spelling per direction: dx > 0, or dx = 0 and dy > 0"],
    "        if dx < 0 or (dx == 0 and dy < 0): dx, dy = -dx, -dy",
    "        slopes[(dx, dy)] = slopes.get((dx, dy), 0) + 1",
    ["    # cộng 1 là chính điểm i", "    # + 1 is point i itself"],
    "    best = max(best, max(slopes.values()) + 1)",
    "return best",
  ],

  record([P]) {
    const n = P.length, steps = [], N = (i) => i < 26 ? String.fromCharCode(65 + i) : "P" + i, M = (x) => x < 0 ? "−" + -x : String(x), pt = (i) => `${N(i)} (${P[i].map(M).join(", ")})`, vec = (v) => `(${v.map(M).join(", ")})`;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, groups: [], ...extra });
    const list = (a) => a.map(N).join(", "), dots = (k) => `${k} ${k === 1 ? "point" : "points"}`;
    const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
    const turn = (i, j) => {
      const raw = [P[j][0] - P[i][0], P[j][1] - P[i][1]], g = gcd(...raw), cut = raw.map((x) => x / g || 0), flip = cut[0] < 0 || cut[0] === 0 && cut[1] < 0;
      return { raw, g, cut, flip, key: flip ? cut.map((x) => -x || 0) : cut };
    };
    // The whole run first, so that the answer can be shown early.
    let best = 0, line = null;
    const rounds = P.map((_, i) => {
      const groups = [];
      for (let j = i + 1; j < n; j++) {
        const t = turn(i, j), g = groups.find((x) => x.key.join() === t.key.join());
        if (g) g.to.push(j); else groups.push({ key: t.key, to: [j] });
      }
      const top = groups.reduce((a, g) => !a || g.to.length > a.to.length ? g : a, null), was = best;
      if (top && top.to.length + 1 > best) { best = top.to.length + 1; line = { key: top.key, at: i, on: [i, ...top.to] }; }
      return { groups, top, was, best };
    });
    const answer = n <= 2 ? n : best;
    if (n <= 2) line = n === 2 ? { key: turn(0, 1).key, at: 0, on: [0, 1] } : { at: 0, on: [0] };
    // Independent check: every pair, every third point, no division.
    if (n > 2 && n <= 30) {
      const times = (x, y) => BigInt(x) * BigInt(y);
      let top = 2;
      for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) top = Math.max(top, P.filter((p) => times(P[b][0] - P[a][0], p[1] - P[a][1]) === times(P[b][1] - P[a][1], p[0] - P[a][0])).length);
      if (top !== answer) throw new Error("recorded run differs from checking every pair");
    }

    push(0, ["Nhiều điểm thẳng hàng nhất", "Most points on one line"], [`Có ${n} điểm trên mặt phẳng, tọa độ là số nguyên. Một đường thẳng đi qua được <b>nhiều nhất bao nhiêu điểm</b>?`, `There ${n === 1 ? "is" : "are"} ${dots(n)} on the plane, with whole-number coordinates. What is the <b>largest number</b> of them on one straight line?`]);
    push(0, [`Ở đây nhiều nhất là ${answer}`, `Here the most is ${answer}`], n > 1 ? [`Đường này đi qua ${list(line.on)}. Các điểm trên đường <b>không cần nằm sát nhau</b>.`, `This line passes through ${list(line.on)}. Points on a line <b>need not be next to each other</b>.`] : ["Một điểm thì luôn nằm trên một đường thẳng nào đó.", "A single point always lies on some line."], { line });
    const pairs = n * (n - 1) / 2;
    push(1, ["Kẻ đường qua từng cặp điểm?", "Draw a line through every pair?"], [`${n} điểm có ${pairs} cặp. Với mỗi cặp lại phải thử cả ${n} điểm xem có nằm trên đường không: ${pairs * n} lần thử, tức <b>O(n³)</b>. 300 điểm là hơn 13 triệu lần.`, `${dots(n)} make${n === 1 ? "s" : ""} ${pairs} pair${pairs === 1 ? "" : "s"}. For each pair, test all ${n} for lying on the line: ${pairs * n} tests, that is <b>O(n³)</b>. For 300 points it is over 13 million.`], { web: n <= 12 });
    push(1, ["So độ dốc bằng số thập phân?", "Compare slopes as decimals?"], ["94911150 / 94911151 và 94911151 / 94911152 là hai độ dốc khác nhau, nhưng máy tính làm tròn ra <b>cùng một số</b>. Đường thẳng đứng thì phải <b>chia cho 0</b>.", "94911150 / 94911151 and 94911151 / 94911152 are different slopes, yet the computer rounds them to <b>the same number</b>. And a vertical line means <b>dividing by 0</b>."]);

    if (n <= 2) {
      push(2, ["Nhiều nhất hai điểm thì xong ngay", "Two points or fewer: done at once"], [`Qua hai điểm luôn có một đường thẳng, nên đáp án chính là số điểm: <b>${n}</b>.`, `Two points always share a line, so the answer is just the number of points: <b>${n}</b>.`], { line, lines: [0] });
    } else {
      push(2, ["Đứng ở một điểm mà nhìn ra", "Stand at one point and look around"], [`Từ ${N(0)}, hai điểm ở <b>cùng một hướng</b> thì cùng nằm trên một đường qua ${N(0)}. Vậy chỉ cần đếm xem hướng nào có nhiều điểm nhất.`, `Seen from ${N(0)}, two points in the <b>same direction</b> lie on one line through ${N(0)}. So just count which direction holds the most points.`], { at: 0, groups: rounds[0].groups, bare: true, lines: [1, 2] });
      push(2, ["Ghi hướng bằng số nguyên", "Write a direction with whole numbers"], ["Hướng là (dx, dy): sang ngang bao nhiêu, lên bao nhiêu. Chia cả hai cho <b>ước chung lớn nhất</b> để (4, 2) và (2, 1) thành một. Đi ngược lại vẫn là đường đó, nên <b>đổi dấu</b> cho dx dương.", "A direction is (dx, dy): how far across, how far up. Divide both by their <b>greatest common divisor</b>, so (4, 2) and (2, 1) become one. Going backwards is the same line, so <b>flip the signs</b> to make dx positive."], { at: 0, lines: [4, 5, 6, 7] });
      const small = n <= 8;
      if (small) for (let j = 1; j < n; j++) {
        const t = turn(0, j), groups = [];
        for (let k = 1; k <= j; k++) { const key = turn(0, k).key, g = groups.find((x) => x.key.join() === key.join()); if (g) g.to.push(k); else groups.push({ key, to: [k] }); }
        const mine = groups.find((x) => x.to.includes(j)), old = mine.to.length > 1;
        const how = [`Bước đi là ${vec(t.raw)}${t.g > 1 ? `, chia cho ${t.g} còn ${vec(t.cut)}` : ", không rút gọn được"}${t.flip ? `, đổi dấu thành ${vec(t.key)}` : ""}.`, `The step is ${vec(t.raw)}${t.g > 1 ? `, divided by ${t.g} gives ${vec(t.cut)}` : ", which cannot be reduced"}${t.flip ? `, flipped to ${vec(t.key)}` : ""}.`];
        push(2, [`Từ ${N(0)} tới ${N(j)}`, `From ${N(0)} to ${N(j)}`], [`${how[0]} ${old ? `Hướng này <b>đã có</b> ${list(mine.to.slice(0, -1))}: giờ là ${mine.to.length} điểm.` : "Đây là một hướng <b>mới</b>."}`, `${how[1]} ${old ? `This direction <b>already has</b> ${list(mine.to.slice(0, -1))}: now ${mine.to.length} points.` : "This is a <b>new</b> direction."}`], { at: 0, to: j, groups, fresh: mine.key.join(), lines: [3, 4, 5, 7, 8] });
      }
      const chip = (b) => [{ c: "g2", t: `best <strong>${b}</strong>` }];
      push(2, [`Xong điểm ${N(0)}`, `Point ${N(0)} is done`], [`Hướng đông nhất có ${rounds[0].top.to.length} điểm (${list(rounds[0].top.to)}). Cộng cả ${N(0)}: <b>${rounds[0].best}</b> điểm trên một đường.`, `The fullest direction has ${dots(rounds[0].top.to.length)} (${list(rounds[0].top.to)}). With ${N(0)} itself: <b>${rounds[0].best}</b> points on one line.`], { at: 0, groups: rounds[0].groups, fresh: rounds[0].top.key.join(), calc: chip(rounds[0].best), lines: [9, 10] });
      if (small) for (let i = 1; i < n - 1; i++) {
        const r = rounds[i], c = r.top.to.length + 1, last = i === n - 2;
        push(2, [`Đứng ở ${N(i)}`, `Stand at ${N(i)}`], [`Chỉ xét các điểm sau ${N(i)}; cặp với điểm trước <b>đã xét rồi</b>. Hướng ${vec(r.top.key)} có ${list(r.top.to)}, cộng ${N(i)} là ${c}${c > r.was ? ", <b>kỷ lục mới</b>" : `, không hơn ${r.was}`}.${last ? ` Điểm ${N(n - 1)} không còn cặp mới.` : ""}`, `Only look at points after ${N(i)}; earlier pairs are <b>already covered</b>. Direction ${vec(r.top.key)} has ${list(r.top.to)}, plus ${N(i)} makes ${c}${c > r.was ? ", <b>a new best</b>" : `, not more than ${r.was}`}.${last ? ` ${N(n - 1)} has no new pairs.` : ""}`], { at: i, groups: r.groups, fresh: r.top.key.join(), calc: chip(r.best), lines: [1, 3, 8, 10] });
      }
    }
    push(3, [`Đáp án: ${answer}`, `Answer: ${answer}`], n > 1 ? [`Đường tốt nhất tìm được khi đứng ở ${N(line.at)}, qua ${list(line.on)}: <b>${answer} điểm</b>.`, `The best line was found from ${N(line.at)}, through ${list(line.on)}: <b>${answer} points</b>.`] : ["Chỉ có một điểm: <b>1</b>.", "There is only one point: <b>1</b>."], { line, lines: [n > 2 ? 11 : 0] });
    push(3, ["Chi phí", "Cost"], ["Mỗi cặp điểm xét một lần, mỗi lần tính một ước chung: <b>O(n² · log C)</b>, C là độ lớn tọa độ. Bảng hướng của một điểm tốn bộ nhớ <b>O(n)</b>.", "Each pair is looked at once, with one common divisor each: <b>O(n² · log C)</b>, where C is the size of the coordinates. The table for one point takes <b>O(n)</b> memory."], { line });
    push(3, ["Điều nên nhớ", "What to remember"], ["Muốn gom các vật “giống nhau”, hãy tìm cho mỗi nhóm <b>một cách viết duy nhất</b>, chính xác, rồi đếm bằng bảng băm. Tránh so sánh số thập phân.", "To group things that are “the same”, find <b>one exact spelling</b> for each group and count with a hash table. Avoid comparing decimals."], { line });
    return { P, n, answer, N, steps, most: Math.max(1, ...rounds.map((r) => r.groups.length)) };
  },

  draw(st, g, { P, n, N, most }) {
    const { W } = g, side = W >= 640, color = ["g0", "g1", "g3", "g4"], M = (x) => x < 0 ? "−" + -x : String(x);
    const xs = P.map((p) => p[0]), ys = P.map((p) => p[1]), lx = Math.min(...xs) - .6, hx = Math.max(...xs) + .6, ly = Math.min(...ys) - .6, hy = Math.max(...ys) + .6;
    const room = side ? Math.min(W - 330, 620) : W - 26, tall = side ? 330 : 236, u = Math.min(room / (hx - lx), tall / (hy - ly), 78), pw = u * (hx - lx), ph = u * (hy - ly), tableW = 270, x0 = side ? (W - pw - tableW - 50) / 2 + 20 : (W - pw) / 2 + 10, y0 = 6;
    const X = (x) => x0 + (x - lx) * u, Y = (y) => y0 + (hy - y) * u;
    g.box("plane", x0 + pw / 2, y0 + ph / 2, pw, ph, { r: 4, layer: 0, fill: "none" });
    if (hx - lx < 16 && hy - ly < 16) {
      for (let x = Math.ceil(lx); x <= hx; x++) { g.line("gx" + x, X(x), y0, X(x), y0 + ph, { c: "line", w: 1 }); g.text("tx" + x, X(x), y0 + ph + 13, M(x), { size: 13 }); }
      for (let y = Math.ceil(ly); y <= hy; y++) { g.line("gy" + y, x0, Y(y), x0 + pw, Y(y), { c: "line", w: 1 }); g.text("ty" + y, x0 - 11, Y(y), M(y), { size: 13 }); }
    }
    // The whole line through a point in a direction, cut at the edges of the plane.
    const through = (key, i, [dx, dy], o) => {
      const [px, py] = P[i], cut = (s) => Math.min(dx * s > 0 ? (hx - px) / (dx * s) : dx * s < 0 ? (lx - px) / (dx * s) : Infinity, dy * s > 0 ? (hy - py) / (dy * s) : dy * s < 0 ? (ly - py) / (dy * s) : Infinity), a = cut(1), b = cut(-1);
      g.line(key, X(px - dx * b), Y(py - dy * b), X(px + dx * a), Y(py + dy * a), { layer: 1, ...o });
    };
    if (st.web) P.forEach((p, i) => P.slice(i + 1).forEach((q, k) => through(`w${i}-${k}`, i, [q[0] - p[0], q[1] - p[1]], { c: "soft", w: 1.5 })));
    if (st.line?.key) through("best", st.line.at, st.line.key, { c: "g2", w: 5 });
    const of = {};
    st.groups.forEach((q, k) => {
      const c = color[k % 4], hot = st.fresh === q.key.join();
      q.to.forEach((j) => { of[j] = c; });
      if (!st.bare) through("l" + st.at + "," + q.key, st.at, q.key, { c, w: hot ? 5 : 2, dash: k > 3 });
      else q.to.forEach((j) => g.line("ray" + j, X(P[st.at][0]), Y(P[st.at][1]), X(P[j][0]), Y(P[j][1]), { c, w: 3, layer: 1 }));
    });
    if (st.to !== undefined) {
      const [ax, ay] = P[st.at], [bx, by] = P[st.to];
      if (ax !== bx && ay !== by) {
        g.line("dx", X(ax), Y(ay), X(bx), Y(ay), { c: "red", w: 2, dash: true, layer: 1 });
        g.line("dy", X(bx), Y(ay), X(bx), Y(by), { c: "red", w: 2, dash: true, layer: 1 });
      }
    }
    const d = Math.min(28, Math.max(22, u * .55));
    P.forEach((p, i) => {
      const at = st.at === i, to = st.to === i, good = st.line?.on.includes(i), past = st.at > i;
      g.box("p" + i, X(p[0]), Y(p[1]), d, d, { r: d / 2, t: N(i), size: 15, bold: true, layer: 2, c: at || to ? "red" : good ? "g2" : of[i] || (past ? "line" : "soft"), ink: past && !good ? "soft" : undefined, fill: at || good ? "solid" : "pane", edge: 2, on: to || at });
    });
    // The table of directions of the current point.
    const tx = side ? x0 + pw + 40 : 2, ty = side ? y0 + 12 : y0 + ph + 40;
    if (st.groups.length && !st.bare) {
      g.text("th", tx, ty, [`từ ${N(st.at)}: hướng, các điểm, số điểm`, `from ${N(st.at)}: direction, points, count`], { a: "start", size: 14 });
      const cw = side ? tableW : (W - 4) / 2, rh = side ? 40 : 32;
      st.groups.forEach((q, k) => {
        const hot = st.fresh === q.key.join(), cx = tx + (side ? 0 : k % 2 * cw), cy = ty + (side ? 33 : 26) + (side ? k : Math.floor(k / 2)) * rh, c = color[k % 4];
        g.box("r" + q.key, cx + cw / 2 - 2, cy, cw - 6, rh - 5, { c: hot ? c : "line", on: hot, fill: hot ? "tint" : "pane" });
        g.line("rs" + q.key, cx + 8, cy, cx + 24, cy, { c, w: 5, layer: 2, dash: k > 3 });
        g.text("rk" + q.key, cx + 30, cy, `(${q.key.map(M).join(", ")})`, { a: "start", size: 15, c: "ink", bold: hot });
        g.text("rp" + q.key, cx + (side ? 110 : 84), cy, q.to.map(N).join(side ? ", " : " "), { a: "start", size: side ? 15 : 14 });
        g.text("rn" + q.key, cx + cw - 16, cy, q.to.length, { size: 17, bold: true, c: hot ? c : "ink" });
      });
    }
    g.text("floor", 0, Math.max(y0 + ph + 14, n > 2 ? side ? ty + 33 + (most - .5) * 40 : ty + 26 + (Math.ceil(most / 2) - .6) * 32 : 0), "");
  },
};
