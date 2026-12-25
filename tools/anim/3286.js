const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3286, Find a Safe Walk Through a Grid. Staying alive only depends on how few dangerous squares a route can touch. Safe squares are free, so they jump to the front of the queue, dangerous ones wait at the back, and squares come out in order of damage. Viewers play, pause, step or scrub, switch language, change speed and try random small grids and health values.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[0, 1, 0, 0], [0, 1, 1, 0], [1, 0, 1, 1], [0, 0, 1, 0]], 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[0, 1, 0, 0, 0], [0, 1, 0, 1, 0], [0, 0, 0, 1, 0]], 1] },
    ex1: { name: ["Không đủ máu", "Not enough health"], input: [[[1, 1, 1], [1, 0, 1], [1, 1, 1]], 4] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(2, 4), n = r(3, 5); return [arr(m, () => arr(n, () => (r(0, 9) < 5 ? 1 : 0))), r(1, 4)];
  },
  code: [
    ["mất[góc đầu] = số ở góc đầu,     hàng đợi hai đầu = [góc đầu]", "loss[start] = its number,     two-ended queue = [start]"],
    ["lặp lại:   lấy ô ở đầu hàng đợi", "repeat:   take the square at the front"],
    ["    với mỗi ô kề mà đi qua đây thì mất ít máu hơn:", "    for each neighbor that this route reaches with less loss:"],
    ["        ô 0:   đẩy vào đầu hàng đợi          (không mất gì)", "        a 0:   push to the front          (free)"],
    ["        ô 1:   đẩy vào cuối hàng đợi          (mất thêm 1 máu)", "        a 1:   push to the back          (costs 1 health)"],
    ["trả về   mất[góc cuối] < máu", "return   loss[last] < health"],
  ],

  record([G, h]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = G.length, n = G[0].length, N = m * n, F = G.flat(), D = Array(N).fill(Infinity), pv = Array(N).fill(-1), nb = (u) => { const i = Math.floor(u / n), j = u % n, o = []; if (i < m - 1) o.push(u + n); if (i) o.push(u - n); if (j < n - 1) o.push(u + 1); if (j) o.push(u - 1); return o; }; D[0] = F[0]; let L = [0], d = F[0]; const T = [], sm = n <= 6 && m <= 6; while (L.length) { const Q = L.filter((u) => D[u] === d), nx = []; for (let q = 0; q < Q.length; q++) for (const v of nb(Q[q])) { const z = d + F[v]; if (z < D[v]) { D[v] = z; pv[v] = Q[q]; if (F[v]) nx.push(v); else Q.push(v); } } if (sm) T.push({ d, k: Q.length, Q: [...Q], nx: [...nx], fr: Q.filter((u) => !F[u]).length }); L = nx; d++; if (sm && D[N - 1] < d) break; } const best = D[N - 1], answer = best < h, W1 = [N - 1]; while (pv[W1[0]] >= 0) W1.unshift(pv[W1[0]]);
    push(0, [`Có ${num(h)} máu, đi tới góc dưới phải`, `With ${numE(h)} health, reach the bottom right`], ["Đứng lên ô <b>màu đỏ</b> (số 1) mất 1 máu, kể cả ô đầu và ô cuối. Tới nơi phải <b>còn ít nhất 1</b>.", "Standing on a <b>red</b> square (a 1) costs 1 health, the first and last included. You must arrive with <b>at least 1</b>."], {});
    push(0, answer ? ["Đi được", "Yes, it is possible"] : ["Không đi được", "No, it is not"], [`Đường tốt nhất mất <b>${num(best)}</b> máu, ${answer ? `còn lại ${num(h - best)}` : "không còn máu nào"}.`, `The best route costs <b>${numE(best)}</b>, leaving ${answer ? numE(h - best) : "none"}.`], { P: W1 });
    push(1, ["Thử mọi đường đi?", "Try every route?"], ["Số đường tăng theo <b>cấp số mũ</b>.", "The number of routes grows <b>exponentially</b>."], {});
    push(1, ["Lấy đường ít bước nhất?", "Take the route with fewest steps?"], ["Đường ngắn có thể qua <b>nhiều ô đỏ hơn</b> đường vòng.", "A short route may cross <b>more red squares</b> than a detour."], {});
    push(2, ["Tìm đường mất ít máu nhất", "Find the route with the least loss"], ["Bước vào ô 0 miễn phí nên <b>đi ngay</b>; ô 1 thì <b>để dành</b>, đi sau.", "Entering a 0 is free, so <b>go at once</b>; a 1 is <b>saved for later</b>."], { lv: -1, lines: [0] });
    T.forEach((t) => push(2, [`Mất ${num(t.d)} máu: tới được ${num(t.k)} ô`, `Loss ${numE(t.d)}: ${numE(t.k)} square${es(t.k)} reached`], [t.Q.includes(N - 1) ? "Đã gặp <b>góc cuối</b>. Các ô ra theo thứ tự mất máu tăng dần nên đây là ít nhất." : `Loang hết các ô 0 nối liền. ${num(t.nx.length)} ô đỏ kề bên (viền cam) chờ ở <b>cuối hàng đợi</b>.`, t.Q.includes(N - 1) ? "<b>The last square</b> is met. Squares come out in order of loss, so this is the least." : `Spread over all connected 0s. The ${numE(t.nx.length)} red neighbor${es(t.nx.length)} (orange edge) wait${t.nx.length === 1 ? "s" : ""} at <b>the back of the queue</b>.`], { lv: t.d, Q: t.Q, nx: t.nx, lines: t.nx.length ? [1, 2, 3, 4] : [1, 2, 3] })); if (!sm) push(2, ["Loang theo mức máu mất", "Spread by loss level"], ["Mức 0 trước, rồi mức 1, 2, …", "Level 0 first, then 1, 2, …"], { lines: [1, 2, 3, 4] });
    end([`Mất ít nhất ${num(best)}, có ${num(h)}: <b>${answer ? "đúng" : "sai"}</b>.`, `Least loss ${numE(best)}, health ${numE(h)}: <b>${answer ? "true" : "false"}</b>.`], ["Mỗi ô vào hàng đợi vài lần: <b>O(m × n)</b>, không cần đống.", "Each square is queued a few times: <b>O(m × n)</b>, no heap needed."], ["Bước đi chỉ tốn <b>0 hoặc 1</b>? Dùng hàng đợi hai đầu thay cho Dijkstra.", "Steps cost only <b>0 or 1</b>? Use a two-ended queue in place of Dijkstra."], { P: W1, lines: [5] });
    return { answer, steps, F, D: sm ? D.map((v) => (v === Infinity ? "" : v)) : [], m, n, sm };
  },

  draw(st, g, { F, D, m, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(lưới quá lớn để vẽ)", "(grid too large to draw)"]); else { const u = Math.min(48, (W - 16) / n), X = (c) => W / 2 + (c % n - (n - 1) / 2) * u, y0 = y + u / 2, Y = (c) => y0 + Math.floor(c / n) * u, P = st.P || []; P.slice(1).forEach((c, q) => g.line("e" + q, X(P[q]), Y(P[q]), X(c), Y(c), { c: "g2", w: 8 })); F.forEach((v, c) => { const kn = st.lv != null && D[c] !== "" && D[c] <= st.lv, cur = st.Q && st.Q.includes(c), wt = st.nx && st.nx.includes(c) && !cur; g.box("c" + c, X(c), Y(c), u - 5, u - 5, { t: kn || st.done && D[c] !== "" && P.includes(c) ? D[c] : "", size: 17, bold: true, r: 6, ...look(P.includes(c) ? (v ? "red!" : "g2!") : wt ? "g1!" : cur ? (v ? "red!" : "g0!") : v ? "red" : kn ? "g0" : "") }); }); y = y0 + (m - 1) * u + u / 2 + 4;
    note("n", st.lv != null ? ["số trong ô: số máu đã mất", "number in a square: health lost"] : ["đỏ: ô nguy hiểm, mất 1 máu", "red: dangerous, costs 1 health"], { size: 13 }); }
    if (st.done) ans(answer ? ["đúng", "true"] : ["sai", "false"]);
    g.text("floor", 0, y, "");
  },
};
