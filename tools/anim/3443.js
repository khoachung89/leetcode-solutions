const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3443, Maximum Manhattan Distance After K Changes. Judge every prefix on its own. Steps that walk back are waste, each change turns one of them into progress and adds two, and the distance can never exceed the number of steps. Viewers play, pause, step or scrub, switch language, change speed and try random walks.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["NEESWWSN", 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["NWSE", 1] },
    ex1: { name: ["Không được sửa", "No changes allowed"], input: ["NNESW", 0] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(5, 8), () => "NSEW"[r(0, 3)]).join(""), r(0, 3)];
  },
  code: [
    ["đếm bắc, nam, đông, tây = 0,   tốt nhất = 0", "north, south, east, west = 0,   best = 0"],
    ["với mỗi lệnh,   t = số lệnh đã đi:", "for each move,   t = moves so far:"],
    ["    tăng số đếm của hướng đó", "    increase that direction's count"],
    ["    xa = |bắc − nam| + |đông − tây|", "    dist = |north − south| + |east − west|"],
    ["    tốt nhất = max(tốt nhất,   min(xa + 2 · k,   t))", "    best = max(best,   min(dist + 2 · k,   t))"],
    ["trả về tốt nhất", "return best"],
  ],

  record([s, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, c = { N: 0, S: 0, E: 0, W: 0 }, D = { N: [0, 1], S: [0, -1], E: [1, 0], W: [-1, 0] }, op = { N: "S", S: "N", E: "W", W: "E" }, T = [], sm = n <= 10, walk = (q) => { const o = [[0, 0]]; for (const ch of q) o.push([o.at(-1)[0] + D[ch][0], o.at(-1)[1] + D[ch][1]]); return o; }; let answer = 0, bt = 0; for (let i = 0; i < n; i++) { c[s[i]]++; const d = Math.abs(c.N - c.S) + Math.abs(c.E - c.W), v = Math.min(d + 2 * k, i + 1), o = answer; if (v > answer) { answer = v; bt = i + 1; } if (sm) { const ls = new Set([c.N >= c.S ? "S" : "N", c.E >= c.W ? "W" : "E"]), fx = []; const q = [...s.slice(0, i + 1)].map((ch, x) => { if (ls.has(ch) && fx.length < k) { fx.push(x); return op[ch]; } return ch; }); T.push({ t: i + 1, d, v, o, w: (i + 1 - d) / 2, q, fx, p: walk(q), b: answer }); } } const P = sm ? walk(s) : null, B = sm ? T[bt - 1] : null, pts = sm ? [...P, ...T.flatMap((t) => t.p)] : [[0, 0]], bb = [Math.min(...pts.map((p) => p[0])), Math.max(...pts.map((p) => p[0])), Math.min(...pts.map((p) => p[1])), Math.max(...pts.map((p) => p[1]))];
    push(0, ["Robot đi theo chuỗi lệnh", "A robot follows a string of moves"], [`N, S, E, W là bắc, nam, đông, tây. Được sửa tối đa <b>${num(k)}</b> lệnh.`, `N, S, E, W are compass moves. You may change at most <b>${numE(k)}</b>.`], { t: n });
    push(0, [`Xa nhất có thể: ${num(answer)}`, `Farthest possible: ${numE(answer)}`], ["Tính ở <b>bất kỳ thời điểm nào</b> trên đường, không chỉ ở cuối.", "Measured at <b>any moment</b> on the way, not just at the end."], B ? { t: B.t, m: B } : {});
    push(1, ["Chỉ xét điểm cuối cùng?", "Look only at the end?"], ["Sai. Có khi giữa đường mới là lúc <b>xa nhất</b>.", "Wrong. The farthest moment may be <b>halfway</b>."], { t: n });
    push(1, ["Thử mọi cách sửa?", "Try every way to change?"], ["Số cách sửa <b>quá lớn</b>. Nhưng các lệnh đi lùi thì giống nhau cả.", "There are <b>too many</b> ways. But all backward moves are alike."], { t: n });
    push(2, ["Mỗi lệnh sửa được thêm 2", "Each change is worth 2"], ["Bớt một bước lùi, thêm một bước tiến. Nhưng không thể <b>xa hơn số bước đã đi</b>.", "One step back fewer, one step forward more. Yet never <b>farther than the steps taken</b>."], { t: 0, lines: [3, 4] });
    T.forEach((t) => push(2, [`Sau ${num(t.t)} bước: tối đa ${num(t.v)}`, `After ${numE(t.t)} step${es(t.t)}: up to ${numE(t.v)}`], [`Đang cách ${num(t.d)}, có ${num(t.w)} bước lùi. min(${num(t.d)} + ${num(2 * k)}, ${num(t.t)}) = <b>${num(t.v)}</b>${t.v > t.o ? ", kỷ lục mới" : ""}.`, `Now ${numE(t.d)} away with ${numE(t.w)} wasted. min(${numE(t.d)} + ${numE(2 * k)}, ${numE(t.t)}) = <b>${numE(t.v)}</b>${t.v > t.o ? ", a new record" : ""}.`], { t: t.t, m: t, b: t.b, lines: [1, 2, 3, 4] })); if (!sm) push(2, ["Làm vậy sau mỗi bước", "Do this after every step"], [`Tốt nhất là <b>${num(answer)}</b>.`, `The best is <b>${numE(answer)}</b>.`], { lines: [1, 2, 3, 4] });
    end([`Xa nhất: <b>${num(answer)}</b>.`, `Farthest: <b>${numE(answer)}</b>.`], ["Một lượt duyệt: <b>O(n)</b>, chỉ nhớ bốn số đếm.", "One pass: <b>O(n)</b>, keeping just four counts."], ["Hỏi lớn nhất <b>tại một thời điểm</b>? Xét từng đoạn đầu riêng biệt.", "The best <b>at some moment</b>? Judge each prefix independently."], B ? { t: B.t, m: B, lines: [5] } : { lines: [5] });
    return { answer, steps, s, k, sm, P, bb };
  },

  draw(st, g, { s, k, sm, P, bb, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều lệnh để vẽ)", "(too many moves to draw)"]); else { const t = st.t ?? 0, m = st.m, fx = new Set(m ? m.fx : []); note("a", ["các lệnh:", "the moves:"], { size: 13 }); cells("s", [...s], (_, i) => (i >= t ? "-" : fx.has(i) ? "red!" : "g0"), { idx: false, max: 36, h: 30, size: 16 }); note("a2", ["sau khi sửa:", "after the changes:"], { size: 13 }); cells("q", m ? [...m.q, ...Array(s.length - m.q.length).fill("")] : Array(s.length).fill(""), (_, i) => (m && i < m.q.length ? (fx.has(i) ? "g2!" : "g2") : "-"), { idx: false, max: 36, h: 30, size: 16 });
    const [x1, x2, z1, z2] = bb, u = Math.min(34, (W - 50) / Math.max(1, x2 - x1), 190 / Math.max(1, z2 - z1)), x0 = W / 2 - (x2 - x1) * u / 2, y0 = y + 12, X = (v) => x0 + (v - x1) * u, Y = (v) => y0 + (z2 - v) * u; for (let i = x1; i <= x2; i++) g.line("gx" + i, X(i), Y(z2) - 5, X(i), Y(z1) + 5, { c: "line", w: 1 }); for (let j = z1; j <= z2; j++) g.line("gy" + j, X(x1) - 5, Y(j), X(x2) + 5, Y(j), { c: "line", w: 1 });
    const path = (key, Q, c, o, w) => { for (let i = 1; i < Q.length; i++) g.line(key + i, X(Q[i - 1][0]) + o, Y(Q[i - 1][1]) + o, X(Q[i][0]) + o, Y(Q[i][1]) + o, { c, w, layer: 2 }); const e = Q.at(-1); if (Q.length > 1) g.box(key + "e", X(e[0]) + o, Y(e[1]) + o, 12, 12, { t: "", r: 6, c, fill: "solid", layer: 2 }); }; path("p", P.slice(0, t + 1), "g0", -2.5, 3); if (m) path("m", m.p, "g2", 2.5, 4); g.box("o", X(0), Y(0), 13, 13, { t: "", r: 3, ...look("ink#"), layer: 2 }); y = Y(z1) + 14;
    note("n", ["ô đen: xuất phát; xanh lá: đường đã sửa", "black: start; green: the changed path"], { size: 13 }); if (st.b != null && !st.done) chips("z", [[`cách ${m.d}`, `now ${m.d}`], [`sửa: ${m.v}`, `changed: ${m.v}`], [`tốt nhất: ${st.b}`, `best: ${st.b}`]], (_, i) => ["g0", "g2", "g4"][i], { size: 14 }); }
    if (st.done) ans([`xa ${answer}`, `distance ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
