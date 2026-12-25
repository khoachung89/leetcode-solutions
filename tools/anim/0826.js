const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 826, Most Profit Assigning Work. Workers do not compete, since a job can be done by many. Take them from weakest to strongest; the jobs within reach only grow, so one pointer and one best profit serve them all. Viewers play, pause, step or scrub, switch language, change speed and try random up to seven jobs and six workers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[7, 2, 9, 5, 4], [25, 10, 40, 15, 30], [8, 3, 10, 5]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 4, 6, 8, 10], [10, 20, 30, 40, 50], [4, 5, 6, 7]] },
    ex1: { name: ["Không ai làm nổi việc nào", "Nobody can do any job"], input: [[85, 47, 57], [24, 66, 99], [40, 25, 25]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 7), m = r(1, 6); return [arr(n, () => r(1, 12)), arr(n, () => r(1, 40)), arr(m, () => r(1, 13))];
  },
  code: [
    ["xếp việc theo độ khó,     xếp thợ theo năng lực", "sort jobs by difficulty,     sort workers by ability"],
    ["lãi nhất = 0, j = 0", "best = 0, j = 0"],
    ["với từng thợ, từ yếu tới giỏi:", "for each worker, weakest first:"],
    ["    chừng nào việc j vừa sức:     lãi nhất = max(lãi nhất, lãi của j),     j tiến", "    while job j is within reach:     best = max(best, profit of j),     j moves on"],
    ["    tổng += lãi nhất", "    total += best"],
    ["trả về tổng", "return total"],
  ],

  record([D, P, Wk]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = D.length, m = Wk.length, J = D.map((d, i) => [d, P[i]]).sort((a, b) => a[0] - b[0] || a[1] - b[1]), Q = [...Wk].sort((a, b) => a - b), S = [], sm = n <= 8 && m <= 7; let j = 0, best = 0, bi = -1, answer = 0; const pay = []; Q.forEach((w, k) => { const j0 = j; while (j < n && J[j][0] <= w) { if (J[j][1] > best) { best = J[j][1]; bi = j; } j++; } answer += best; pay.push(best); if (sm) S.push({ k, w, j0, j, bi, best, tot: answer }); }); const hv = Q.map((w) => { let q = 0; J.forEach(([d, p]) => { if (d <= w) q = p; }); return q; }), nv = hv.reduce((a, b) => a + b, 0), x = Q.findIndex((_, i) => hv[i] < pay[i]);
    push(0, ["Giao việc sao cho lãi nhiều nhất", "Assign jobs for the most profit"], ["Mỗi cột là một việc: chiều cao là <b>lãi</b>, số ở dưới là <b>độ khó</b>. Thợ làm tối đa một việc không khó hơn năng lực của mình. Một việc <b>nhiều người cùng làm được</b>. Tổng lãi lớn nhất?", "Each column is a job: its height is the <b>profit</b>, the number below its <b>difficulty</b>. A worker does at most one job, no harder than their ability. A job <b>can be done by many</b>. What is the largest total?"], { k: 0, j: 0 });
    push(0, [`Lớn nhất là ${num(answer)}`, `The most is ${numE(answer)}`], sm ? [`Các thợ năng lực ${Q.join(", ")} lần lượt lãi ${pay.join(", ")}.`, `Workers of ability ${Q.join(", ")} earn ${pay.join(", ")}.`] : [`${num(m)} thợ, ${num(n)} việc.`, `${numE(m)} workers, ${numE(n)} jobs.`], { k: m, j: n, all: 1 });
    push(1, ["Mỗi người làm việc khó nhất mà mình làm nổi?", "Give each the hardest job they can do?"], x >= 0 ? [`Tổng chỉ được <b>${num(nv)}</b>. Thợ năng lực ${Q[x]} sẽ lãi ${num(hv[x])}, trong khi có việc dễ hơn lãi ${num(pay[x])}. <b>Khó hơn không có nghĩa là lời hơn.</b>`, `The total is only <b>${numE(nv)}</b>. The worker of ability ${Q[x]} would earn ${numE(hv[x])} while an easier job pays ${numE(pay[x])}. <b>Harder does not mean better paid.</b>`] : ["Ở đây trùng nhau, nhưng <b>khó hơn không có nghĩa là lời hơn</b>. Còn để mỗi thợ xem lại hết các việc thì tốn n × m bước.", "They agree here, but <b>harder does not mean better paid</b>. And letting every worker look at all jobs costs n × m steps."], { k: 0, j: 0 });
    push(2, ["Thợ giỏi hơn làm được mọi việc của thợ yếu hơn", "A stronger worker can do all a weaker one can"], ["Không ai tranh việc của ai, nên mỗi người chỉ cần <b>việc lời nhất trong tầm tay</b>. Xét từ người yếu nhất thì các việc trong tầm chỉ <b>thêm vào</b>, không bớt đi.", "Nobody takes a job from anyone, so each just needs <b>the best paid job in reach</b>. Going from the weakest up, the jobs in reach only <b>grow</b>."], { k: 0, j: 0, lines: [0, 1] });
    if (sm) S.forEach((t) => push(2, [`Thợ năng lực ${t.w}: lãi ${t.best}`, `Worker of ability ${t.w}: earns ${t.best}`], [t.j > t.j0 ? `Thêm ${t.j - t.j0} việc vào tầm tay. Việc lời nhất là <b>${t.best}</b>, tổng ${t.tot}.` : t.best ? `Không có thêm việc nào, vẫn là <b>${t.best}</b>. Tổng ${t.tot}.` : "Không việc nào vừa sức.", t.j > t.j0 ? `${t.j - t.j0} more job${es(t.j - t.j0)} in reach. The best pays <b>${t.best}</b>, total ${t.tot}.` : t.best ? `No new jobs, still <b>${t.best}</b>. Total ${t.tot}.` : "No job is within reach."], { k: t.k + 1, cur: t.k, j: t.j, j0: t.j0, bi: t.bi, lines: t.j > t.j0 ? [2, 3, 4] : [2, 4] })); else push(2, ["Hai danh sách cùng tiến", "Two lists move together"], [`${num(m)} thợ, con trỏ việc chỉ đi tới.`, `${numE(m)} workers, the job pointer only moves forward.`], { k: 0, j: 0, lines: [2, 3, 4] });
    end([`Tổng lãi lớn nhất: <b>${num(answer)}</b>.`, `The largest total: <b>${numE(answer)}</b>.`], ["Sắp xếp hai danh sách rồi quét một lượt: <b>O(n log n + m log m)</b>.", "Sort both lists, then one sweep: <b>O(n log n + m log m)</b>."], ["Câu hỏi giống nhau với ngưỡng tăng dần: <b>sắp các câu hỏi lại</b> để kết quả cũ dùng tiếp được.", "Same question with growing limits: <b>sort the questions</b> so earlier work carries over."], { k: m, j: n, all: 1 });
    return { answer, steps, J: sm ? J : [], Q: sm ? Q : [], pay, sm, answer };
  },

  draw(st, g, { J, Q, pay, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(quá nhiều việc để vẽ)", "(too many jobs to draw)"]); else { const n = J.length, u = Math.min(46, (W - 12) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * u, H = 104, yb = y + H + 14, mx = Math.max(...J.map((q) => q[1])); J.forEach(([d, p], i) => { const h = Math.max(4, (p / mx) * (H - 8)), on = i < st.j, b = st.bi === i, nw = st.cur != null && i >= st.j0 && i < st.j; g.box("j" + i, X(i), yb - h / 2, u - 8, h, { r: 5, c: b ? "g2" : nw ? "g1" : on ? "g0" : "soft", fill: on ? "tint" : "pane", on: b }); g.text("p" + i, X(i), yb - h - 9, String(p), { size: 13, bold: true, c: b ? "g2" : on ? "ink" : "soft" }); g.text("d" + i, X(i), yb + 14, String(d), { size: 13.5, bold: nw, c: nw ? "g1" : "soft" }); }); y = yb + 26; note("dl", ["độ khó của việc", "difficulty of the job"], { size: 12.5, c: "soft" }); y += 4; table("w", [Q.map(String), Q.map((_, k) => (k < st.k ? String(pay[k]) : ""))], (v, i, k) => (st.cur === k ? "g1!" : k < st.k ? (i ? "g2" : "") : ""), { side: [["thợ", "worker"], ["lãi", "earns"]], sw: 56, max: 46, h: 28 }); }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
