const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2718, Sum of Matrix After Queries. The last write wins, so read the queries backwards. Each line met for the first time fills only the cells that nobody owns yet, and those are counted by how many crossing lines were already met. Viewers play, pause, step or scrub, switch language, change speed and try random small square grids and a few queries.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [4, [[0, 1, 5], [1, 2, 3], [0, 3, 2], [1, 0, 4], [0, 1, 6]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [3, [[0, 0, 1], [1, 2, 2], [0, 2, 3], [1, 0, 4]]] },
    ex1: { name: ["Ghi đè cùng một hàng", "The same row twice"], input: [2, [[0, 0, 3], [0, 0, 1]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(2, 5); return [n, arr(r(2, 6), () => [r(0, 1), r(0, n - 1), r(1, 9)])];
  },
  code: [
    ["hàng xong, cột xong = rỗng,     tổng = 0", "rows done, columns done = empty,     total = 0"],
    ["với mỗi truy vấn đi từ cuối về đầu:", "for each query from last to first:"],
    ["    hàng (hay cột) đó đã xong:   bỏ qua          (có lần ghi muộn hơn)", "    that row (or column) is done:   skip          (a later write wins)"],
    ["    hàng mới:   tổng += giá trị × (n − số cột xong)          (cột thì ngược lại)", "    a new row:   total += value × (n − columns done)          (columns likewise)"],
    ["    đánh dấu đã xong", "    mark it done"],
    ["trả về tổng", "return total"],
  ],

  record([n, Q]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = Q.length, sm = n <= 6 && m <= 7, R = new Set(), C = new Set(), T = [], G = sm ? Array.from({ length: n }, () => Array(n).fill("")) : null; let answer = 0; for (let i = m - 1; i >= 0; i--) { const [k, x, v] = Q[i], D = k ? C : R, O = k ? R : C, skip = D.has(x); let f = 0; if (!skip) { D.add(x); f = n - O.size; answer += v * f; if (sm) for (let z = 0; z < n; z++) { const [a, b] = k ? [z, x] : [x, z]; if (G[a][b] === "") G[a][b] = String(v); } } if (sm) T.push({ i, skip, f, v, k, x, tot: answer, G: G.map((q) => [...q]) }); } const nm = (q) => (q[0] ? [`cột ${q[1]}`, `column ${q[1]}`] : [`hàng ${q[1]}`, `row ${q[1]}`]), F = sm ? G.map((q) => q.map((v) => v || "0")) : null;
    push(0, ["Ghi đè cả hàng hoặc cả cột", "Overwrite whole rows or columns"], ["Lưới ban đầu toàn 0. Làm hết các lần ghi rồi tính <b>tổng mọi ô</b>.", "The grid starts with zeros. After all writes, find <b>the sum of all cells</b>."], {});
    push(0, [`Tổng là ${num(answer)}`, `The sum is ${numE(answer)}`], ["Lần ghi <b>muộn hơn</b> đè lên lần ghi trước.", "A <b>later</b> write covers an earlier one."], { G: F });
    push(1, ["Làm đúng theo thứ tự?", "Do it in order?"], ["Mỗi lần ghi n ô, mà phần lớn sau đó <b>bị đè mất</b>. Lưới cũng tốn n² bộ nhớ.", "Each write touches n cells, most of them <b>covered later</b>. The grid also takes n² memory."], {});
    push(2, ["Đọc ngược từ cuối", "Read them backwards"], ["Đi từ cuối, lần ghi <b>gặp trước là lần thắng</b>. Ô đã có chủ thì không đổi nữa.", "From the end, <b>the first write met is the winner</b>. An owned cell never changes again."], { G: sm ? Array.from({ length: n }, () => Array(n).fill("")) : null, lines: [0, 1] });
    T.forEach((t) => { const N = nm(Q[t.i]); push(2, t.skip ? [`${N[0][0].toUpperCase() + N[0].slice(1)}: đã xong, bỏ qua`, `${N[1][0].toUpperCase() + N[1].slice(1)}: done, skip`] : [`${N[0][0].toUpperCase() + N[0].slice(1)} = ${t.v}: được ${t.f} ô`, `${N[1][0].toUpperCase() + N[1].slice(1)} = ${t.v}: ${t.f} cell${es(t.f)}`], t.skip ? ["Đã có lần ghi muộn hơn cho chính nó.", "A later write to it already won."] : [`${n - t.f} ô kia đã có chủ. Thêm ${t.v} × ${t.f} = ${t.v * t.f}, tổng <b>${t.tot}</b>.`, `${n - t.f} other${es(n - t.f)} already owned. Add ${t.v} × ${t.f} = ${t.v * t.f}, total <b>${t.tot}</b>.`], { ...t, on: true, lines: t.skip ? [1, 2] : [1, 3, 4] }); }); if (!sm) push(2, ["Cộng từng lần ghi thắng", "Add each winning write"], ["Chỉ cần đếm số hàng, số cột đã gặp.", "Only the numbers of rows and columns met are needed."], { lines: [1, 2, 3, 4] });
    end([`Tổng: <b>${num(answer)}</b>.`, `The sum: <b>${numE(answer)}</b>.`], ["Mỗi truy vấn O(1): <b>O(số truy vấn)</b>.", "O(1) per query: <b>O(queries)</b>."], ["Ghi đè nhiều lần? <b>Đi ngược thời gian</b>, ai gặp trước là người thắng.", "Many overwrites? <b>Go back in time</b>; the first one met wins."], { G: F, lines: [5] });
    return { answer, steps, n, Q, sm, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { n, Q, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(lưới quá lớn để vẽ)", "(grid too large to draw)"]); else { const G = st.G || Array.from({ length: n }, () => Array(n).fill("0")); table("t", G, (v, a, b) => (st.on ? (v === "" ? (( st.k ? b : a) === st.x && st.skip ? "red~" : "~") : (st.k ? b : a) === st.x && !st.skip ? (Q.slice(st.i + 1).some((q) => (q[0] ? q[1] === b : q[1] === a)) ? "g4" : "g2!") : (st.k ? b : a) === st.x ? "red" : "g4") : st.G ? (v === "" ? "~" : v === "0" ? "-" : "g4") : "-"), { side: G.map((_, i) => String(i)), top: G.map((_, i) => String(i)), sw: 24, max: 42, h: 32, size: 15 }); note("qn", ["các lần ghi (→ hàng, ↓ cột):", "the writes (→ row, ↓ column):"], { size: 13 }); chips("q", Q.map((q) => `${q[0] ? "↓" : "→"}${q[1]}: ${q[2]}`), (_, i) => (st.on ? (i === st.i ? (st.skip ? "red!" : "g1!") : i > st.i ? "g4" : "") : Q[i][0] ? "g3" : "g0"), { size: 12.5, h: 26, min: 30 }); }
    if (st.done) ans([`tổng ${out}`, `sum ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
