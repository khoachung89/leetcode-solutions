const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1042, Flower Planting With No Adjacent. Three neighbours can block at most three of the four flower types. So plant garden by garden with any type still free: one is always left, and nothing is ever undone. Viewers play, pause, step or scrub, switch language, change speed and try random small garden maps.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [6, [[1, 2], [1, 3], [2, 3], [5, 4], [5, 2], [5, 3], [4, 6], [6, 1]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [4, [[1, 2], [2, 3], [3, 4], [4, 1], [1, 3], [2, 4]]] },
    ex1: { name: ["Không lối đi", "No paths"], input: [3, []] },
  },
  expected: () => undefined,
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(1, 8), d = Array(n + 1).fill(0), E = []; for (let a = 1; a <= n; a++) for (let b = a + 1; b <= n; b++) if (d[a] < 3 && d[b] < 3 && !r(0, 2)) { E.push(r(0, 1) ? [a, b] : [b, a]); d[a]++; d[b]++; } return [n, E];
  },
  code: [
    ["ghi hàng xóm của mỗi vườn", "note the neighbours of each garden"],
    ["với mỗi vườn từ 1 tới n:", "for each garden from 1 to n:"],
    ["    gạch các loại hoa hàng xóm đã trồng", "    cross out the types its neighbours have"],
    ["    trồng loại nhỏ nhất chưa bị gạch", "    plant the smallest type not crossed out"],
  ],

  record([n, E]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const nb = Array.from({ length: n }, () => []); E.forEach(([a, b]) => { nb[a - 1].push(b - 1); nb[b - 1].push(a - 1); }); const answer = Array(n).fill(0), U = []; for (let i = 0; i < n; i++) { const u = new Set(nb[i].map((v) => answer[v]).filter(Boolean)); let t = 1; while (u.has(t)) t++; answer[i] = t; U.push([...u].sort()); } if (E.some(([a, b]) => answer[a - 1] === answer[b - 1]) || Math.max(...answer) > 4) throw new Error("colour"); const sm = n <= 9;
    push(0, ["Bốn loại hoa, hai vườn nối nhau phải khác", "Four flower types, joined gardens differ"], ["Mỗi vườn có <b>tối đa 3 lối đi</b>. Chọn loại 1, 2, 3 hoặc 4 cho mỗi vườn sao cho hai đầu của mỗi lối đi khác loại.", "Each garden has <b>at most 3 paths</b>. Give every garden type 1, 2, 3 or 4 so that both ends of each path differ."], { k: 0 });
    push(0, sm ? [`Một cách trồng: ${answer.join(", ")}`, `One way: ${answer.join(", ")}`] : ["Cách nào hợp lệ cũng được", "Any valid way will do"], ["Có thể có nhiều đáp án.", "There may be many answers."], { k: n });
    push(1, ["Thử mọi cách rồi quay lui?", "Try all ways and backtrack?"], [`Có 4<sup>${num(n)}</sup>${n <= 12 ? ` = ${num(4 ** n)}` : ""} cách trồng. Tô màu đồ thị nói chung rất khó, nhưng ở đây có một điều kiện giúp ta.`, `There are 4<sup>${numE(n)}</sup>${n <= 12 ? ` = ${numE(4 ** n)}` : ""} ways to plant. Colouring a graph is hard in general, but one condition helps here.`], { k: 0 });
    push(2, ["3 hàng xóm chặn được nhiều nhất 3 loại", "3 neighbours block at most 3 types"], ["Có 4 loại, nên <b>luôn còn ít nhất một loại trống</b>. Cứ đi lần lượt từng vườn, không bao giờ phải sửa lại.", "There are 4 types, so <b>at least one is always free</b>. Go garden by garden and never change anything again."], { k: 0, lines: [0] });
    if (sm) answer.forEach((t, i) => push(2, [`Vườn ${i + 1}: trồng loại ${t}`, `Garden ${i + 1}: plant type ${t}`], U[i].length ? [`Hàng xóm đã trồng loại ${U[i].join(", ")}. Loại nhỏ nhất còn trống là <b>${t}</b>.`, `Its neighbours have type${es(U[i].length)} ${U[i].join(", ")}. The smallest free one is <b>${t}</b>.`] : ["Chưa hàng xóm nào có hoa, lấy loại 1.", "No neighbour has flowers yet, take type 1."], { k: i + 1, u: i, bl: U[i], lines: [1, 2, 3] })); else push(2, ["Trồng lần lượt từng vườn", "Plant garden by garden"], [`${num(n)} vườn.`, `${numE(n)} gardens.`], { k: 0, lines: [1, 2, 3] });
    end([sm ? `<b>[${answer.join(", ")}]</b>` : `Đã trồng xong ${num(n)} vườn.`, sm ? `<b>[${answer.join(", ")}]</b>` : `All ${numE(n)} gardens are planted.`], ["Mỗi vườn xem tối đa 3 hàng xóm: <b>O(n + số lối đi)</b>.", "Each garden looks at no more than 3 neighbours: <b>O(n + paths)</b>."], ["Số màu <b>nhiều hơn số hàng xóm</b> thì cứ tô tham lam, không bao giờ kẹt.", "With <b>more colours than neighbours</b>, greedy colouring never gets stuck."], { k: n });
    return { answer, steps, n, E: sm ? E : [], nb: sm ? nb : [], sm, tx: answer.join(", "), answer };
  },

  draw(st, g, { n, E, nb, sm, tx, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(quá nhiều vườn để vẽ)", "(too many gardens to draw)"]); else { const C = ["", "g0", "g1", "g3", "g4"], R = n < 2 ? 0 : Math.min(88, 36 + n * 9), cx = W / 2, cy = y + R + 36, P = Array.from({ length: n }, (_, i) => { const a = -Math.PI / 2 + (i * 2 * Math.PI) / n; return [cx + Math.cos(a) * R * 1.25, cy + Math.sin(a) * R, Math.cos(a), Math.sin(a)]; }); E.forEach(([a, b], j) => { const h = st.u === a - 1 || st.u === b - 1, d = a <= st.k && b <= st.k; g.line("e" + j, P[a - 1][0], P[a - 1][1], P[b - 1][0], P[b - 1][1], { c: h ? "ink" : d ? "g2" : "soft", w: h ? 3 : d ? 2.2 : 1.5 }); }); P.forEach(([px, py, c, s], i) => { const d = i < st.k, b = st.u != null && nb[st.u].includes(i); g.box("n" + i, px, py, 34, 34, { t: d ? String(answer[i]) : "", size: 17, bold: true, r: 17, c: d ? C[answer[i]] : "line", fill: d ? "solid" : "pane", on: st.u === i || (b && d) }); g.text("t" + i, px + c * 29, py + s * 27, n < 2 ? "" : String(i + 1), { size: 12.5, bold: st.u === i, c: st.u === i ? "ink" : "soft" }); }); y = cy + R + 40; if (st.u != null) chips("ty", [1, 2, 3, 4].map((t) => (st.bl.includes(t) ? "✗ " : t === answer[st.u] ? "✓ " : "") + g.t(["loại ", "type "]) + t), (v, i) => (st.bl.includes(i + 1) ? "soft~" : C[i + 1] + (answer[st.u] === i + 1 ? "!" : "")), { size: 13, h: 27 }); else if (!st.done) note("lg", ["số ngoài: tên vườn; số trong: loại hoa", "outside: garden; inside: flower type"], { size: 12.5, c: "soft" }); }
    if (st.done && n <= 12) ans([tx, tx]);
    g.text("floor", 0, y, "");
  },
};
