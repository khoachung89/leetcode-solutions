const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2592, Maximize Greatness of an Array. Every number plays two roles: a target to be beaten and a challenger. With both rows sorted, each challenger goes for the smallest target not beaten yet; if it cannot beat that one it can beat none. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 1, 3, 1, 2, 3, 6]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 3, 5, 2, 1, 3, 1]] },
    ex1: { name: ["Tất cả bằng nhau", "All equal"], input: [[5, 5, 5, 5]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 10), () => r(1, 7))];
  },
  code: [
    ["sắp A tăng dần,     thắng = 0", "sort A,     wins = 0"],
    ["với mỗi x trong A từ nhỏ đến lớn:", "for each x in A from small to large:"],
    ["    x > A[thắng]:     thắng += 1          (x vượt mục tiêu nhỏ nhất còn lại)", "    x > A[wins]:     wins += 1          (x beats the smallest target left)"],
    ["trả về thắng", "return wins"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const S = [...A].sort((a, b) => a - b), n = S.length, sm = n <= 10 && S[n - 1] < 1000, T = [], P = []; let w = 0; S.forEach((x, i) => { const ok = x > S[w]; const tg = w; if (ok) { P.push([i, w]); w++; } if (sm) T.push({ i, x, tg, ok, m: P.length }); }); const answer = w;
    push(0, ["Xáo lại để vượt nhiều nhất", "Shuffle to beat as many as possible"], ["Đặt một bản xáo trộn của mảng lên chính nó. Đếm vị trí mà số mới <b>lớn hơn</b> số cũ.", "Lay a shuffled copy over the array. Count places where the new number is <b>larger</b> than the old one."], { raw: true });
    push(0, [`Nhiều nhất ${num(answer)} vị trí`, `At most ${numE(answer)} place${es(answer)}`], ["Mỗi đường nối là một cặp thắng: số trên lớn hơn số dưới.", "Each line is a win: the top number is larger."], { m: answer, fin: true });
    push(1, ["Thử mọi cách xáo trộn?", "Try every shuffle?"], ["Có <b>n!</b> cách. Nhưng vị trí không quan trọng, chỉ cần biết <b>số nào đè lên số nào</b>.", "There are <b>n!</b>. But positions do not matter, only <b>which number covers which</b>."], { raw: true });
    push(2, ["Mỗi số vừa đấu, vừa bị đấu", "Each number attacks and defends"], ["Hàng trên là người đấu, hàng dưới là mục tiêu, đều đã sắp. <b>Mục tiêu nhỏ nhất</b> dễ vượt nhất.", "Top row: challengers. Bottom row: targets. Both sorted. <b>The smallest target</b> is the easiest."], { m: 0, i: -1, tg: 0, lines: [0] });
    T.forEach((t) => push(2, t.ok ? [`${t.x} > ${S[t.tg]}: thắng, được ${t.m}`, `${t.x} > ${S[t.tg]}: a win, ${t.m} now`] : [`${t.x} không vượt được ${S[t.tg]}`, `${t.x} cannot beat ${S[t.tg]}`], t.ok ? ["Dùng số <b>vừa đủ mạnh</b>, để dành số lớn cho mục tiêu khó.", "Use a number that is <b>just strong enough</b>; keep big ones for hard targets."] : ["Các mục tiêu còn lại đều lớn hơn hoặc bằng, nên nó <b>không thắng được ai</b>.", "All targets left are at least as large, so it <b>beats nobody</b>."], { ...t, lines: t.ok ? [1, 2] : [1] })); if (!T.length) push(2, ["Hai con trỏ trên dãy đã sắp", "Two pointers on the sorted array"], ["Mỗi số xét đúng một lần.", "Each number is looked at once."], { lines: [1, 2] });
    end([`Nhiều nhất: <b>${num(answer)}</b>.`, `At most: <b>${numE(answer)}</b>.`], ["Sắp xếp rồi đi một lượt: <b>O(n log n)</b>.", "Sort, then one pass: <b>O(n log n)</b>."], ["Ghép để thắng nhiều nhất? Người <b>yếu nhất đủ sức</b> đấu mục tiêu <b>nhỏ nhất</b>.", "Pair up for most wins? The <b>weakest able</b> one takes the <b>smallest</b> target."], { m: answer, fin: true, lines: [3] });
    return { answer, steps, A, S, P, n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, S, P, n, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá lớn để vẽ)", "(array too large to draw)"]); else if (st.raw) cells("a", A, () => "", { max: 44 }); else { const sw = 58, wt = new Set(P.slice(0, st.m).map((q) => q[1])), wc = new Set(P.slice(0, st.m).map((q) => q[0])), C = table("c", [S], (v, _, j) => (j === st.i ? (st.ok ? "g1!" : "red!") : wc.has(j) ? "g1" : j < st.i || st.fin ? "-" : ""), { side: [g.t(["đấu", "attack"])], sw, max: 40, h: 32, size: 15 }), y1 = C.Y(0) + 16; y += 44; const D = table("d", [S], (v, _, j) => (j === st.tg && !st.fin ? (st.ok === false ? "red!" : "g2!") : wt.has(j) ? "g2" : ""), { side: [g.t(["mục tiêu", "target"])], sw, max: 40, h: 32, size: 15 }), y2 = D.Y(0) - 16; P.slice(0, st.m).forEach(([a, b], q) => g.line("p" + q, C.X(a), y1, D.X(b), y2, { c: "g2", w: a === st.i && !st.fin ? 3.6 : 2.2, arrow: true })); if (st.i >= 0 && st.ok === false) g.line("no", C.X(st.i), y1, D.X(st.tg), y2, { c: "red", w: 2.2, dash: true }); if (st.i != null && !st.fin) chips("z", [[`thắng: ${st.m}`, `wins: ${st.m}`]], () => (st.ok ? "g2!" : "g2"), { size: 13 }); }
    if (st.done) ans([`${out} vị trí`, `${outE} place${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
