const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2146, K Highest Ranked Items Within a Price Range. The first ranking rule is distance, and breadth first search visits the grid distance by distance. Within one ring only price, row and column need sorting, and the search stops once k items are found. Viewers play, pause, step or scrub, switch language, change speed and try random small grids with walls and prices.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 1, 6, 0, 3], [1, 0, 1, 4, 2], [3, 1, 5, 0, 1], [1, 9, 1, 1, 4]], [2, 6], [0, 0], 4] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 2, 0, 1], [1, 3, 0, 1], [0, 2, 5, 1]], [2, 5], [0, 0], 3] },
    ex1: { name: ["Hàng bị tường chắn", "Items behind walls"], input: [[[1, 0, 5], [0, 0, 5], [5, 5, 5]], [1, 10], [0, 0], 4] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(1, 5), n = r(1, 5), q = arr(m, () => arr(n, () => [0, 1, 1, 1, 2, 3, 4, 5, 6][r(0, 8)])), a = r(0, m - 1), b = r(0, n - 1), lo = r(2, 4); if (!q[a][b]) q[a][b] = 1; return [q, [lo, r(lo, 6)], [a, b], r(1, 5)];
  },
  code: [
    ["tầng = [ô xuất phát],     kết quả rỗng", "ring = [the start cell],     empty result"],
    ["khi tầng còn ô và kết quả chưa đủ k:", "while the ring has cells and the result is short of k:"],
    ["    lấy các món trong tầng có giá trong khoảng,     sắp theo (giá, hàng, cột)", "    take the items of the ring within the price range,     sorted by (price, row, column)"],
    ["    thêm vào kết quả,     đủ k thì dừng", "    append them,     stop at k"],
    ["    tầng = các ô kề chưa thăm và không phải tường", "    ring = unvisited neighbours that are not walls"],
    ["trả về kết quả", "return result"],
  ],

  record([G, [lo, hi], [sr, sc], k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = G.length, n = G[0].length, sm = m <= 7 && n <= 7 && Math.max(...G.map((q) => Math.max(...q))) < 1000, D = Array(m * n).fill(-1), T = [], answer = []; let L = [sr * n + sc], d = 0; D[L[0]] = 0; const gv = (c) => G[Math.floor(c / n)][c % n]; while (L.length && answer.length < k) { const it = L.filter((c) => gv(c) !== 1 && gv(c) >= lo && gv(c) <= hi).sort((a, b) => gv(a) - gv(b) || a - b), ad = []; for (const c of it) { if (answer.length === k) break; answer.push([Math.floor(c / n), c % n]); ad.push(c); } const N = []; if (sm) T.push({ d, L: [...L], ad, more: it.length - ad.length, D: [...D], R: answer.map(([a, b]) => a * n + b) }); for (const c of L) { const a = Math.floor(c / n), b = c % n; for (const [x, y] of [[a + 1, b], [a - 1, b], [a, b + 1], [a, b - 1]]) if (x >= 0 && y >= 0 && x < m && y < n && D[x * n + y] < 0 && G[x][y] !== 0) { D[x * n + y] = d + 1; N.push(x * n + y); } } L = N; d++; } const RF = sm ? answer.map(([a, b]) => a * n + b) : [], z = answer.length, cl = (c) => `(${Math.floor(c / n)}, ${c % n})`, all = []; if (sm) for (let c = 0; c < m * n; c++) if (gv(c) > 1 && gv(c) >= lo && gv(c) <= hi) all.push(c); const ch = [...all].sort((a, b) => gv(a) - gv(b) || a - b)[0], DF = [...D];
    push(0, [`Tìm ${num(k)} món hàng xếp hạng cao nhất`, `The ${numE(k)} highest ranked item${es(k)}`], [`Đi từ ô ●, giá từ ${num(lo)} tới ${num(hi)}. Xếp hạng: <b>gần hơn</b>, rồi rẻ hơn, rồi hàng nhỏ, rồi cột nhỏ.`, `Walk from ●, prices ${numE(lo)} to ${numE(hi)}. Ranking: <b>closer</b>, then cheaper, then smaller row, then smaller column.`], {});
    push(0, z ? [`Được ${num(z)} món`, `${numE(z)} item${es(z)} found`] : ["Không có món nào", "No item at all"], z ? ["Số trong vòng tròn là thứ hạng.", "The circled numbers are the ranks."] : ["Không món nào hợp lệ đi tới được.", "No valid item can be reached."], { R: RF });
    push(1, ["Lấy món rẻ nhất trước?", "Take the cheapest first?"], ch != null && RF[0] !== ch ? [`Món rẻ nhất ở ${cl(ch)} giá ${num(gv(ch))}, nhưng <b>quãng đường</b> mới là tiêu chí đầu tiên.`, `The cheapest is at ${cl(ch)} for ${numE(gv(ch))}, but <b>distance</b> is the first rule.`] : ["Không. <b>Quãng đường</b> là tiêu chí đầu tiên, giá chỉ xét khi bằng nhau.", "No. <b>Distance</b> comes first, the price only breaks ties."], { bd: ch != null && RF[0] !== ch ? ch : null });
    push(2, ["Đi loang theo từng tầng", "Spread ring by ring"], ["Tầng d gồm mọi ô cách <b>đúng d bước</b>. Các tầng tự ra theo quãng đường tăng dần, chỉ cần sắp xếp <b>trong tầng</b>.", "Ring d holds all cells <b>exactly d steps</b> away. Rings appear by growing distance, so sort only <b>inside a ring</b>."], { D: sm ? D.map((_, c) => (c === sr * n + sc ? 0 : -1)) : null, R: [], lines: [0] });
    if (sm) T.slice(0, 13).forEach((t) => push(2, t.ad.length ? [`Tầng ${t.d}: thêm ${t.ad.length} món`, `Ring ${t.d}: ${t.ad.length} item${es(t.ad.length)}`] : [`Tầng ${t.d}: không có món nào`, `Ring ${t.d}: no items`], t.ad.length ? [`${t.ad.map((c) => `${cl(c)} giá ${num(gv(c))}`).join(", ")}.${t.R.length === k ? ` Đủ ${num(k)}, <b>dừng</b>.` : ""}`, `${t.ad.map((c) => `${cl(c)} for ${numE(gv(c))}`).join(", ")}.${t.R.length === k ? ` That makes ${numE(k)}, <b>stop</b>.` : ""}`] : ["Ô trống hoặc giá ngoài khoảng.", "Empty cells or prices out of range."], { D: t.D, L: t.L, R: t.R, ad: t.ad, lines: t.R.length === k ? [1, 2, 3] : [1, 2, 3, 4] })); else push(2, ["Loang tới khi đủ k món", "Spread until k items are found"], ["Mỗi ô thăm nhiều nhất một lần.", "Each cell is visited at most once."], { lines: [1, 2, 3, 4] });
    end([`Tìm được <b>${num(z)}</b> món.`, `<b>${numE(z)}</b> item${es(z)} found.`], ["Mỗi ô một lần, cộng sắp xếp: <b>O(m·n·log(m·n))</b>.", "Each cell once, plus sorting: <b>O(m·n·log(m·n))</b>."], ["Xếp hạng theo quãng đường trước? <b>BFS từng tầng</b>, sắp trong tầng.", "Ranked by distance first? <b>BFS ring by ring</b>, sort inside each."], { R: RF, D: sm ? DF : null, lines: [5] });
    return { answer, steps, G: sm ? G : [], lo, hi, s0: sr * n + sc, n, m, sm, z, zz: [num(z), numE(z)] };
  },

  draw(st, g, { G, lo, hi, s0, n, m, sm, z, zz }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(lưới quá lớn để vẽ)", "(grid too large to draw)"]); else { const s = Math.min(52, (W - 12) / n, 280 / m), X = (j) => W / 2 + (j - (n - 1) / 2) * s, y0 = y + s / 2 + 4, Y = (i) => y0 + i * s, R = st.R || [], L = st.L || []; G.forEach((q, i) => q.forEach((v, j) => { const c = i * n + j, d = st.D ? st.D[c] : -1, inL = L.includes(c), rk = R.indexOf(c), it = v > 1, ok = it && v >= lo && v <= hi; g.box("c" + c, X(j), Y(i), s - 4, s - 4, { t: v === 0 ? "" : c === s0 && v === 1 ? "●" : it ? String(v) : "", size: v > 99 ? 12 : 17, bold: true, r: 6, c: v === 0 ? "soft" : st.bd === c ? "red" : rk >= 0 ? "g2" : inL ? "g1" : d >= 0 ? "g0" : "line", ink: v === 0 ? undefined : it && !ok ? "soft" : c === s0 && v === 1 ? "red" : undefined, fill: v === 0 ? "solid" : d >= 0 || rk >= 0 || st.bd === c ? "tint" : "pane", on: inL || st.bd === c }); if (d >= 0 && v) g.text("d" + c, X(j) - s / 2 + 11, Y(i) + s / 2 - 11, String(d), { size: 11, c: "soft" }); if (rk >= 0) g.box("k" + c, X(j) + s / 2 - 8, Y(i) - s / 2 + 9, 18, 18, { t: String(rk + 1), size: 12, bold: true, r: 9, c: "g2", fill: "solid", layer: 2 }); })); y = Y(m - 1) + s / 2 + 8; note("lg", st.D ? ["số nhỏ ở góc: quãng đường", "small corner number: distance"] : ["xám đậm: tường, số: giá", "dark grey: wall, number: price"], { size: 12.5, c: "soft" }); }
    if (st.done) ans([`${zz[0]} món`, `${zz[1]} item${z === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
