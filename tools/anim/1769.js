const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1769, Minimum Number of Operations to Move All Balls to Each Box. Moving the target one box to the right puts every ball already passed one step further away. So the cost grows by the number of balls seen, once from each side. Viewers play, pause, step or scrub, switch language, change speed and try random rows of boxes.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["011001"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["110"] },
    ex1: { name: ["Không có quả bóng nào", "No balls at all"], input: ["000"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 9), () => r(0, 1)).join("")];
  },
  code: [
    ["bóng = 0,     phí = 0", "balls = 0,     cost = 0"],
    ["quét từ trái sang phải:", "sweep from left to right:"],
    ["    kết quả[i] = phí", "    answer[i] = cost"],
    ["    bóng + hộp[i],     phí + bóng", "    balls + box[i],     cost + balls"],
    ["bóng = 0,     phí = 0", "balls = 0,     cost = 0"],
    ["quét từ phải sang trái,     cộng thêm y như vậy", "sweep from right to left,     adding the same way"],
    ["trả về kết quả", "return answer"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, sm = n <= 9, L = [], R = Array(n).fill(0), T = [], Q = []; let b = 0, c = 0; for (let i = 0; i < n; i++) { L.push(c); if (sm) T.push({ i, b, c }); if (s[i] === "1") b++; c += b; } const tb = b; b = 0; c = 0; for (let i = n - 1; i >= 0; i--) { R[i] = c; if (sm) Q.push({ i, b, c }); if (s[i] === "1") b++; c += b; } const answer = L.map((v, i) => v + R[i]), sh = answer.length <= 10 ? answer.join(", ") : "…";
    push(0, ["Dồn hết bóng về từng hộp", "Bring all balls to each box"], ["Dời một quả sang hộp kề bên tốn 1 lượt. Với <b>mỗi hộp</b>, cần tổng cộng bao nhiêu lượt để dồn hết bóng về đó?", "Moving one ball to a neighbouring box costs 1. For <b>each box</b>, how many moves gather all balls there?"], {});
    push(0, ["Kết quả cho từng hộp", "The result for each box"], sm ? [`Lần lượt: ${sh}.`, `In order: ${sh}.`] : [`Có ${num(n)} hộp, ${num(tb)} quả bóng.`, `${numE(n)} boxes and ${numE(tb)} ball${es(tb)}.`], { a: answer });
    push(1, ["Với mỗi hộp, cộng khoảng cách mọi quả?", "Add all distances for each box?"], [`${num(n)} hộp × ${num(tb)} quả = <b>${num(n * tb)}</b> phép cộng. Hộp kề nhau gần như giống nhau, tính lại từ đầu là thừa.`, `${numE(n)} box${n === 1 ? "" : "es"} × ${numE(tb)} ball${es(tb)} = <b>${numE(n * tb)}</b> addition${es(n * tb)}. Neighbouring boxes are nearly alike, so starting over is waste.`], { far: true });
    push(2, ["Sang phải một hộp, mỗi quả bên trái xa thêm 1", "One box right: each ball behind is 1 further"], ["Phí của các quả bên trái chỉ <b>tăng đúng bằng số bóng đã đi qua</b>. Làm vậy từ hai phía rồi cộng lại.", "The cost of the balls on the left grows by exactly <b>the number of balls passed</b>. Do it from both sides and add."], { l: [], lines: [0] });
    if (sm) { T.forEach((t) => push(2, [`Từ trái, hộp ${t.i}: phí ${t.c}`, `From the left, box ${t.i}: cost ${t.c}`], t.i === 0 ? ["Chưa có quả nào ở bên trái.", "No ball on the left yet."] : [`Phí cũ ${L[t.i - 1]} + <b>${t.b}</b> quả đã đi qua = <b>${t.c}</b>.`, `Old cost ${L[t.i - 1]} + <b>${t.b}</b> ball${es(t.b)} passed = <b>${t.c}</b>.`], { l: L.slice(0, t.i + 1), i: t.i, side: 0, b: t.b, lines: [1, 2, 3] })); Q.forEach((t) => push(2, [`Từ phải, hộp ${t.i}: phí ${t.c}`, `From the right, box ${t.i}: cost ${t.c}`], t.i === n - 1 ? ["Chưa có quả nào ở bên phải.", "No ball on the right yet."] : [`Phí cũ ${R[t.i + 1]} + <b>${t.b}</b> quả đã đi qua = <b>${t.c}</b>. Cả hai phía: ${L[t.i]} + ${t.c} = <b>${answer[t.i]}</b>.`, `Old cost ${R[t.i + 1]} + <b>${t.b}</b> ball${es(t.b)} passed = <b>${t.c}</b>. Both sides: ${L[t.i]} + ${t.c} = <b>${answer[t.i]}</b>.`], { l: L, ri: t.i, i: t.i, side: 1, b: t.b, lines: [4, 5] })); } else push(2, ["Hai lượt quét", "Two sweeps"], ["Mỗi hộp vài phép cộng.", "A few additions per box."], { lines: [0, 1, 2, 3, 4, 5] });
    end([sm ? `Kết quả: <b>${sh}</b>.` : `Đã tính xong ${num(n)} hộp.`, sm ? `The result: <b>${sh}</b>.` : `All ${numE(n)} boxes are done.`], ["Hai lượt quét: <b>O(n)</b>.", "Two sweeps: <b>O(n)</b>."], ["Tổng khoảng cách tới mọi điểm? Dời đích một bước và <b>cập nhật bằng số điểm mỗi bên</b>.", "Sum of distances to all points? Shift the target one step and <b>update by the count on each side</b>."], { l: L, ri: 0, lines: [6] });
    return { answer, steps, s: sm ? s : "", R, n, sm, answer };
  },

  draw(st, g, { s, R, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều hộp để vẽ)", "(too many boxes to draw)"]); else { const sw = 62, u = Math.min(46, (W - sw - 12) / n), x0 = (W - sw - u * n) / 2 + sw, X = (i) => x0 + (i + 0.5) * u, y0 = y + 38; s.split("").forEach((c, i) => { const now = st.i === i, pas = st.i != null && (st.side ? i > st.i : i < st.i); g.box("x" + i, X(i), y0 + 14, u - 5, 40, { t: "", r: 6, c: now ? "g1" : "line", fill: "pane", on: now }); if (c === "1") { const rd = Math.min(24, u - 12); g.box("o" + i, X(i), y0 + 14, rd, rd, { t: "", r: rd / 2, c: st.i == null || pas ? "g0" : "soft", fill: pas ? "solid" : "tint" }); } if (!st.far) g.text("n" + i, X(i), y0 - 18, String(i), { size: 13, c: now ? "g1" : "soft", bold: now }); if (st.far && i === 0) s.split("").forEach((d, j) => { if (d === "1" && j) g.line("f" + j, X(0), y0 - 4 - 0, X(j), y0 - 4, { c: "red", w: 1.8, bend: 18 }); }); }); y = y0 + 46; const row = (key, lb, V, lk) => { g.text(key + "l", x0 - 32, y + 14, lb, { size: 12.5, c: "soft" }); V.forEach((v, i) => g.box(key + i, X(i), y + 14, u - 5, 28, { t: String(v), size: 16, bold: true, r: 5, ...look(lk(i, v)) })); y += 33; }; if (st.l && (st.part === 2 || st.done)) { const E = Array.from({ length: n }, (_, i) => i); row("l", ["từ trái", "left"], E.map((i) => (i < st.l.length ? st.l[i] : "")), (i, v) => (v === "" ? "line~" : st.i === i && !st.side ? "g1!" : "g3")); row("r", ["từ phải", "right"], E.map((i) => (st.ri != null && i >= st.ri ? R[i] : "")), (i, v) => (v === "" ? "line~" : st.i === i && st.side ? "g1!" : "g3")); row("s", ["tổng", "total"], E.map((i) => (st.ri != null && i >= st.ri ? answer[i] : "")), (i, v) => (v === "" ? "line~" : st.i === i ? "g2#" : "g2")); if (st.b != null) { y += 3; chips("c", [[`bóng đã qua: ${st.b}`, `balls passed: ${st.b}`]], () => "g0", { size: 14, h: 26 }); } } else if (st.a) row("a", ["kết quả", "result"], st.a, () => "g2"); }
    if (st.done) ans(sm ? answer.join(", ") : "✓");
    g.text("floor", 0, y, "");
  },
};
