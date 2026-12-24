const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1192, Critical Connections in a Network. A depth-first walk numbers the servers and learns how far up each branch can climb without its own edge, which reveals the bridges. Viewers play, pause, step or scrub, switch language, change speed and try random networks. It reads like a graph visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [6, [[0, 1], [1, 2], [2, 0], [1, 3], [3, 4], [4, 5], [5, 3]]] },
    tree: { name: ["Không có vòng", "No cycles"], input: [5, [[0, 1], [1, 2], [1, 3], [0, 4]]] },
    ring: { name: ["Một vòng kín", "One ring"], input: [4, [[0, 1], [1, 2], [2, 3], [3, 0]]] },
  },
  random() { const R = (a) => Math.floor(Math.random() * a), n = 5 + R(2), E = [], has = new Set(), add = (a, b) => { const k = Math.min(a, b) + "-" + Math.max(a, b); if (a !== b && !has.has(k)) { has.add(k); E.push([a, b]); } }; for (let v = 1; v < n; v++) add(Math.max(0, v - 1 - R(3)), v); for (let i = 0; i < 2; i++) add(R(n), R(n)); return [n, E]; },
  code: [
    "def visit(u, parent):",
    ["    disc[u] = low[u] = timer; timer += 1", "    disc[u] = low[u] = timer; timer += 1"],
    "    for v in adj[u]:",
    "        if v == parent: continue",
    "        if disc[v] == -1:",
    "            visit(v, u)",
    "            low[u] = min(low[u], low[v])",
    "            if low[v] > disc[u]:",
    "                bridges.append([u, v])",
    "        else:",
    "            low[u] = min(low[u], disc[v])",
  ],

  record([n, E]) {
    const steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), s = (x, one, many) => `${x} ${x === 1 ? one : many}`;
    const adj = Array.from({ length: n }, () => []); E.forEach(([a, b], e) => { adj[a].push([b, e]); adj[b].push([a, e]); });
    const disc = Array(n).fill(-1), low = Array(n).fill(0), par = Array(n).fill(-1), dep = Array(n).fill(0), kids = Array.from({ length: n }, () => []), tree = new Set(), answer = [], log = [], cut = []; let timer = 0;
    const snap = (e) => log.push({ ...e, disc: disc.slice(), low: low.slice(), cut: cut.slice() });
    for (let root = 0; root < n; root++) { if (disc[root] !== -1) continue; disc[root] = low[root] = timer++; snap({ k: "in", u: root }); const st = [[root, -1, 0]];
      while (st.length) { const f = st.at(-1), [u, pe] = f; if (f[2] < adj[u].length) { const [v, e] = adj[u][f[2]++]; if (e === pe) continue; if (disc[v] === -1) { disc[v] = low[v] = timer++; par[v] = u; dep[v] = dep[u] + 1; kids[u].push(v); tree.add(e); st.push([v, e, 0]); snap({ k: "in", u: v, p: u, e }); } else { const up = disc[v] < disc[u]; low[u] = Math.min(low[u], disc[v]); if (up) snap({ k: "back", u, v, e }); } }
        else { st.pop(); if (st.length) { const p = st.at(-1)[0]; low[p] = Math.min(low[p], low[u]); const b = low[u] > disc[p]; if (b) { answer.push([p, u]); cut.push(pe); } snap({ k: "out", u, p, e: pe, b }); } } } }
    if (E.length <= 12) E.forEach((_, x) => { const seen = new Set([E[x][0]]), q = [E[x][0]]; for (const u of q) for (const [v, e] of adj[u]) if (e !== x && !seen.has(v)) { seen.add(v); q.push(v); } if (seen.has(E[x][1]) === cut.includes(x)) throw new Error("removing edge " + E[x] + " says otherwise"); });
    let leaf = 0; const x = Array(n), place = (u) => { if (!kids[u].length) { x[u] = leaf++; return; } kids[u].forEach(place); x[u] = (x[kids[u][0]] + x[kids[u].at(-1)]) / 2; }; if (n <= 60) for (let u = 0; u < n; u++) if (par[u] < 0) place(u);
    const m = answer.length, end = { cut, final: true, disc, low }, names = answer.slice(0, 6).map(([a, b]) => `${a}–${b}`).join(", ") + (m > 6 ? ", …" : "");

    push(0, ["Mạng máy chủ và các đường nối", "Servers and connections"], [`Có <b>${n} máy</b> và <b>${E.length} đường nối</b>, đi lại được giữa mọi máy.`, `There are <b>${s(n, "server", "servers")}</b> and <b>${s(E.length, "connection", "connections")}</b>, and every server can reach every other.`]);
    push(0, ["Đường nào đứt là mạng tách rời?", "Which cuts split the network?"], m ? [`Tìm mọi đường mà thiếu nó thì mạng <b>vỡ làm hai</b>. Ở đây: <b>${names}</b>.`, `Find every connection whose loss <b>splits the network in two</b>. Here: <b>${names}</b>.`] : ["Tìm mọi đường mà thiếu nó thì mạng <b>vỡ làm hai</b>. Ở đây <b>không có đường nào</b>.", "Find every connection whose loss <b>splits the network in two</b>. Here there are <b>none</b>."], { cut, final: true });
    push(1, ["Thử cắt từng đường?", "Cut each one in turn?"], ["Cắt một đường rồi đi lại cả mạng để kiểm tra. Với 100 000 đường, mất khoảng <b>10 tỷ bước</b>.", "Cut one, then walk the whole network to check. With 100,000 connections that is about <b>10 billion steps</b>."]);
    push(2, ["Không nằm trên vòng nào thì là cầu", "An edge on no cycle is a bridge"], ["Đi sâu dần từ máy 0. Mỗi máy ghi hai số: <b>thứ tự đến</b>, và <b>số sớm nhất</b> mà nhánh của nó với tới được.", "Walk deeper and deeper from server 0. Each server notes two numbers: its <b>arrival order</b>, and the <b>earliest number</b> its branch can reach."], { disc: Array(n).fill(-1), low, lines: [0] });
    log.slice(0, 22).forEach((e) => { const st = { disc: e.disc, low: e.low, cut: e.cut, u: e.u, e: e.e };
      if (e.k === "in") push(2, [`Đến máy ${e.u}`, `Arrive at ${e.u}`], [`Thứ tự đến là <b>${e.disc[e.u]}</b>. Lúc này số sớm nhất cũng là ${e.disc[e.u]}.`, `Its arrival order is <b>${e.disc[e.u]}</b>. For now its earliest is ${e.disc[e.u]} too.`], { ...st, lines: [1] });
      else if (e.k === "back") push(2, [`Đường tắt từ ${e.u} về ${e.v}`, `Shortcut from ${e.u} to ${e.v}`], [`Máy ${e.v} đã đến từ trước, thứ tự ${e.disc[e.v]}. Vậy ${e.u} với tới được số <b>${e.low[e.u]}</b>.`, `Server ${e.v} was visited earlier, number ${e.disc[e.v]}. So ${e.u} can reach <b>${e.low[e.u]}</b>.`], { ...st, back: true, lines: [9, 10] });
      else push(2, e.b ? [`${e.p}–${e.u} là đường quan trọng`, `${e.p}–${e.u} is critical`] : [`${e.p}–${e.u} không quan trọng`, `${e.p}–${e.u} is not critical`], e.b ? [`Nhánh của ${e.u} sớm nhất chỉ tới ${e.low[e.u]}, <b>không với tới ${e.p}</b> (số ${e.disc[e.p]}). Cắt đường này là rời ra.`, `The branch of ${e.u} reaches ${e.low[e.u]} at best, <b>never up to ${e.p}</b> (number ${e.disc[e.p]}). Cutting this edge splits it off.`] : [`Nhánh của ${e.u} với tới số ${e.low[e.u]}, không sau ${e.p} (số ${e.disc[e.p]}). Nó <b>có đường khác</b> để đi.`, `The branch of ${e.u} reaches ${e.low[e.u]}, no later than ${e.p} (number ${e.disc[e.p]}). It <b>has another way</b>.`], { ...st, u: e.p, from: e.u, lines: e.b ? [6, 7, 8] : [6, 7] }); });
    if (log.length > 22) push(2, ["Đi tiếp phần còn lại", "Walk the rest"], ["Phần còn lại làm <b>y như vậy</b>.", "The rest works <b>the same way</b>."], end);
    push(3, m ? [`Kết quả: ${m} đường`, `Result: ${s(m, "connection", "connections")}`] : ["Kết quả: không có", "Result: none"], m ? [m === 1 ? `Đường quan trọng duy nhất là <b>${names}</b>.` : `Các đường quan trọng là <b>${names}</b>. Thứ tự liệt kê tùy ý.`, m === 1 ? `The critical connection is <b>${names}</b>.` : `The critical connections are <b>${names}</b>, in any order.`] : ["Mọi đường đều nằm trên một vòng, nên <b>luôn có đường khác</b>.", "Every connection lies on a cycle, so there is <b>always another way</b>."], end);
    push(3, ["Chi phí", "Cost"], ["Mỗi máy và mỗi đường chỉ xét vài lần: thời gian và bộ nhớ đều <b>O(n + e)</b>.", "Each server and connection is handled a few times: <b>O(n + e)</b> time and memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Một cạnh là <b>cầu</b> khi nhánh bên dưới <b>không có đường tắt</b> nào vượt lên trên nó. Chỉ cần một lần đi sâu là biết hết.", "An edge is a <b>bridge</b> when the branch below it has <b>no shortcut</b> reaching above it. One depth-first walk finds them all."], end);
    return { answer, steps, n, E, tree, x, dep, leaves: leaf, disc0: disc };
  },

  draw(st, g, { n, E, tree, x, dep, leaves, disc0 }) {
    const { W } = g, side = W > 640, cx = W / 2, sp = Math.min(side ? 170 : 130, (W - 96) / Math.max(leaves - 1, 1)), D = Math.max(...dep), rh = Math.min(64, 272 / Math.max(D, 1)), X = (u) => cx - 12 + (x[u] - (leaves - 1) / 2) * sp, Y = (u) => 28 + dep[u] * rh, r = 17, cut = new Set(st.cut || []);
    g.text("floor", 0, 28 + D * rh + 62, "");
    E.forEach(([a, b], e) => { const [u, v] = disc0[a] > disc0[b] ? [a, b] : [b, a], isT = tree.has(e), now = st.e === e, seen = !st.disc || st.final || (st.disc[u] >= 0 && st.disc[v] >= 0), c = cut.has(e) ? "red" : now ? (st.back ? "g1" : "g2") : isT && seen && st.disc ? "g0" : "ink", far = dep[u] - dep[v];
      g.line("e" + e, X(u) - (isT ? 0 : 13), Y(u) - (isT ? r : 10), X(v) - (isT ? 0 : 13), Y(v) + (isT ? r : 10), { c, w: cut.has(e) || now ? 4 : 2, bend: isT ? 0 : 22 + far * 12, dash: !isT, dim: !seen }); });
    for (let u = 0; u < n; u++) { const in_ = !st.disc || st.disc[u] >= 0, now = st.u === u, fr = st.from === u; g.box("n" + u, X(u), Y(u), r * 2, r * 2, { t: String(u), size: 17, bold: true, r: r, c: now ? "g2" : fr ? "g3" : in_ ? "g0" : "soft", fill: in_ ? "tint" : "pane", on: now || fr });
      if (st.disc && st.disc[u] >= 0) { g.text("d" + u, X(u) + r + 8, Y(u), `${st.disc[u]} / ${st.low[u]}`, { size: 15, bold: true, c: st.low[u] < st.disc[u] ? "g1" : "ink", a: "start" }); } }
    if (st.disc) g.text("lg", cx, 28 + D * rh + 46, ["Cạnh máy: thứ tự đến / số sớm nhất", "Beside a server: arrival / earliest"], { size: 14 });
  },
};
