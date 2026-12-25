const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3447, Assign Elements to Groups with Constraints. Do not ask each group for its divisor; let each element visit its own multiples, like a sieve. Going in index order, the first visitor of a number is the smallest index. Viewers play, pause, step or scrub, switch language, change speed and try random groups and elements.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[12, 7, 15, 4, 9], [4, 3, 6, 3, 5]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[8, 4, 3, 2, 4], [4, 2]] },
    ex1: { name: ["Phần tử quá lớn", "An element too large"], input: [[6, 6, 9], [30, 4, 6, 3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 6), () => r(2, 18)), arr(r(3, 5), () => r(2, 8))];
  },
  code: [
    ["chủ[v] = −1 với mọi v từ 1 tới nhóm lớn nhất M", "owner[v] = −1 for every v from 1 to the largest group M"],
    ["với mỗi phần tử e ở chỉ số j, theo thứ tự:", "for each element e at index j, in order:"],
    ["    e > M hoặc e đã gặp rồi:   bỏ qua", "    e > M or e was seen before:   skip"],
    ["    với m = e, 2e, 3e, … ≤ M:", "    for m = e, 2e, 3e, … ≤ M:"],
    ["        nếu chủ[m] = −1:   chủ[m] = j", "        if owner[m] = −1:   owner[m] = j"],
    ["trả về chủ[g] cho mỗi nhóm g", "return owner[g] for each group g"],
  ],

  record([G, E]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const M = Math.max(...G), w = Array(M + 1).fill(-1), sn = new Set(), sm = M <= 20 && G.length <= 7 && E.length <= 7, T = []; E.forEach((e, j) => { const big = e > M, dup = sn.has(e), nw = [], old = []; if (!big && !dup) { sn.add(e); for (let m = e; m <= M; m += e) { if (w[m] < 0) { w[m] = j; if (sm) nw.push(m); } else if (sm) old.push(m); } } if (sm) T.push({ j, e, big, dup, nw, old, w: [...w] }); }); const answer = G.map((v) => w[v]), nn = (v) => (v < 0 ? "−1" : v), g1 = answer.findIndex((v) => v >= 0);
    push(0, ["Tìm ước cho mỗi nhóm", "Find a divisor for each group"], ["Với mỗi nhóm: <b>chỉ số nhỏ nhất</b> của phần tử chia hết nó, không có thì −1.", "For each group: <b>the smallest index</b> of an element that divides it, or −1."], {});
    push(0, g1 >= 0 ? [`Nhóm ${num(G[g1])} nhận chỉ số ${answer[g1]}`, `Group ${numE(G[g1])} gets index ${answer[g1]}`] : ["Không nhóm nào có ước", "No group has a divisor"], g1 >= 0 ? [`${num(E[answer[g1]])} chia hết ${num(G[g1])}. Một phần tử <b>dùng được nhiều lần</b>.`, `${numE(E[answer[g1]])} divides ${numE(G[g1])}. One element <b>may serve many groups</b>.`] : ["Mọi kết quả đều là −1.", "Every result is −1."], { a: true });
    push(1, ["Mỗi nhóm thử mọi phần tử?", "Try every element for every group?"], ["100.000 × 100.000 là <b>10 tỉ</b> phép chia.", "100,000 × 100,000 is <b>10 billion</b> divisions."], {});
    push(2, ["Lật ngược câu hỏi", "Turn the question around"], ["Phần tử e là ước của những số nào? Của <b>e, 2e, 3e…</b>. Đi thăm chúng.", "Which numbers does e divide? <b>e, 2e, 3e…</b>. Go visit them."], { w: sm ? Array(M + 1).fill(-1) : null, lines: [0] });
    T.forEach((t) => push(2, t.big ? [`Chỉ số ${t.j}: ${num(t.e)} quá lớn`, `Index ${t.j}: ${numE(t.e)} is too large`] : t.dup ? [`Chỉ số ${t.j}: ${num(t.e)} đã gặp`, `Index ${t.j}: ${numE(t.e)} was seen`] : [`Chỉ số ${t.j}: thăm các bội của ${num(t.e)}`, `Index ${t.j}: visit multiples of ${numE(t.e)}`], t.big ? [`Lớn hơn nhóm lớn nhất ${num(M)}, không chia hết được nhóm nào.`, `Above the largest group ${numE(M)}, so it divides none.`] : t.dup ? ["Mọi bội của nó <b>đã có chủ</b> nhỏ hơn, bỏ qua.", "All its multiples <b>already have</b> a smaller owner. Skip."] : [`Ghi ${t.j} vào ${num(t.nw.length)} số còn trống.${t.old.length ? " Số đã có chủ thì <b>không ghi đè</b>." : ""}`, `Write ${t.j} on ${numE(t.nw.length)} free number${es(t.nw.length)}.${t.old.length ? " Owned ones are <b>not overwritten</b>." : ""}`], { ...t, lines: t.big || t.dup ? [1, 2] : [1, 3, 4] })); if (!sm) push(2, ["Mỗi phần tử thăm các bội của nó", "Each element visits its multiples"], ["Số nào chưa có chủ thì ghi chỉ số vào.", "Any number without an owner gets this index."], { lines: [1, 3, 4] });
    push(2, ["Mỗi nhóm chỉ việc tra", "Each group just looks itself up"], [`Kết quả: <b>${G.length <= 8 ? answer.map(nn).join("; ") : "xong"}</b>.`, `Result: <b>${G.length <= 8 ? answer.map(nn).join("; ") : "done"}</b>.`], { w: sm ? [...w] : null, a: true, lines: [5] });
    end(G.length <= 8 ? [`[${answer.map(nn).join("; ")}]`, `[${answer.map(nn).join("; ")}]`] : ["Đã tra xong mọi nhóm.", "Every group is looked up."], ["M/1 + M/2 + M/3 + … ≈ <b>M log M</b> lượt ghi.", "M/1 + M/2 + M/3 + … ≈ <b>M log M</b> writes."], ["Hỏi về <b>ước</b> của nhiều số? Cho mỗi số đi thăm <b>bội</b> của nó.", "Asking for <b>divisors</b> of many numbers? Let each number visit its <b>multiples</b>."], { w: sm ? [...w] : null, a: true, lines: [5] });
    return { answer, steps, G, E, M, sm };
  },

  draw(st, g, { G, E, M, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(số quá lớn để vẽ)", "(numbers too large to draw)"]); else { const co = ["g0", "g1", "g2", "g3", "g4"], o = (v) => (st.w && st.w[v] >= 0 ? co[st.w[v] % 5] : ""); note("en", ["các phần tử (bên dưới: chỉ số):", "elements (index below):"], { size: 13 }); cells("e", E, (v, j) => (j === st.j ? (st.big || st.dup ? "red!" : co[j % 5] + "!") : st.w ? co[j % 5] : ""), { max: 40, h: 32 });
    note("wn", ["các số từ 1, bên dưới là chủ:", "the numbers from 1, owner below:"], { size: 13 }); const c = Math.min(40, (W - 6) / 10), nw = new Set(st.nw || []), od = new Set(st.old || []), y0 = y; for (let v = 1; v <= M; v++) { const i = (v - 1) % 10, q = Math.floor((v - 1) / 10), x = W / 2 + (i - 4.5) * c, yy = y0 + 15 + q * 48, w = st.w ? st.w[v] : -1; g.box("v" + v, x, yy, c - 4, 27, { t: v, size: 14, bold: true, r: 6, ...look(w >= 0 ? o(v) + (nw.has(v) ? "!" : "") : od.has(v) ? "!" : G.includes(v) ? "" : "-") }); g.text("o" + v, x, yy + 22, w >= 0 ? w : "·", { size: 13, bold: od.has(v) || nw.has(v), c: w >= 0 ? co[w % 5] : "soft" }); } y = y0 + Math.ceil(M / 10) * 48 + 4;
    note("gn", ["các nhóm và kết quả:", "groups and results:"], { size: 13 }); chips("g", G.map((v, i) => (st.a ? `${v} → ${String(answer[i]).replace("-", "−")}` : `${v}`)), (_, i) => (st.a ? (answer[i] < 0 ? "red" : co[answer[i] % 5]) : ""), { size: 14, h: 27 }); }
    if (st.done) ans(sm ? [`[${answer.join(", ")}]`.replace(/-/g, "−"), `[${answer.join(", ")}]`.replace(/-/g, "−")] : ["xong", "done"]);
    g.text("floor", 0, y, "");
  },
};
