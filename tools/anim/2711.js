const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2711, Difference of Number of Distinct Values on Diagonals. Take one diagonal out as a plain list. Walk it forward to count the different values before each cell, then backward for those after, and write the gap. Cells already answered turn green. Viewers play, pause, step or scrub, switch language, change speed and try random small grids with few different values.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 2, 3, 1], [4, 2, 2, 5], [2, 4, 1, 2], [3, 6, 5, 2]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 2, 3], [3, 1, 5], [3, 2, 1]]] },
    ex1: { name: ["Chỉ một hàng", "One row only"], input: [[[1, 2, 3, 4]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(2, 4), n = r(2, 5); return [arr(m, () => arr(n, () => r(1, 5)))];
  },
  code: [
    ["với mỗi đường chéo ↘:", "for each ↘ diagonal:"],
    ["    đi xuôi:   trước[ô] = số giá trị khác nhau đã gặp,     rồi thêm ô", "    go forward:   before[cell] = how many different values met,     then add the cell"],
    ["    đi ngược:   sau[ô] = số giá trị khác nhau đã gặp,     rồi thêm ô", "    go backward:   after[cell] = how many different values met,     then add the cell"],
    ["    đáp án[ô] = | trước − sau |", "    answer[cell] = | before − after |"],
    ["trả về đáp án", "return answer"],
  ],

  record([A]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = A.length, n = A[0].length, sm = m <= 5 && n <= 6, answer = A.map((q) => q.map(() => 0)), D = []; for (let d = 0; d < m + n - 1; d++) { const c = []; for (let i = d < n ? 0 : d - n + 1, j = d < n ? d : 0; i < m && j < n; i++, j++) c.push([i, j]); const S = new Set(), pre = c.map(([i, j]) => { const v = S.size; S.add(A[i][j]); return v; }), Z = new Set(), suf = []; for (let q = c.length - 1; q >= 0; q--) { suf[q] = Z.size; Z.add(A[c[q][0]][c[q][1]]); } c.forEach(([i, j], q) => { answer[i][j] = Math.abs(pre[q] - suf[q]); }); D.push({ c, pre, suf, v: c.map(([i, j]) => A[i][j]), df: pre.map((x, q) => Math.abs(x - suf[q])) }); }
    D.sort((a, b) => b.c.length - a.c.length); const big = D[0];
    push(0, ["Mỗi ô nhìn dọc đường chéo của mình", "Each cell looks along its diagonal"], ["Đếm giá trị <b>khác nhau</b> nằm trước ô và sau ô trên đường chéo ↘, rồi ghi <b>độ chênh</b>.", "Count the <b>different</b> values before and after it on the ↘ diagonal, and write <b>the gap</b>."], {});
    push(0, ["Đây là lưới đáp án", "This is the answer grid"], ["Ô đứng <b>một mình</b> trên đường chéo luôn là 0.", "A cell <b>alone</b> on its diagonal always gets 0."], { F: answer });
    push(1, ["Từng ô tự đi hai phía?", "Let each cell walk both ways?"], ["Các ô cùng đường chéo <b>đếm lại</b> những giá trị giống nhau nhiều lần.", "Cells on one diagonal would <b>recount</b> the same values over and over."], {});
    push(2, ["Tách từng đường chéo", "Take out one diagonal"], ["Các đường chéo <b>không liên quan</b> nhau. Xem mỗi đường như một dãy số.", "Diagonals are <b>independent</b>. Treat each one as a simple list."], sm ? { cur: 0, k: 0, lines: [0] } : { lines: [0] });
    if (sm) { push(2, ["Đi xuôi: đếm phía trước", "Forward: count what is before"], [`Tập lớn dần: trước các ô có <b>${big.pre.join(", ")}</b> giá trị khác nhau.`, `The set grows: <b>${big.pre.join(", ")}</b> different values come before.`], { cur: 0, k: 1, lines: [0, 1] }); push(2, ["Đi ngược: đếm phía sau", "Backward: count what is after"], [`Làm lại từ cuối: sau các ô có <b>${big.suf.join(", ")}</b>.`, `Do it again from the end: <b>${big.suf.join(", ")}</b> come after.`], { cur: 0, k: 2, lines: [0, 2] }); push(2, ["Lấy độ chênh", "Take the gap"], [`Ghi <b>${big.df.join(", ")}</b> vào đường chéo này.`, `Write <b>${big.df.join(", ")}</b> on this diagonal.`], { cur: 0, k: 3, lines: [0, 3] }); D.forEach((d, i) => { if (i && d.c.length > 1) push(2, [`Đường chéo ${d.v.join(", ")}`, `Diagonal ${d.v.join(", ")}`], [`Chênh lệch: <b>${d.df.join(", ")}</b>.`, `Gaps: <b>${d.df.join(", ")}</b>.`], { cur: i, k: 3, lines: [0, 1, 2, 3] }); }); } else push(2, ["Làm hết các đường chéo", "Do every diagonal"], ["Mỗi đường đi xuôi một lần, đi ngược một lần.", "Each one is walked once forward, once backward."], { lines: [0, 1, 2, 3] });
    end(["Mọi ô đã có <b>độ chênh</b> của mình.", "Every cell has <b>its gap</b>."], ["Mỗi ô được thăm hai lần: <b>O(m · n)</b>.", "Each cell is visited twice: <b>O(m · n)</b>."], ["Cần \"trước\" và \"sau\"? <b>Một lượt xuôi, một lượt ngược</b>.", "Need \"before\" and \"after\"? <b>One pass forward, one backward</b>."], { F: answer, lines: [4] });
    return { answer, steps, A, sm, D: sm ? D : null };
  },

  draw(st, g, { A, sm, D }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    if (!sm) note("b", ["(lưới quá lớn để vẽ)", "(grid too large to draw)"]); else { const w = A.map((q) => q.map((v) => ({ v, s: "" }))), cur = st.cur; if (st.F) st.F.forEach((q, i) => q.forEach((v, j) => (w[i][j] = { v, s: "g2" }))); else if (cur != null) D.forEach((d, z) => d.c.forEach(([i, j], q) => { if (z < cur || (z === cur && st.k === 3)) w[i][j] = { v: d.df[q], s: z === cur ? "g2!" : "g2" }; else if (z === cur) w[i][j].s = "g1!"; })); table("t", w.map((q) => q.map((c) => c.v)), (v, i, j) => w[i][j].s, { max: 42, h: 32, size: 15 }); if (st.F) note("n", ["lưới đáp án", "answer grid"], { size: 12.5 }); else if (cur == null) note("n", ["lưới đã cho", "the given grid"], { size: 12.5 }); else { const d = D[cur], no = d.c.map(() => ""); table("u", [d.v, st.k >= 1 ? d.pre : no, st.k >= 2 ? d.suf : no, st.k >= 3 ? d.df : no], (v, i) => (v === "" ? "~" : (i === st.k && st.k ? ["", "g0!", "g3!", "g2!"] : ["g1", "g0", "g3", "g2"])[i]), { side: [["ô", "cell"], ["trước", "before"], ["sau", "after"], ["chênh", "gap"]].map((q) => g.t(q)), sw: 56, max: 42, h: 28, size: 14 }); } }
    g.text("floor", 0, y, "");
  },
};
