const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 797, All Paths From Source to Target. Keep one growing path. Step to a neighbour, go on until the target or a dead end, then step back and try the next arrow. No visited marks: a node may belong to several paths. Viewers play, pause, step or scrub, switch language, change speed and try random small graphs without loops.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 2], [2, 3], [5, 4], [5], [], []]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[4, 3, 1], [3, 2, 4], [3], [4], []]] },
    ex1: { name: ["Không có đường nào", "No path at all"], input: [[[], [2], []]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(2, 6), o = arr(n, () => 0).map((_, i) => i); for (let i = n - 1; i > 0; i--) { const j = r(0, i); [o[i], o[j]] = [o[j], o[i]]; } if (r(0, 3)) { const a = o.indexOf(0); [o[0], o[a]] = [o[a], o[0]]; const b = o.indexOf(n - 1); [o[n - 1], o[b]] = [o[b], o[n - 1]]; } const G = arr(n, () => []); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r(0, 1)) G[o[i]].push(o[j]); return [G];
  },
  code: [
    ["đường = [0]", "path = [0]"],
    ["đi(u):", "go(u):"],
    ["    u là đích: lưu bản sao của đường, quay lại", "    u is the target: save a copy of path, return"],
    ["    với mỗi v mà u trỏ tới:", "    for each v that u points to:"],
    ["        thêm v vào đường,     đi(v),     bỏ v ra khỏi đường", "        add v to path,     go(v),     remove v from path"],
  ],

  record([G]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = G.length, t = n - 1, answer = [], S = [], p = [0], m = G.reduce((a, q) => a + q.length, 0), sm = n <= 8 && m <= 18; const go = (u) => { if (u === t) { answer.push([...p]); if (S.length < 40) S.push({ p: [...p], ok: 1, f: answer.length }); return; } if (!G[u].length) { if (S.length < 40) S.push({ p: [...p], ok: 0, f: answer.length }); return; } for (const v of G[u]) { p.push(v); go(v); p.pop(); } }; go(0); const vs = new Set([0]); let vc = 0; const g2 = (u) => { if (u === t) { vc++; return; } for (const v of G[u]) if (v === t || !vs.has(v)) { vs.add(v); g2(v); } }; g2(0); const k = answer.length, sm2 = sm && k <= 12, ar = (q) => q.join(" → "), sh = S.length > 10 ? [...S.slice(0, 8), null] : S;
    push(0, [`Mọi đường từ 0 tới ${t}`, `All paths from 0 to ${t}`], [`Đồ thị có hướng, <b>không có vòng lặp</b>. Liệt kê mọi đường đi theo mũi tên từ đỉnh 0 tới đỉnh <b>${t}</b>.`, `A directed graph <b>without loops</b>. List every way to follow the arrows from node 0 to node <b>${t}</b>.`], { f: 0 });
    push(0, k ? [`Có ${num(k)} đường`, `There ${k === 1 ? "is" : "are"} ${numE(k)}`] : ["Không có đường nào", "There is none"], k ? [`Chẳng hạn ${ar(answer[0].slice(0, 10))}.`, `For example ${ar(answer[0].slice(0, 10))}.`] : [`Đi từ 0 không bao giờ tới được ${t}.`, `From 0 you never get to ${t}.`], { f: k, all: 1 });
    push(1, ["Đánh dấu đỉnh đã đi qua để khỏi lặp?", "Mark visited nodes to avoid repeats?"], vc < k ? [`Chỉ ra <b>${num(vc)}</b> đường, thiếu ${num(k - vc)}. Một đỉnh có thể nằm trên <b>nhiều đường khác nhau</b>. Đồ thị không có vòng nên cũng chẳng sợ đi mãi.`, `That finds only <b>${numE(vc)}</b>, missing ${numE(k - vc)}. A node may lie on <b>several paths</b>. And without loops there is no danger of walking forever.`] : ["Ở đây không thiếu, nhưng một đỉnh có thể nằm trên <b>nhiều đường khác nhau</b>, đánh dấu rồi sẽ bỏ sót. Đồ thị không có vòng nên cũng chẳng sợ đi mãi.", "Nothing is lost here, but a node may lie on <b>several paths</b> and marking it would drop some. Without loops there is no danger of walking forever."], { f: 0 });
    push(2, ["Một đường duy nhất, dài ra rồi ngắn lại", "One path that grows and shrinks"], ["Bước tới một đỉnh kề, đi tiếp cho tới đích hoặc đường cụt, rồi <b>lùi lại một bước</b> để thử mũi tên khác. Tới đích thì lưu <b>bản sao</b>, vì đường này còn thay đổi.", "Step to a neighbour, go on until the target or a dead end, then <b>step back</b> and try another arrow. At the target save a <b>copy</b>, as the path keeps changing."], { f: 0, p: [0], lines: [0] });
    if (sm2) sh.forEach((x) => { if (!x) return push(2, [`Còn ${num(S.length - 8)}${S.length >= 40 ? " trở lên" : ""} lượt nữa`, `${numE(S.length - 8)}${S.length >= 40 ? " or more" : ""} further turns`], ["Cứ lùi lại rồi thử mũi tên kế tiếp.", "Keep stepping back and trying the next arrow."], { f: k, lines: [3, 4] }); push(2, x.ok ? [`Tới đích: ${ar(x.p)}`, `Target reached: ${ar(x.p)}`] : [`Đường cụt: ${ar(x.p)}`, `Dead end: ${ar(x.p)}`], x.ok ? ["Lưu lại, rồi lùi về chỗ rẽ gần nhất.", "Save it, then step back to the last fork."] : [`Đỉnh ${x.p.at(-1)} không có mũi tên nào đi ra và không phải đích. Lùi lại.`, `Node ${x.p.at(-1)} has no way out and is not the target. Step back.`], { f: x.f, p: x.p, ok: x.ok, bad: !x.ok, lines: x.ok ? [1, 2] : [3, 4] }); }); else push(2, ["Đi sâu rồi lùi lại", "Go deep, then step back"], [`Tìm được ${num(k)} đường.`, `${numE(k)} paths found.`], { f: 0, lines: [1, 2, 3, 4] });
    end([`Có <b>${num(k)}</b> đường.`, `<b>${numE(k)}</b> path${es(k)}.`], ["Số đường có thể tới 2<sup>n−2</sup>, nên phải tốn cỡ <b>O(2<sup>n</sup> · n)</b>: bằng đúng cỡ kết quả.", "There can be 2<sup>n−2</sup> paths, so the cost is about <b>O(2<sup>n</sup> · n)</b>, the size of the output."], ["Phải liệt kê tất cả thì dùng <b>quay lui</b>: thêm một bước, thử, rồi bỏ bước đó ra.", "To list everything use <b>backtracking</b>: add a step, try it, take it out again."], { f: k, all: 1 });
    return { answer, steps, G: sm2 ? G : [], P: sm2 ? answer.map((q) => q.join("→")) : [], Q: sm2 ? answer : [], n, t, k, sm: sm2, answer };
  },

  draw(st, g, { G, P, Q, n, t, k, sm }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(quá nhiều đường để vẽ)", "(too many paths to draw)"]); else { const R = n < 4 ? 62 : 86, cx = W / 2, cy = y + R + 22, A = (i) => { const a = Math.PI + (i / n) * 2 * Math.PI; return [cx + R * 1.35 * Math.cos(a), cy + R * Math.sin(a)]; }, on = new Set(), inA = new Set(); (st.p || []).forEach((v, i, q) => { if (i) on.add(q[i - 1] + "_" + v); }); if (st.all) Q.forEach((q) => q.forEach((v, i) => { inA.add(v); if (i) on.add(q[i - 1] + "_" + v); })); G.forEach((o, u) => o.forEach((v) => { const [a, b] = A(u), [c, d] = A(v), h = Math.hypot(c - a, d - b), ux = (c - a) / h, uy = (d - b) / h, z = on.has(u + "_" + v); g.line("e" + u + "_" + v, a + ux * 18, b + uy * 18, c - ux * 20, d - uy * 20, { c: z ? (st.bad ? "red" : st.ok || st.all ? "g2" : "g1") : "soft", w: z ? 4 : 1.7, arrow: true, layer: 0 }); })); for (let i = 0; i < n; i++) { const [a, b] = A(i), z = st.p ? st.p.includes(i) : inA.has(i); g.box("n" + i, a, b, 34, 34, { t: String(i), size: 16, bold: true, r: 17, c: z ? (st.bad ? "red" : st.ok || st.all ? "g2" : "g1") : i === t ? "g3" : "soft", fill: z || i === t ? "tint" : "pane", on: i === t || i === 0, layer: 1 }); } y = cy + R + 26; note("fl", [`đã tìm được: ${st.f}`, `found so far: ${st.f}`], { size: 13, c: "soft" }); if (k) chips("p", P.map((v, i) => (i < st.f ? v : v.replace(/[0-9]+/g, "·"))), (v, i) => (i < st.f ? (st.ok && i === st.f - 1 ? "g2!" : "g2") : "~"), { size: 12.5, h: 24 }); }
    if (st.done) ans([`${k} đường`, `${k} path${k === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
