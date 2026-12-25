const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4122, Earliest Signal Activation Times. A node lights up only after enough signals have reached it. Signals leave a heap in order of arrival, so the required-th arrival at a node is exactly its activation time. Viewers play, pause, step or scrub, switch language, change speed and try random networks.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [6, [[0, 1, 2], [0, 2, 3], [1, 3, 4], [2, 3, 1], [0, 4, 9], [2, 4, 5], [3, 5, 2], [4, 5, 1]], [1, 1, 1, 2, 1, 2]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [4, [[0, 1, 2], [1, 2, 3], [0, 2, 5], [2, 3, 1]], [3, 1, 2, 1]] },
    ex1: { name: ["Có đỉnh không bật", "One never lights"], input: [3, [[0, 1, 1], [0, 2, 1]], [1, 1, 2]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(4, 6), e = []; for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) if (r(0, 9) < 5) e.push([a, b, r(1, 9)]); return [n, e, arr(n, () => r(1, 2))];
  },
  code: [
    ["bật[0] = 0, đưa các tín hiệu của đỉnh 0 vào heap", "on[0] = 0, push the signals of node 0 into a heap"],
    ["khi heap còn tín hiệu:", "while the heap has signals:"],
    ["    lấy tín hiệu đến sớm nhất (t, v)", "    pop the earliest arrival (t, v)"],
    ["    nếu v đã bật: bỏ qua", "    if v is already on: skip"],
    ["    đã_nhận[v] += 1", "    received[v] += 1"],
    ["    nếu đã_nhận[v] = cần[v]:", "    if received[v] = needed[v]:"],
    ["        bật[v] = t, gửi tín hiệu theo các cạnh ra", "        on[v] = t, send signals along its edges"],
    ["return bật  (chưa bật: −1)", "return on  (never lit: −1)"],
  ],

  record([n, E, K]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const on = Array(n).fill(-1), got = Array(n).fill(0); on[0] = 0; let H = []; const add = (u) => { E.forEach(([a, b, d], j) => { if (a === u && on[b] < 0) H.push([on[u] + d, b, j]); }); H.sort((x, y) => x[0] - y[0] || x[1] - y[1]); }, snap = () => (n < 9 ? { on: [...on], got: [...got], H: H.map((h) => [...h]) } : {}); add(0); const log = [{ first: true, ...snap() }];
    while (H.length) { const [t, v, j] = H.shift(), late = on[v] >= 0; if (!late) { got[v]++; if (got[v] === K[v]) { on[v] = t; add(v); } } if (log.length < 50) log.push({ t, v, j, late, lit: !late && on[v] === t && got[v] === K[v], ...snap() }); }
    const answer = on, v0 = K.findIndex((k, v) => v && k > 1 && on[v] >= 0), base = { on: Array(n).fill(-1), got: Array(n).fill(0) }, fin = n < 9 ? { on, got } : base, show = answer.length > 10 ? "…" : `[${answer.map((x) => String(x).replace("-", "−")).join(", ")}]`;
    push(0, ["Đỉnh 0 bật đầu tiên", "Node 0 lights first"], ["Đỉnh nào vừa bật thì <b>gửi tín hiệu</b> theo mọi mũi tên đi ra. Số trên mũi tên là thời gian đi đường.", "A node that lights up <b>sends a signal</b> along each outgoing arrow. The number on an arrow is the travel time."], base);
    push(0, ["Phải nhận đủ tín hiệu mới bật", "Enough signals are needed"], ["Số nhỏ cạnh mỗi đỉnh: <b>đã nhận / cần nhận</b>. Đủ rồi mới bật.", "The small numbers by each node: <b>received / needed</b>. Only then does it light up."], base);
    push(0, ["Mỗi đỉnh bật lúc nào?", "When does each node light?"], [`Kết quả là <b>${show}</b>, với −1 nghĩa là không bao giờ bật.`, `The result is <b>${show}</b>, where −1 means never.`], fin);
    push(1, ["Lấy đường đi ngắn nhất?", "Take the shortest path?"], v0 > 0 ? [`Đỉnh ${v0} cần ${K[v0]} tín hiệu. Tín hiệu đầu tiên tới <b>chưa đủ</b>, nên thời điểm bật không phải là đường ngắn nhất.`, `Node ${v0} needs ${K[v0]} signals. The first arrival is <b>not enough</b>, so its time is not the shortest path.`] : ["Đúng khi mọi đỉnh chỉ cần 1 tín hiệu. Nếu cần 2 thì tín hiệu đầu tiên <b>chưa đủ</b>.", "That works when each node needs one signal. If it needs 2, the first arrival is <b>not enough</b>."], base);
    push(1, ["Chạy đồng hồ từng giây?", "Tick the clock second by second?"], ["Một mũi tên có thể mất tới <b>một tỉ</b> đơn vị thời gian.", "A single arrow can take up to <b>one billion</b> time units."], base);
    push(2, ["Nhảy tới tín hiệu kế tiếp", "Jump to the next arrival"], ["Xếp mọi tín hiệu đang bay theo <b>giờ đến</b>. Lấy ra lần lượt thì tín hiệu thứ k của một đỉnh chính là lúc nó bật.", "Keep all signals in flight sorted by <b>arrival time</b>. Popped in order, a node's k-th signal is the moment it lights."], { ...log[0], lines: [0] });
    log.slice(1).forEach((l) => push(2, [`Lúc ${num(l.t)}: tín hiệu tới đỉnh ${l.v}`, `Time ${numE(l.t)}: a signal reaches node ${l.v}`], l.late ? ["Đỉnh này đã bật rồi, <b>bỏ qua</b>.", "This node is already on, so <b>skip it</b>."] : l.lit ? [`Nhận ${K[l.v]}/${K[l.v]}: <b>đủ rồi, bật!</b> Nó gửi tiếp tín hiệu theo các mũi tên của mình.`, `Received ${K[l.v]}/${K[l.v]}: <b>enough, it lights!</b> It sends signals along its own arrows.`] : [`Mới nhận ${l.got ? l.got[l.v] : ""}/${K[l.v]}, <b>chưa đủ</b>, chờ tiếp.`, `Only ${l.got ? l.got[l.v] : ""}/${K[l.v]} so far, <b>not enough</b>, keep waiting.`], { ...l, lines: l.late ? [1, 2, 3] : l.lit ? [2, 4, 5, 6] : [2, 4, 5] }));
    end([`Hết tín hiệu. Đáp án: <b>${show}</b>.`, `No signals left. Answer: <b>${show}</b>.`], ["Mỗi mũi tên sinh nhiều nhất một tín hiệu: <b>100.000</b> lần vào ra heap.", "Each arrow makes at most one signal: <b>100,000</b> heap operations."], ["Muốn biết việc xảy ra theo thời gian, hãy cho <b>sự kiện vào heap</b>. Đếm tới lần thứ k thay vì lần đầu là đủ.", "To follow events in time, <b>put them in a heap</b>. Counting to the k-th arrival instead of the first is all that changes."], { ...fin, lines: [7] });
    return { answer, steps, n, E, K };
  },

  draw(st, g, { n, E, K, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const graph = (k, P, E, f = () => "", e = () => "", o = {}) => { const r = o.r || 16, ww = o.w || Math.min(W - 16, 420), x0 = (o.x || W / 2) - ww / 2 + r, w = ww - 2 * r, y0 = y + r + 3, h = (o.h || 170) - 2 * r, X = (i) => x0 + P[i][0] * w, Y = (i) => y0 + P[i][1] * h; E.forEach(([a, b, t], j) => { const s = look(e(j)), dx = X(b) - X(a), dy = Y(b) - Y(a), d = Math.hypot(dx, dy) || 1, q = r + 2; g.line(k + "e" + j, X(a) + dx / d * q, Y(a) + dy / d * q, X(b) - dx / d * q, Y(b) - dy / d * q, { c: s.c === "line" ? "soft" : s.c, w: s.on ? 4 : 2, arrow: o.arrow, dim: s.dim, dash: s.dash }); if (t !== undefined) g.text(k + "w" + j, (X(a) + X(b)) / 2 - dy / d * 11, (Y(a) + Y(b)) / 2 + dx / d * 11, t, { size: 13.5, bold: true, c: s.c === "line" ? "soft" : s.c, dim: s.dim }); }); P.forEach((p, i) => g.box(k + i, X(i), Y(i), 2 * r, 2 * r, { t: p[2] ?? i, size: 15, bold: true, r, ...look(f(i)) })); y = y0 + h + r + 8; return { X, Y }; };
    const P = [0, 0, [[0, .5], [1, .5]], [[0, .5], [1, 0], [1, 1]], [[0, .5], [.45, 0], [.5, 1], [1, .4]], [[0, .5], [.35, 0], [.4, 1], [.8, 0], [1, .8]], [[0, .5], [.3, 0], [.32, 1], [.72, 0], [.7, 1], [1, .5]]][n];
    y = 16; const G = graph("g", P, E, (i) => (st.v === i ? (st.lit ? "g2!" : st.late ? "red!" : "g1!") : st.on[i] >= 0 || i === 0 ? "g2" : ""), (j) => (j === st.j ? "g1!" : st.on[E[j][0]] >= 0 || (st.H && E[j][0] === 0) ? "g2" : ""), { arrow: true, h: 190, w: Math.min(W - 60, 430) });
    P.forEach((p, i) => { const up = p[1] < .5 || i === 0; g.text("k" + i, i ? G.X(i) : G.X(0) - 14, G.Y(i) + (up ? -26 : 26), i ? [`${st.got[i]}/${K[i]}`, `${st.got[i]}/${K[i]}`] : ["bắt đầu", "start"], { size: 13, bold: true, c: "soft" }); }); y += 16;
    note("tc", ["giờ bật của từng đỉnh", "lighting time of each node"]); cells("t", st.on.map((v, i) => (v >= 0 ? v : i === 0 ? 0 : st.done ? "−1" : "")), (v, i) => (v === "" ? "-" : v === "−1" ? "red" : "g2" + (i === st.v && st.lit ? "!" : "")), { h: 32 });
    if (st.H && !st.done) { note("hc", ["tín hiệu đang bay, sớm nhất trước", "signals in flight, earliest first"]); if (st.H.length) chips("h", st.H.map((h) => `${h[0]} → ${h[1]}`), (v, i) => (i ? "" : "g0"), { size: 14 }); else chips("he", [["hết", "none"]], () => "-"); }
    g.text("floor", 0, y, "");
  },
};
