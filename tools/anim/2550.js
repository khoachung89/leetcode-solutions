const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2550, Count Collisions of Monkeys on a Polygon. Collisions come in many shapes, so count the ways without any. Two neighbours going different ways always meet, on a corner or on an edge; therefore only two ways are safe: everyone clockwise, or everyone counterclockwise. Viewers play, pause, step or scrub, switch language, change speed and try random polygons with 3 to 9 corners.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [5] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [3] },
    ex1: { name: ["Hình vuông", "A square"], input: [4] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(3, 9)];
  },
  code: [
    ["mỗi con khỉ có 2 hướng:   tất cả 2ⁿ cách", "each monkey has 2 directions:   2ⁿ ways in all"],
    ["không va chạm chỉ khi tất cả đi cùng chiều:   2 cách", "no collision only if all go the same way:   2 ways"],
    ["tính 2ⁿ mod (10⁹ + 7) bằng bình phương liên tiếp", "compute 2ⁿ mod (10⁹ + 7) by repeated squaring"],
    ["trả về (2ⁿ − 2) mod (10⁹ + 7)", "return (2ⁿ − 2) mod (10⁹ + 7)"],
  ],

  record([n]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const MD = 1000000007n, sq = []; let e = n, b = 2n, x = 1n, pw = 1; while (e > 0) { const on = e % 2 === 1; if (on) x = x * b % MD; sq.push({ p: pw, b: Number(b), on, x: Number(x) }); b = b * b % MD; e = Math.floor(e / 2); pw *= 2; } const answer = Number((x - 2n + MD) % MD), t2 = Number(x), sm = n <= 9, al = (v) => (sm ? Array(n).fill(v) : null), mix = (f) => (sm ? Array.from({ length: n }, (_, i) => f(i)) : null);
    push(0, [`${num(n)} con khỉ trên ${num(n)} đỉnh`, `${numE(n)} monkeys on ${numE(n)} corners`], ["Cùng lúc, mỗi con nhảy sang <b>một trong hai đỉnh kề</b>. Bao nhiêu cách có ít nhất một va chạm?", "At once, each jumps to <b>one of the two neighbouring corners</b>. How many ways have at least one collision?"], {});
    push(0, [`Có ${num(answer)} cách va chạm`, `${numE(answer)} ways collide`], [`Trong tổng số 2^${num(n)} cách${n < 30 ? ` = ${num(2 ** n)}` : ""}.`, `Out of 2^${numE(n)} ways${n < 30 ? ` = ${numE(2 ** n)}` : ""}.`], {});
    push(1, ["Đếm từng kiểu va chạm?", "Count each kind of collision?"], ["Va chạm có <b>nhiều kiểu chồng chéo</b>: ở đỉnh, trên cạnh, nhiều chỗ cùng lúc. Rất dễ đếm trùng.", "Collisions come in <b>many overlapping kinds</b>: on corners, on edges, several at once. Easy to double count."], {});
    push(2, ["Đếm phần ngược lại", "Count the opposite"], [`Tất cả có <b>2 × 2 × … = 2ⁿ</b> cách. Trừ đi các cách <b>không va chạm</b>.`, `There are <b>2 × 2 × … = 2ⁿ</b> ways. Take away those <b>without collisions</b>.`], { lines: [0] });
    push(2, ["Hai con kề nhau đi ngược nhau", "Two neighbours facing each other"], ["Chúng <b>gặp nhau trên cạnh</b>.", "They <b>meet on the edge</b>."], { D: mix((i) => (i === 1 ? -1 : 1)), lines: [1] });
    push(2, ["Hai con cùng tới một đỉnh", "Two going to the same corner"], ["Con 1 và con 3 đi ngược chiều nhau, cùng <b>đáp xuống đỉnh 2</b>.", "Monkeys 1 and 3 go opposite ways and both <b>land on corner 2</b>."], { D: mix((i) => (i === 0 ? 1 : i === 2 ? -1 : 0)), lines: [1] });
    push(2, ["Không va chạm: cùng chiều", "Safe: all the same way"], ["Con nào cũng phải đi <b>cùng chiều với con bên cạnh</b>, nên cả vòng cùng chiều.", "Everyone must go <b>the same way as the neighbour</b>, so the whole circle does."], { D: al(1), good: true, lines: [1] });
    push(2, ["Cách thứ hai: ngược lại", "The second one: the other way"], ["Chỉ có đúng <b>2 cách</b> an toàn.", "Exactly <b>2</b> ways are safe."], { D: al(-1), good: true, lines: [1] });
    push(2, ["Tính 2ⁿ cho nhanh", "Compute 2ⁿ quickly"], n < 64 ? [`${num(n)} = ${sq.filter((q) => q.on).map((q) => q.p).join(" + ")}: chỉ nhân các lũy thừa đó. Được <b>${num(t2)}</b>.`, `${numE(n)} = ${sq.filter((q) => q.on).map((q) => q.p).join(" + ")}: multiply just those powers. We get <b>${numE(t2)}</b>.`] : [`Bình phương liên tiếp, chỉ <b>${sq.length}</b> lần.`, `Repeated squaring takes just <b>${sq.length}</b> rounds.`], { S: true, lines: [2] });
    end([`2^${num(n)} − 2 cho <b>${num(answer)}</b>.`, `2^${numE(n)} − 2 gives <b>${numE(answer)}</b>.`], ["Bình phương liên tiếp: <b>O(log n)</b>.", "Repeated squaring: <b>O(log n)</b>."], ["\"Có ít nhất một\"? Đếm <b>phần không có</b> rồi lấy tổng trừ đi.", "\"At least one\"? Count <b>those with none</b> and subtract."], { D: al(1), good: true, lines: [3] });
    return { answer, steps, n, sm, sq, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { n, sm, sq, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (st.S) { note("sn", ["bình phương liên tiếp (mod 10⁹ + 7):", "repeated squaring (mod 10⁹ + 7):"], { size: 12.5 }); if (sq.length <= 7) chips("s", sq.map((q) => `2^${q.p} = ${q.b}`), (_, i) => (sq[i].on ? "g2!" : "-"), { size: 13.5, h: 29 }); else note("s2", [`${sq.length} lần bình phương`, `${sq.length} squarings`], { size: 14 }); } else if (!sm) note("b", ["(hình quá lớn để vẽ)", "(polygon too large to draw)"]); else { const R = 78, r0 = 13, cx = W / 2, cy = y + R + 22, pt = (i, q = R) => { const a = -Math.PI / 2 + i * 2 * Math.PI / n; return [cx + Math.cos(a) * q, cy + Math.sin(a) * q]; }, D = st.D, cnt = Array(n).fill(0); if (D) D.forEach((d, i) => { if (d) cnt[(i + d + n) % n]++; }); for (let i = 0; i < n; i++) { const p = pt(i), q = pt((i + 1) % n), x = D && D[i] === 1 && D[(i + 1) % n] === -1; g.line("e" + i, p[0], p[1], q[0], q[1], { c: x ? "red" : "soft", w: x ? 4 : 1.4 }); } if (D) D.forEach((d, i) => { if (!d) return; const p = pt(i), q = pt((i + d + n) % n), L = Math.hypot(q[0] - p[0], q[1] - p[1]), ux = (q[0] - p[0]) / L, uy = (q[1] - p[1]) / L, x = D[(i + d + n) % n] === -d, two = cnt[(i + d + n) % n] > 1, m = [(p[0] + q[0]) / 2 - cx, (p[1] + q[1]) / 2 - cy], ml = Math.hypot(...m) || 1, o = 9, ox = m[0] / ml * o, oy = m[1] / ml * o, t = x ? L * 0.44 : L - r0 - 4; g.line("a" + i, p[0] + ux * (r0 + 3) + ox, p[1] + uy * (r0 + 3) + oy, p[0] + ux * t + ox, p[1] + uy * t + oy, { c: st.good ? "g2" : x || two ? "red" : "g1", w: 2.6, arrow: true }); }); for (let i = 0; i < n; i++) { const p = pt(i), two = cnt[i] > 1; g.box("m" + i, p[0], p[1], 2 * r0, 2 * r0, { t: String(i + 1), size: 13.5, bold: true, r: r0, c: two ? "red" : st.good ? "g2" : "g0", fill: "tint", on: two }); } y = cy + R + 24; if (D) note("n", st.good ? ["không có va chạm", "no collision"] : ["đỏ: chỗ va chạm", "red: where they collide"], { size: 12.5 }); }
    if (st.done) ans([`${out} cách`, `${outE} ways`]);
    g.text("floor", 0, y, "");
  },
};
