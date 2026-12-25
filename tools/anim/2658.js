const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2658, Maximum Number of Fish in a Grid. The fisher can walk back and forth, so every fish of one connected pond is caught. Flood each pond once, add up its fish, keep the largest total. Viewers play, pause, step or scrub, switch language, change speed and try random small grids, where 0 is land.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[0, 2, 1, 0, 5], [4, 0, 3, 0, 2], [1, 0, 0, 0, 0], [0, 3, 2, 4, 0]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[0, 2, 1, 0], [4, 0, 0, 3], [1, 0, 0, 4], [0, 3, 2, 0]]] },
    ex1: { name: ["Chỉ chạm góc", "Touching only at corners"], input: [[[3, 0, 3], [0, 9, 0], [3, 0, 3]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(2, 4), n = r(2, 6); return [arr(m, () => arr(n, () => (r(0, 9) < 4 ? 0 : r(1, 9))))];
  },
  code: [
    ["tốt = 0", "best = 0"],
    ["với mỗi ô nước chưa thăm:", "for each water cell not visited:"],
    ["    loang từ ô đó:   đi sang ô nước kề cạnh,     đánh dấu đã thăm", "    flood from it:   go to water cells sharing a side,     mark them"],
    ["    tổng = số cá của mọi ô vừa loang tới", "    total = fish in all the cells just reached"],
    ["    tốt = max(tốt,   tổng)", "    best = max(best,   total)"],
    ["trả về tốt", "return best"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = A.length, n = A[0].length, id = A.map((q) => q.map(() => -1)), P = [], sm = m <= 7 && n <= 8; for (let a = 0; a < m; a++) for (let b = 0; b < n; b++) if (A[a][b] && id[a][b] < 0) { const k = P.length, wv = [[[a, b]]]; id[a][b] = k; let cur = wv[0], s = A[a][b]; while (cur.length) { const nx = []; for (const [i, j] of cur) for (const [x, z] of [[i + 1, j], [i - 1, j], [i, j + 1], [i, j - 1]]) if (A[x] && A[x][z] && id[x][z] < 0) { id[x][z] = k; s += A[x][z]; nx.push([x, z]); } if (nx.length) wv.push(nx); cur = nx; } P.push({ wv, s, c: wv.flat().length }); } const answer = P.reduce((x, p) => Math.max(x, p.s), 0), bk = P.findIndex((p) => p.s === answer), mxc = A.flat().reduce((x, v) => Math.max(x, v), 0);
    const dist = A.map((q) => q.map(() => 0)); P.forEach((p) => p.wv.forEach((w, d) => w.forEach(([i, j]) => { dist[i][j] = d; })));
    push(0, ["Bắt được nhiều cá nhất", "Catch the most fish"], ["Số trong ô là số cá, <b>0 là đất</b>. Chọn một ô nước, rồi đi qua các ô nước <b>kề cạnh</b> bao nhiêu cũng được.", "Numbers are fish, <b>0 is land</b>. Pick a water cell, then walk freely over water cells <b>sharing a side</b>."], {});
    push(0, [`Nhiều nhất ${num(answer)} con`, `At most ${numE(answer)} fish`], P.length ? ["Được đi lại ô cũ, nên bắt hết cá của <b>cả vùng nước</b>.", "Cells may be revisited, so <b>the whole pond</b> is emptied."] : ["Không có ô nước nào.", "There is no water at all."], { only: bk });
    push(1, ["Cứ tới ô nhiều cá nhất?", "Just go to the fullest cell?"], P.length ? (P[id[A.findIndex((q) => q.includes(mxc))][A.find((q) => q.includes(mxc)).indexOf(mxc)]].s < answer ? [`Ô ${mxc} cá nằm trong vùng chỉ có <b>${P[id[A.findIndex((q) => q.includes(mxc))][A.find((q) => q.includes(mxc)).indexOf(mxc)]].s}</b> con, thua ${answer}.`, `The cell with ${mxc} lies in a pond of only <b>${P[id[A.findIndex((q) => q.includes(mxc))][A.find((q) => q.includes(mxc)).indexOf(mxc)]].s}</b>, less than ${answer}.`] : ["Ở đây may mắn đúng, nhưng <b>nhiều ô nhỏ</b> gộp lại có thể hơn.", "Lucky here, but <b>many small cells</b> together may beat it."]) : ["Không có gì để chọn.", "There is nothing to pick."], { mx: mxc || null });
    push(2, ["Cộng cá của từng vùng nước", "Add up the fish of each pond"], ["Từ một ô nước, <b>loang</b> sang các ô kề cạnh cho đến khi hết. Mỗi ô chỉ thăm một lần.", "From a water cell, <b>flood</b> to its side neighbours until done. Each cell is visited once."], { k: 0, lines: [0] });
    if (sm && P.length) { let bs = 0; P.forEach((p, k) => { const up = p.s > bs; if (k === bk && p.wv.length > 2 && p.wv.length <= 7) p.wv.slice(0, -1).forEach((w, d) => push(2, d ? [`Vùng ${k + 1}: loang bước ${d}`, `Pond ${k + 1}: spread ${d}`] : [`Vùng ${k + 1}: bắt đầu`, `Pond ${k + 1}: start`], [`Đã có <b>${p.wv.slice(0, d + 1).flat().reduce((x, [i, j]) => x + A[i][j], 0)}</b> con.`, `<b>${p.wv.slice(0, d + 1).flat().reduce((x, [i, j]) => x + A[i][j], 0)}</b> fish so far.`], { k, cur: k, d, best: bs || null, lines: d ? [2, 3] : [1, 2, 3] })); if (up) bs = p.s; push(2, [`Vùng ${k + 1}: ${p.s} con`, `Pond ${k + 1}: ${p.s} fish`], up ? [`${p.c} ô. Nhiều nhất đến giờ.`, `${p.c} cell${es(p.c)}. The most so far.`] : [`Không hơn ${bs}.`, `No better than ${bs}.`], { k, cur: k, d: 99, best: bs, up, lines: up ? [1, 2, 3, 4] : [1, 2, 3] }); }); } else push(2, P.length ? ["Loang từng vùng", "Flood pond by pond"] : ["Toàn là đất", "Only land"], P.length ? ["Giữ lại tổng lớn nhất.", "Keep the largest total."] : ["Không có vùng nước, đáp án là 0.", "No pond, so the answer is 0."], { lines: P.length ? [1, 2, 3, 4] : [0] });
    end([`Nhiều nhất: <b>${num(answer)}</b> con cá.`, `At most: <b>${numE(answer)}</b> fish.`], ["Mỗi ô thăm một lần: <b>O(m · n)</b>.", "Each cell is visited once: <b>O(m · n)</b>."], ["Đi lại tự do trong một vùng? Bài toán về <b>thành phần liên thông</b>.", "Free movement inside a region? Think <b>connected components</b>."], { only: bk, lines: [5] });
    return { answer, steps, A, sm, id: sm ? id : null, dist: sm ? dist : null, S: sm ? P.map((p) => p.s) : null, answer };
  },

  draw(st, g, { A, sm, id, dist, S, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(lưới quá lớn để vẽ)", "(grid too large to draw)"]); else { table("t", A, (v, i, j) => { if (!v) return "-"; const q = id[i][j]; if (st.only != null) return q === st.only ? "g2!" : "g0"; if (st.mx) return v === st.mx ? "red!" : "g0"; if (st.cur == null) return "g0"; if (q < st.cur) return "g4"; if (q === st.cur && dist[i][j] <= st.d) return dist[i][j] === st.d ? "g1!" : st.d > 50 ? (st.up ? "g2!" : "g1!") : "g1"; return "g0"; }, { max: 50, h: 38, size: 15 }); if (st.cur != null) { note("n", ["tổng cá của từng vùng:", "fish in each pond:"], { size: 12.5 }); chips("s", S.map((v, i) => (i < st.cur || (i === st.cur && st.d > 50) ? v : "?")), (_, i) => (i > st.cur || (i === st.cur && st.d < 50) ? "~" : S[i] === st.best ? "g2" : "g4") + (i === st.cur && st.d > 50 ? "!" : ""), { size: 14, h: 27, min: 34 }); } else note("n", ["xanh: nước, mờ: đất", "blue: water, faint: land"], { size: 12.5 }); }
    if (st.done) ans([`${answer} con cá`, `${answer} fish`]);
    g.text("floor", 0, y, "");
  },
};
