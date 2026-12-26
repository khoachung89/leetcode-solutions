const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 210, Course Schedule II. A course that waits for nothing can go first. Take it, cross out its arrows, and new courses become free. If at some point nobody is free, the rest form a ring and there is no order. Viewers play, pause, step or scrub, switch language, change speed and try random three to six courses with random requirements.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [6, [[0, 3], [1, 3], [4, 0], [4, 1], [2, 1], [5, 4]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [4, [[1, 0], [2, 0], [3, 1], [3, 2]]] },
    ex1: { name: ["Chờ nhau thành vòng", "Waiting in a ring"], input: [4, [[1, 0], [2, 1], [3, 2], [1, 3]]] },
  },
  raw: (x) => x,
  expected: (c) => (c.accept ? undefined : c.output),
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(3, 6), p = [...Array(n).keys()].sort(() => r(0, 1) - 0.5), S = new Set(), E = []; for (let q = r(2, n + 1); q--;) { let a = r(0, n - 1), b = r(0, n - 1); if (a === b) continue; if (r(0, 3) && a < b) [a, b] = [b, a]; const k = p[a] + "," + p[b]; if (!S.has(k)) { S.add(k); E.push([p[a], p[b]]); } } return [n, E];
  },
  code: [
    ["chờ[a] = số môn phải học trước a", "wait[a] = how many courses must come before a"],
    ["hàng đợi = các môn có chờ = 0", "queue = the courses with wait = 0"],
    ["khi hàng đợi còn môn:", "while the queue is not empty:"],
    ["    lấy một môn b ra,     ghi vào thứ tự", "    take a course b out,     append it to the order"],
    ["    với mỗi môn a cần b:     chờ[a] −= 1,     về 0 thì vào hàng đợi", "    for each a that needs b:     wait[a] −= 1,     at 0 it joins the queue"],
    ["đủ n môn thì trả về thứ tự,     không thì [ ]", "all n taken:     return the order,     otherwise [ ]"],
  ],

  record([n, E]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const G = Array.from({ length: n }, () => []), w = new Array(n).fill(0), S = [], or = []; for (const [a, b] of E) { G[b].push(a); w[a]++; } const w0 = [...w], q = [...Array(n).keys()].filter((i) => !w[i]), q0 = [...q]; while (q.length) { const v = q.shift(), nw = []; or.push(v); for (const a of G[v]) if (--w[a] === 0) { q.push(a); nw.push(a); } S.push({ v, nw, w: [...w], q: [...q], o: [...or] }); } const full = or.length === n, left = [...Array(n).keys()].filter((i) => !or.includes(i)), answer = full ? or : [], sm = n <= 7 && E.length <= 14, ls = (l, f) => l.slice(0, 12).map(f).join(", ") + (l.length > 12 ? ", …" : ""); const bd = E.find(([a, b]) => a < b);
    push(0, ["Học môn nào trước, môn nào sau?", "Which course first, which later?"], [`${num(n)} môn. Mũi tên từ b tới a nghĩa là <b>phải học b trước a</b>. Xếp thứ tự học hết các môn, không được thì trả về rỗng.`, `${numE(n)} course${es(n)}. An arrow from b to a means <b>b must come before a</b>. Put all of them in order, or return an empty list.`], { w: w0, o: [], q: [] });
    push(0, full ? [`Một thứ tự: ${ls(or, num)}`, `One order: ${ls(or, numE)}`] : ["Không có thứ tự nào", "There is no order"], full ? ["Có thể có nhiều thứ tự đúng.", "There may be several valid ones."] : ["Có mấy môn chờ lẫn nhau thành vòng.", "Some courses wait for each other in a ring."], { w: w0, o: full ? or : [], q: [], fi: 1 });
    push(1, ["Cứ học theo số 0, 1, 2…?", "Just take them as 0, 1, 2…?"], bd ? [`Môn ${num(bd[0])} cần môn <b>${num(bd[1])}</b> học trước. Còn thử mọi thứ tự thì có n! cách.`, `Course ${numE(bd[0])} needs course <b>${numE(bd[1])}</b> first. Trying every order means n! of them.`] : ["Ở đây tình cờ đúng. Thường thì môn số nhỏ có thể cần môn số lớn, mà thử mọi thứ tự thì có n! cách.", "It happens to work here. Usually a low number may need a high one, and trying every order means n! of them."], { w: w0, o: [], q: [], bd: bd || null });
    push(2, ["Môn không phải chờ ai thì học được ngay", "A course that waits for nobody can go now"], [`Số bên ngoài mỗi môn: còn phải chờ mấy môn. Đang rảnh: ${q0.length ? ls(q0, num) : "không có môn nào"}. Học xong một môn thì <b>gạch các mũi tên</b> đi ra từ nó.`, `The number outside each course: how many it still waits for. Free now: ${q0.length ? ls(q0, numE) : "none"}. Once a course is taken, <b>cross out its arrows</b>.`], { w: w0, o: [], q: q0, sw: 1, lines: [0, 1] });
    if (sm) S.forEach((s) => push(2, [`Học môn ${s.v}`, `Take course ${s.v}`], G[s.v].length ? [`Môn ${G[s.v].join(", ")} bớt một chỗ phải chờ.${s.nw.length ? ` <b>${s.nw.join(", ")}</b> về 0 nên được vào hàng đợi.` : " Chưa môn nào về 0."}`, `Course${es(G[s.v].length)} ${G[s.v].join(", ")} wait${G[s.v].length === 1 ? "s" : ""} for one less.${s.nw.length ? ` <b>${s.nw.join(", ")}</b> reach${s.nw.length === 1 ? "es" : ""} 0 and join${s.nw.length === 1 ? "s" : ""} the queue.` : " None is at 0 yet."}`] : ["Không môn nào cần nó.", "Nothing depends on it."], { w: s.w, o: s.o, q: s.q, at: s.v, sw: 1, lines: [2, 3, 4] })); else push(2, ["Lấy dần các môn rảnh", "Keep taking free courses"], [`Lấy được ${num(or.length)} trong ${num(n)} môn.`, `${numE(or.length)} of ${numE(n)} courses taken.`], { w: w0, o: [], q: [], lines: [2, 3, 4] });
    push(2, full ? [`Đã học đủ ${num(n)} môn`, `All ${numE(n)} taken`] : [`Hàng đợi rỗng mà còn ${num(left.length)} môn`, `Queue empty, ${numE(left.length)} course${es(left.length)} left`], full ? ["Không có vòng nào.", "There is no ring."] : [`${ls(left, num)}: môn nào cũng chờ một môn khác trong nhóm, nên có <b>vòng</b>.`, `${ls(left, numE)}: each waits for another one of them, so there is <b>a ring</b>.`], { w, o: or, q: [], sw: 1, fi: 1, lines: [5] });
    end(full ? [`<b>${ls(or, num)}</b>.`, `<b>${ls(or, numE)}</b>.`] : ["Không có thứ tự nào: <b>[ ]</b>.", "No order exists: <b>[ ]</b>."], ["Mỗi môn và mỗi mũi tên xử lý một lần: <b>O(V + E)</b>.", "Each course and each arrow once: <b>O(V + E)</b>."], ["Đây là <b>sắp xếp tô-pô</b>: luôn lấy thứ không còn phụ thuộc vào gì.", "This is <b>topological sorting</b>: always take what no longer depends on anything."], { w, o: or, q: [], sw: 1, fi: 1 });
    return { answer, steps, E: sm ? E : [], n, sm, full, as: ls(or, num), answer };
  },

  draw(st, g, { E, n, sm, full, as, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("nb", ["(quá nhiều môn để vẽ)", "(too many courses to draw)"]); else { const r = 18, R = n === 1 ? 0 : Math.max(50, 18 + n * 11), cx = W / 2, cy = y + R + r + 22, at = (i, q) => { const a = -Math.PI / 2 + (i * 2 * Math.PI) / n; return [cx + Math.cos(a) * q, cy + Math.sin(a) * q]; }, O = new Set(st.o), Qs = new Set(st.q), rv = new Set(E.map(([a, b]) => a + "," + b)); E.forEach(([a, b], k) => { if (a === b) return; const [x1, y1] = at(b, R), [x2, y2] = at(a, R), d = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / d, uy = (y2 - y1) / d, go = O.has(b) && st.sw, now = st.at === b, bad = (st.bd && st.bd[0] === a && st.bd[1] === b) || (st.fi && !full && !O.has(a) && !O.has(b)), bn = rv.has(b + "," + a) ? 12 : 0; g.line("e" + k, x1 + ux * (r + 1), y1 + uy * (r + 1), x2 - ux * (r + 3), y2 - uy * (r + 3), { c: bad ? "red" : now ? "g1" : go ? "line" : "soft", w: bad || now ? 3 : 2, arrow: true, dash: go && !now, bend: bn }); }); for (let i = 0; i < n; i++) { const [a, b] = at(i, R), me = st.at === i, c = me ? "g1" : O.has(i) ? "g2" : Qs.has(i) ? "g1" : st.fi && !full ? "red" : "g0"; g.box("n" + i, a, b, 2 * r, 2 * r, { t: String(i), size: 16, bold: true, r, c, fill: me ? "solid" : "tint", on: Qs.has(i) }); if (st.sw && !O.has(i)) { const [p, q] = n === 1 ? [cx, cy - r - 12] : at(i, R + r + 12); g.text("w" + i, p, q, String(st.w[i]), { size: 14, bold: true, c: st.w[i] ? "soft" : "g1" }); } } y = cy + R + r + 24; const u = Math.min(38, (W - 90) / n), x0 = 84; g.text("ol", 6, y + 15, g.t(["đã học", "taken"]), { size: 13.5, bold: true, c: "g2", a: "start" }); for (let i = 0; i < n; i++) { const v = st.o[i]; g.box("o" + i, x0 + (i + 0.5) * u, y + 15, u - 5, 28, { t: v == null ? "" : String(v), size: 15, bold: true, r: 5, c: v == null ? "line" : "g2", fill: v == null ? "none" : v === st.at ? "solid" : "tint" }); } g.text("ql", 6, y + 49, st.sw ? g.t(["hàng đợi", "queue"]) : " ", { size: 13.5, bold: true, c: "g1", a: "start" }); if (st.sw) st.q.forEach((v, i) => g.box("q" + i, x0 + (i + 0.5) * u, y + 49, u - 5, 28, { t: String(v), size: 15, bold: true, r: 5, c: "g1", fill: "tint" })); y += 68; }
    if (st.done) ans(full ? ["[" + as + "]", "[" + as + "]"] : ["[ ]", "[ ]"]);
    g.text("floor", 0, y, "");
  },
};
