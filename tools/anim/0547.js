const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 547, Number of Provinces. Every city starts as its own province. Each connection either joins two provinces into one, so the count falls by 1, or lies inside one province and changes nothing. Viewers play, pause, step or scrub, switch language, change speed and try random up to seven cities.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 0, 0, 1, 0, 0, 0], [0, 1, 0, 0, 1, 0, 1], [0, 0, 1, 0, 0, 0, 0], [1, 0, 0, 1, 0, 1, 0], [0, 1, 0, 0, 1, 0, 1], [0, 0, 0, 1, 0, 1, 0], [0, 1, 0, 0, 1, 0, 1]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 1, 0], [1, 1, 0], [0, 0, 1]]] },
    ex1: { name: ["Không ai nối với ai", "Nobody connected"], input: [[[1, 0, 0], [0, 1, 0], [0, 0, 1]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(1, 7), M = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? 1 : 0))), k = r(0, n); for (let q = 0; q < k; q++) { const a = r(0, n - 1), b = r(0, n - 1); M[a][b] = M[b][a] = 1; } return [M];
  },
  code: [
    ["cha[i] = i với mọi thành phố,   tỉnh = n", "parent[i] = i for every city,   provinces = n"],
    ["với mỗi ô 1 ở nửa trên (i < j):", "for each 1 in the upper half (i < j):"],
    ["    a = gốc(i), b = gốc(j)", "    a = root(i), b = root(j)"],
    ["    nếu a ≠ b:     cha[a] = b, tỉnh −= 1", "    if a ≠ b:     parent[a] = b, provinces −= 1"],
    ["trả về tỉnh", "return provinces"],
  ],

  record([M]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = M.length, p = Array.from({ length: n }, (_, i) => i), f = (x) => { while (p[x] !== x) x = p[x]; return x; }, E = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (M[i][j]) E.push([i, j]); let c = n; const lab = Array.from({ length: n }, (_, i) => i), sn = () => ({ L: [...lab], c }); const T = []; const s0 = sn(); E.forEach(([a, b]) => { const x = f(a), z = f(b), same = x === z; if (!same) { p[x] = z; c--; const lo = Math.min(lab[a], lab[b]), hi = Math.max(lab[a], lab[b]); for (let q = 0; q < n; q++) if (lab[q] === hi) lab[q] = lo; } T.push({ same, ...sn() }); }); const answer = c, fin = sn();
    push(0, ["Có bao nhiêu tỉnh?", "How many provinces?"], ["Ô <b>1</b> ở hàng i, cột j: hai thành phố i và j nối nhau. Nối được với nhau, dù phải <b>đi qua thành phố khác</b>, thì cùng một tỉnh.", "A <b>1</b> in row i, column j: cities i and j are connected. Cities that can reach each other, even <b>through other cities</b>, form one province."], { ...s0, k: -1 });
    push(0, [`${answer} tỉnh`, `${answer} province${es(answer)}`], [answer === n ? "Không thành phố nào nối với nhau, mỗi nơi một tỉnh." : "Mỗi màu là một tỉnh; thành phố không tô màu tự là một tỉnh.", answer === n ? "No two cities are connected, so each is its own province." : "Each colour is one province; a city without colour is a province by itself."], { ...fin, k: -1, all: 1 });
    push(1, ["Lấy số thành phố trừ số đường nối?", "Cities minus connections?"], [n - E.length === answer ? `${n} − ${E.length} = ${n - E.length}, ở đây tình cờ đúng. Nhưng thêm một đường <b>trong cùng một tỉnh</b> là sai ngay: nó không gộp thêm gì.` : `${n} − ${E.length} = ${n - E.length}, <b>sai</b>. Đường nối giữa hai thành phố <b>đã cùng tỉnh</b> không gộp thêm gì cả.`, n - E.length === answer ? `${n} − ${E.length} = ${n - E.length}, right here by luck. Add one more link <b>inside a province</b> and it is wrong: that joins nothing.` : `${n} − ${E.length} = ${n - E.length}, which is <b>wrong</b>. A link between two cities <b>already in one province</b> joins nothing.`], { ...s0, k: -1, all: 1 });
    push(2, [`Bắt đầu với ${n} tỉnh`, `Start with ${n} province${es(n)}`], ["Mỗi thành phố một tỉnh. Bảng đối xứng nên chỉ đọc <b>nửa trên</b>. Mỗi tỉnh có một <b>gốc</b> để so: cùng gốc là cùng tỉnh.", "Each city is a province. The table is symmetric, so only read the <b>upper half</b>. Each province has a <b>root</b>: same root, same province."], { ...s0, k: -1, lines: [0] });
    E.forEach(([a, b], k) => { const t = T[k]; push(2, t.same ? [`${a} và ${b}: đã cùng tỉnh`, `${a} and ${b}: already together`] : [`${a} và ${b}: gộp hai tỉnh`, `${a} and ${b}: join two provinces`], t.same ? [`Cùng gốc nên không đổi gì. Vẫn <b>${t.c}</b> tỉnh.`, `Same root, so nothing changes. Still <b>${t.c}</b>.`] : [`Khác gốc: nối gốc này vào gốc kia. Còn <b>${t.c}</b> tỉnh.`, `Different roots: hang one under the other. <b>${t.c}</b> left.`], { L: t.L, c: t.c, k, lines: t.same ? [1, 2] : [1, 2, 3] }); });
    end([`Có <b>${answer}</b> tỉnh.`, `There ${answer === 1 ? "is" : "are"} <b>${answer}</b> province${es(answer)}.`], ["Đọc nửa bảng: <b>O(n²)</b>, tìm gốc gần như tức thì.", "Read half the table: <b>O(n²)</b>; finding roots is almost free."], ["Đếm nhóm nối nhau: bắt đầu từ n, <b>mỗi lần gộp thật thì bớt 1</b>.", "Counting connected groups: start at n, <b>minus 1 for each real join</b>."], { ...fin, k: -1, all: 1 });
    return { answer, steps, M, n, E, answer };
  },

  draw(st, g, { M, n, E, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const hw = Math.min(190, W / 2 - 6), y0 = y + 14, sz = Math.min(24, (hw - 22) / n), pal = ["g0", "g1", "g2", "g3", "g4"], cnt = {}; st.L.forEach((v) => { cnt[v] = (cnt[v] || 0) + 1; }); const col = (i) => (cnt[st.L[i]] > 1 ? pal[st.L[i] % 5] : ""); const cur = E[st.k];
    const P = M.map((_, i) => { const a = -Math.PI / 2 + (2 * Math.PI * i) / n; return n === 1 ? [0.5, 0.5, "0"] : [0.5 + 0.5 * Math.cos(a), 0.5 + 0.5 * Math.sin(a), String(i)]; });
    const mid = W / 2, X0 = mid - hw - 2; const H = 150, cx = X0 + hw / 2, R = Math.min(62, hw / 2 - 16), cy = y0 + H / 2 + 4, PX = (i) => cx + (P[i][0] - 0.5) * 2 * R, PY = (i) => cy + (P[i][1] - 0.5) * 2 * R; E.forEach(([a, b], k) => { const on = k === st.k, seen = st.all || k <= st.k; g.line("e" + k, PX(a), PY(a), PX(b), PY(b), { c: on ? "g1" : seen ? "ink" : "line", w: on ? 4 : 2 }); });
    for (let i = 0; i < n; i++) { const c = col(i), on = !!cur && cur.includes(i); g.box("n" + i, PX(i), PY(i), 28, 28, { t: String(i), size: 14, bold: true, r: 14, c: c || "soft", fill: c ? "solid" : "pane", on }); }
    const mx = mid + 22 + (hw - 22 - n * sz) / 2, my = cy - (n * sz) / 2 + 8; for (let i = 0; i < n; i++) { g.text("r" + i, mx - 9, my + (i + 0.5) * sz, String(i), { size: 11, c: "soft" }); g.text("c" + i, mx + (i + 0.5) * sz, my - 9, String(i), { size: 11, c: "soft" }); for (let j = 0; j < n; j++) { const on = !!cur && cur[0] === i && cur[1] === j, v = M[i][j]; g.box("m" + i + "_" + j, mx + (j + 0.5) * sz, my + (i + 0.5) * sz, sz - 2, sz - 2, { t: String(v), size: 12, bold: v === 1, r: 3, c: on ? "g1" : v && i !== j ? "g0" : "soft", fill: on ? "solid" : v && i !== j ? "tint" : "none", dim: j < i }); } }
    y = y0 + H + 26; note("ct", st.k < 0 && !st.lines && !st.done && st.c === n && n > 1 ? [" ", " "] : [`số tỉnh: ${st.c}`, `provinces: ${st.c}`], { size: 15, bold: true });
    if (st.done) ans([`${answer} tỉnh`, `${answer} province${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
