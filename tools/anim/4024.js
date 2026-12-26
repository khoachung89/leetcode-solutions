const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4024, Nearest Available Drone. One pass over the drones: skip those whose Manhattan distance exceeds their range, and keep the nearest, replacing it only when strictly nearer so that ties keep the smaller index. Viewers play, pause, step or scrub, switch language, change speed and try random 3 to 5 drones on a small map.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[0, 0, 8], [5, 3, 1], [2, 5, 4], [5, 4, 4]], [3, 3]] },
    ex1: { name: ["Hòa: lấy chỉ số nhỏ", "A tie: smaller index"], input: [[[2, 1, 5], [4, 4, 5], [6, 6, 8]], [5, 5]] },
    ex2: { name: ["Không drone nào tới nổi", "None can reach it"], input: [[[4, 4, 5]], [8, 6]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const t = [r(0, 6), r(0, 6)], D = [], k = r(3, 5); while (D.length < k) { const x = r(0, 6), v = r(0, 6); if ((x !== t[0] || v !== t[1]) && !D.some((d) => d[0] === x && d[1] === v)) D.push([x, v, r(1, 7)]); } return [D, t];
  },
  code: [
    "best, best_dist = -1, float(\"inf\")",
    "for i, (x, y, reach) in enumerate(drones):",
    "    dist = abs(x - tx) + abs(y - ty)",
    "    if dist <= reach and dist < best_dist:",
    "        best, best_dist = i, dist",
    "return best",
  ],

  record([D, [tx, ty]]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    let answer = -1, bd = Infinity; const S = D.map(([x, v, q], i) => { const d = Math.abs(x - tx) + Math.abs(v - ty), kind = d > q ? "far" : d < bd ? "best" : d === bd ? "tie" : "worse"; if (kind === "best") { bd = d; answer = i; } return { i, d, q, kind, b: answer, bd }; });
    const order = S.filter((q) => q.d <= q.q).sort((a, b) => a.d - b.d || a.i - b.i), plain = order.length ? order[0].i : -1; if (plain !== answer) throw new Error("recorded run differs from sorting the drones");
    const near = S.reduce((a, q) => (q.d < a.d ? q : a), S[0]), trap = near.i !== answer, m = (v) => num(v), pt = (a, b) => `(${m(a)}, ${m(b)})`, abs = (a, b) => `|${m(a)} − ${b < 0 ? `(${m(b)})` : m(b)}|`;
    push(0, ["Gọi drone nào tới mục tiêu?", "Which drone should go?"], [`Mục tiêu ở ${pt(tx, ty)}. Khoảng cách tính theo <b>ngang + dọc</b>. Drone chỉ bay được trong <b>tầm bay</b> của nó. Tìm drone gần nhất tới được; hòa thì lấy chỉ số nhỏ.`, `The target is at ${pt(tx, ty)}. Distance is <b>across + up or down</b>. A drone flies only within its <b>range</b>. Find the nearest that can get there; on a tie, the smaller index.`], { k: 0 });
    push(0, answer < 0 ? ["Không drone nào: −1", "No drone: −1"] : [`Đáp án: drone ${answer}`, `Answer: drone ${answer}`], answer < 0 ? ["Drone nào cũng ở quá tầm bay của mình.", "Every drone is beyond its own range."] : [`Cách mục tiêu <b>${bd}</b>, tầm bay ${D[answer][2]}.`, `Distance <b>${bd}</b>, range ${D[answer][2]}.`], { k: 0, b: answer });
    push(1, trap ? ["Cái bẫy: lấy drone gần nhất", "The trap: take the nearest"] : ["Đừng quên tầm bay", "Do not forget the range"], trap ? [`Drone ${near.i} gần nhất, cách ${near.d}, nhưng tầm bay chỉ ${near.q}: <b>không tới nổi</b>. Phần đường màu đỏ là phần nó thiếu.`, `Drone ${near.i} is the nearest at ${near.d}, but its range is only ${near.q}: it <b>cannot get there</b>. The red part of the path is what it lacks.`] : ["Drone gần nhất chưa chắc bay tới được. Phải xét <b>tầm bay trước</b>, rồi mới so khoảng cách.", "The nearest drone may be unable to get there. Check the <b>range first</b>, then compare distances."], trap ? { k: 0, i: near.i } : { k: 0 });
    push(1, ["Lọc trước, so sau", "Filter first, then compare"], ["Drone quá tầm thì bỏ. Còn lại, chỉ thay khi <b>gần hơn hẳn</b>: nhờ vậy khi hòa vẫn giữ chỉ số nhỏ hơn, không cần sắp xếp.", "Drop drones out of range. Among the rest, replace only when <b>strictly nearer</b>: ties then keep the smaller index, with no sorting."], { k: 0 });
    S.slice(0, 20).forEach((q) => { const [x, v] = D[q.i], calc = `${abs(x, tx)} + ${abs(v, ty)} = <b>${q.d}</b>`; push(2, { far: [`Drone ${q.i}: cách ${q.d} > tầm ${q.q}, bỏ`, `Drone ${q.i}: distance ${q.d} > range ${q.q}, skip`], best: [`Drone ${q.i}: cách ${q.d}, tốt nhất tới giờ`, `Drone ${q.i}: distance ${q.d}, best so far`], tie: [`Drone ${q.i}: cũng cách ${q.d}, giữ drone ${q.b}`, `Drone ${q.i}: also ${q.d}, keep drone ${q.b}`], worse: [`Drone ${q.i}: cách ${q.d}, xa hơn`, `Drone ${q.i}: distance ${q.d}, farther`] }[q.kind], { far: [`${calc}. Không tới nổi.`, `${calc}. It cannot get there.`], best: [`${calc}, không quá ${q.q}. Giữ drone ${q.i}.`, `${calc}, within ${q.q}. Keep drone ${q.i}.`], tie: [`${calc}. Bằng nhau, không gần hơn hẳn, nên không thay.`, `${calc}. Equal, not strictly nearer, so no change.`], worse: [`${calc}. Drone ${q.b} chỉ cách ${q.bd}.`, `${calc}. Drone ${q.b} is only ${q.bd} away.`] }[q.kind], { k: q.i + 1, i: q.i, b: q.b, lines: q.kind === "best" ? [1, 2, 3, 4] : [1, 2, 3] }); });
    end(answer < 0 ? ["<b>−1</b>: không drone nào tới được.", "<b>−1</b>: no drone can get there."] : [`Drone <b>${answer}</b>, cách ${bd}.`, `Drone <b>${answer}</b>, at distance ${bd}.`], ["Một lượt qua các drone: thời gian <b>O(n)</b>, bộ nhớ <b>O(1)</b>.", "One pass over the drones: time <b>O(n)</b>, memory <b>O(1)</b>."], ["Tìm nhỏ nhất có điều kiện: <b>lọc rồi mới so</b>. Chỉ thay khi nhỏ hơn hẳn thì hòa vẫn giữ chỉ số nhỏ. Họ hàng: bài 1779.", "A minimum with a condition: <b>filter, then compare</b>. A strict comparison keeps the smaller index on ties. A relative: problem 1779."], { k: D.length, b: answer, lines: [5] });
    return { answer, steps, D, T: [tx, ty], S: S.map((q) => ({ d: q.d, q: q.q, ok: q.d <= q.q })) };
  },

  draw(st, g, { D, T, S, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const xs = [T[0], ...D.map((d) => d[0])], ys = [T[1], ...D.map((d) => d[1])], lx = Math.min(...xs), hx = Math.max(...xs), ly = Math.min(...ys), hy = Math.max(...ys), u = Math.min(46, (W - 80) / Math.max(1, hx - lx), 210 / Math.max(1, hy - ly)), x0 = W / 2 + 8 - (hx - lx) * u / 2, X = (v) => x0 + (v - lx) * u, Y = (v) => 24 + (hy - v) * u, small = hx - lx < 13 && hy - ly < 13, bt = Y(ly) + 24;
    if (small) { for (let v = lx; v <= hx; v++) { g.line("gx" + v, X(v), Y(hy), X(v), Y(ly), { c: "line", w: 1 }); g.text("tx" + v, X(v), bt + 6, v, { size: 12.5 }); } for (let v = ly; v <= hy; v++) { g.line("gy" + v, X(lx), Y(v), X(hx), Y(v), { c: "line", w: 1 }); g.text("ty" + v, X(lx) - 26, Y(v), v, { size: 12.5 }); } }
    if (st.i !== undefined) { const [x, v, q] = D[st.i], h = Math.abs(x - T[0]), sx = Math.sign(T[0] - x), sy = Math.sign(T[1] - v), at = (t) => (t <= h ? [X(x + sx * t), Y(v)] : [X(T[0]), Y(v + sy * (t - h))]), d = S[st.i].d, seg = (key, a, b, c, dash) => { if (b > a) g.line(key, ...at(a), ...at(b), { c, w: 5, dash }); }, f = Math.min(q, d); seg("p1", 0, Math.min(f, h), "g2"); seg("p2", Math.max(0, h), Math.max(h, f), "g2"); seg("p3", Math.min(f, h), h, "red", true); seg("p4", Math.max(f, h), d, "red", true); }
    D.forEach(([x, v], i) => { const s = i === st.i ? "g1" : i === st.b ? "g2" : i < st.k && !S[i].ok ? "red" : "g0"; g.box("d" + i, X(x), Y(v), 28, 28, { t: i, size: 15, bold: true, r: 14, c: s, fill: i === st.i || i === st.b ? "solid" : "tint", ink: i === st.i || i === st.b ? undefined : "ink" }); });
    g.box("tg", X(T[0]), Y(T[1]), 28, 28, { t: "★", size: 16, r: 6, c: "g3", fill: "solid" });
    y = bt + 22; note("lg", ["★ mục tiêu     ○ drone (số là chỉ số)", "★ target     ○ drone (its index)"], { size: 13.5 });
    table("m", D.map((d, i) => [i, i < st.k || i === st.i ? S[i].d : "", S[i].q, i < st.k || i === st.i ? g.t(S[i].ok ? ["có", "yes"] : ["không", "no"]) : ""]), (v, i, j) => (i === st.i ? "g1" : i === st.b ? "g2" : i < st.k && !S[i].ok && j === 3 ? "red" : j ? "line" : "g0") + (j || (i !== st.i && i !== st.b) ? "" : "#"), { top: [["drone", "drone"], ["cách", "distance"], ["tầm bay", "range"], ["tới được?", "can reach?"]].map((t) => g.t(t)), max: 76, h: 28, size: 15 });
    if (st.done) ans(answer < 0 ? "−1" : ["drone " + answer, "drone " + answer]);
    g.text("floor", 0, y, "");
  },
};
