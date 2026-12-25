const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3380, Maximum Area Rectangle With Point Constraints I. A rectangle with level sides is fixed by one diagonal, so choose its bottom left and top right corners. The other two corners must exist, and the closed box must hold exactly four points. Viewers play, pause, step or scrub, switch language, change speed and try random sets of points.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 1], [1, 3], [1, 5], [4, 1], [4, 3], [4, 5], [6, 1], [6, 3], [2, 2]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 1], [1, 3], [3, 1], [3, 3], [1, 2], [3, 2]]] },
    ex1: { name: ["Bị một điểm chắn", "One point in the way"], input: [[[1, 1], [1, 3], [3, 1], [3, 3], [2, 2]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const xs = [r(0, 1), r(2, 3), r(4, 6)], ys = [r(0, 1), r(2, 3), r(4, 5)], S = new Map(); for (let q = 0; q < 14 && S.size < 8; q++) { const p = [xs[r(0, 2)], ys[r(0, 2)]]; S.set(p.join(), p); } const e = [r(0, 6), r(0, 5)]; S.set(e.join(), e); return [[...S.values()]];
  },
  code: [
    ["tốt nhất = −1", "best = −1"],
    ["với mỗi điểm A (dưới trái)   và   mỗi điểm B (trên phải):", "for each point A (bottom left)   and   each point B (top right):"],
    ["    hai góc còn lại   (xA, yB)   và   (xB, yA)   phải có mặt", "    the other corners   (xA, yB)   and   (xB, yA)   must exist"],
    ["    đếm các điểm nằm trong hộp, tính cả cạnh", "    count the points in the box, edges included"],
    ["    đúng 4 điểm:   tốt nhất = max(tốt nhất,   rộng × cao)", "    exactly 4:   best = max(best,   width × height)"],
    ["trả về tốt nhất", "return best"],
  ],

  record([P]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const has = new Set(P.map(([a, b]) => a + "," + b)), n = P.length, T = []; let answer = -1, br = null, pr = 0, ms = null; for (const [a, b] of P) for (const [c, d] of P) { if (a >= c || b >= d) continue; pr++; const mi = [[a, d], [c, b]].filter(([x, z]) => !has.has(x + "," + z)); if (mi.length) { ms ||= { q: [a, b, c, d], mi }; continue; } const I = P.map(([x, z], i) => (x >= a && x <= c && z >= b && z <= d ? i : -1)).filter((i) => i >= 0), ar = (c - a) * (d - b), ok = I.length === 4, w = ok && ar > answer; if (w) { answer = ar; br = [a, b, c, d]; } T.push({ q: [a, b, c, d], I, ar, ok, w, bs: answer }); }
    const mx = Math.max(...P.map((p) => p[0])), my = Math.max(...P.map((p) => p[1])), sm = mx <= 8 && my <= 8, at = (x, z) => `(${x}, ${z})`;
    push(0, ["Chọn 4 điểm làm 4 góc hình chữ nhật", "Pick 4 points as a rectangle's corners"], ["Cạnh song song với trục. <b>Không điểm nào khác</b> được nằm bên trong hay trên cạnh.", "Its sides are level and upright. <b>No other point</b> may lie inside or on an edge."], {});
    push(0, answer < 0 ? ["Không có hình nào hợp lệ", "No rectangle is valid"] : [`Diện tích lớn nhất: ${num(answer)}`, `The largest area: ${numE(answer)}`], answer < 0 ? ["Khi đó trả về −1.", "Then we return −1."] : [`${num(br[2] - br[0])} × ${num(br[3] - br[1])}.`, `${numE(br[2] - br[0])} × ${numE(br[3] - br[1])}.`], { q: br, ok: true });
    push(1, ["Thử mọi bộ bốn điểm?", "Try every set of four points?"], ["Được, nhưng thừa: một <b>đường chéo</b> đã xác định cả hình.", "It works but is wasteful: one <b>diagonal</b> already fixes the whole shape."], {});
    push(1, ["Chỉ kiểm tra bốn góc?", "Check only the four corners?"], ["Chưa đủ: có thể còn điểm khác <b>nằm trong hoặc trên cạnh</b>.", "Not enough: another point may <b>lie inside or on an edge</b>."], {});
    push(2, ["Chọn góc dưới trái và góc trên phải", "Choose bottom left and top right"], [`Có ${num(pr)} cặp điểm như vậy. Hai góc kia suy ra ngay.`, `There ${pr === 1 ? "is" : "are"} ${numE(pr)} such pair${es(pr)}. The other two corners follow.`], { lines: [0, 1] });
    if (sm && ms) push(2, [`${at(ms.q[0], ms.q[1])} và ${at(ms.q[2], ms.q[3])}: thiếu góc`, `${at(ms.q[0], ms.q[1])} and ${at(ms.q[2], ms.q[3])}: corner missing`], [`Không có điểm ở ${ms.mi.map((p) => at(...p)).join(" và ")}. Các cặp thiếu góc khác cũng <b>bỏ qua</b>.`, `There is no point at ${ms.mi.map((p) => at(...p)).join(" or ")}. Other pairs like this are <b>skipped</b> too.`], { q: ms.q, mi: ms.mi, bs: -1, lines: [1, 2] });
    if (sm) T.forEach((t) => push(2, [`${at(t.q[0], t.q[1])} và ${at(t.q[2], t.q[3])}: ${num(t.I.length)} điểm`, `${at(t.q[0], t.q[1])} and ${at(t.q[2], t.q[3])}: ${numE(t.I.length)} points`], t.ok ? [`Đúng 4 góc, diện tích <b>${num(t.ar)}</b>${t.w ? ", lớn nhất tới giờ." : ", không hơn."}`, `Just the 4 corners, area <b>${numE(t.ar)}</b>${t.w ? ", the largest so far." : ", no better."}`] : [`Ngoài 4 góc còn <b>${num(t.I.length - 4)} điểm khác</b>. Loại.`, `Besides the corners there ${t.I.length === 5 ? "is" : "are"} <b>${numE(t.I.length - 4)} other point${es(t.I.length - 4)}</b>. Reject.`], { ...t, lines: t.ok ? [2, 3, 4] : [2, 3] })); else push(2, ["Đếm điểm trong mỗi hộp", "Count points in each box"], ["Đủ bốn góc và đúng 4 điểm thì hợp lệ.", "All corners present and exactly 4 points means valid."], { lines: [2, 3, 4] });
    end(answer < 0 ? ["Không có hình nào: <b>−1</b>.", "No rectangle: <b>−1</b>."] : [`Diện tích lớn nhất: <b>${num(answer)}</b>.`, `The largest area: <b>${numE(answer)}</b>.`], ["Mọi cặp, mỗi cặp đếm n điểm: <b>O(n³)</b>, với n ≤ 10 là rất nhỏ.", "Every pair, counting n points each: <b>O(n³)</b>, tiny for n ≤ 10."], ["Giới hạn chỉ 10 điểm? Đó là lời mời <b>vét cạn gọn gàng</b>.", "Only 10 points? That invites <b>a tidy brute force</b>."], { q: br, ok: true, lines: [5] });
    return { answer, steps, P, mx, my, sm };
  },

  draw(st, g, { P, mx, my, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(tọa độ quá lớn để vẽ)", "(coordinates too large to draw)"]); else { const u = Math.min(40, (W - 60) / Math.max(mx, 1)), ty = y + 16, X = (v) => W / 2 + 8 + (v - mx / 2) * u, Y = (v) => ty + (my - v) * u, q = st.q; for (let i = 0; i <= mx; i++) { g.line("gx" + i, X(i), Y(0) + 6, X(i), Y(my) - 6, { c: "line", w: 1 }); g.text("tx" + i, X(i), Y(0) + 21, i, { size: 12.5 }); } for (let i = 0; i <= my; i++) { g.line("gy" + i, X(0) - 6, Y(i), X(mx) + 6, Y(i), { c: "line", w: 1 }); g.text("ty" + i, X(0) - 20, Y(i), i, { size: 12.5 }); }
    if (q) { const [a, b, c, d] = q; g.box("q", (X(a) + X(c)) / 2, (Y(b) + Y(d)) / 2, (c - a) * u, (d - b) * u, { t: "", r: 2, ...look((st.mi ? "soft" : st.ok ? "g2" : "red") + "!") }); (st.mi || []).forEach(([x, z], i) => g.box("m" + i, X(x), Y(z), 20, 20, { t: "", r: 10, ...look("red!~") })); }
    const cr = (x, z) => q && (x === q[0] || x === q[2]) && (z === q[1] || z === q[3]); P.forEach(([x, z], i) => { const ex = st.I && st.I.includes(i) && !cr(x, z); g.box("p" + i, X(x), Y(z), 16, 16, { t: "", r: 8, ...look(ex ? "red#" : cr(x, z) ? (st.mi ? "g1#" : "g2#") : "g0#") }); }); y = Y(0) + 34;
    if (st.bs != null && !st.done) chips("z", [...(st.I ? [[`trong hộp: ${st.I.length}`, `in the box: ${st.I.length}`]] : []), [`tốt nhất: ${st.bs < 0 ? "−1" : st.bs}`, `best: ${st.bs < 0 ? "−1" : st.bs}`]], (_, i) => (st.I && i === 0 ? (st.ok ? "g2" : "red") : "g4"), { size: 14 }); }
    if (st.done) ans(answer < 0 ? "−1" : [`${answer}`, `${answer}`]);
    g.text("floor", 0, y, "");
  },
};
