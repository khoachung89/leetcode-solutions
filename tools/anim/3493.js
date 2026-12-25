const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3493, Properties Graph. The edges are not given; you build them by comparing every two rows as sets. Each edge between different groups removes one component. Viewers play, pause, step or scrub, switch language, change speed and try random small tables.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 2, 3], [3, 1, 1], [4, 5, 6], [7, 7, 1], [6, 8, 5], [2, 2, 3]], 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 2], [1, 1], [3, 4], [4, 5], [5, 6], [7, 7]], 1] },
    ex1: { name: ["Số lặp chỉ tính một", "Repeats count once"], input: [[[1, 1], [1, 1]], 2] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(2, 4); return [arr(r(4, 6), () => arr(m, () => r(1, 7))), r(1, 2)];
  },
  code: [
    ["đổi mỗi hàng thành một tập hợp,   số nhóm = n", "turn each row into a set,   groups = n"],
    ["với mỗi cặp hàng i < j:", "for each pair of rows i < j:"],
    ["    nếu hai tập có ít nhất k giá trị chung:", "    if the two sets share at least k values:"],
    ["        nếu i và j khác nhóm:   gộp lại,   số nhóm −= 1", "        if i and j are in different groups:   join them,   groups −= 1"],
    ["trả về số nhóm", "return groups"],
  ],

  record([R, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = R.length, S = R.map((q) => new Set(q)), c = R.map((_, i) => i), T = [], sm = n <= 6 && R[0].length <= 5, E = []; let ng = n; for (let i = 0; i < n; i++) { const ed = [], jn = []; for (let j = i + 1; j < n; j++) { let q = 0; S[i].forEach((v) => S[j].has(v) && q++); if (q >= k) { ed.push(j); E.push([i, j]); const a = c[i], b = c[j]; if (a !== b) { ng--; jn.push(j); const lo = Math.min(a, b), hi = Math.max(a, b); c.forEach((v, x) => { if (v === hi) c[x] = lo; }); } } } if (sm) T.push({ i, ed, jn, c: [...c], ng, e: E.length }); } const answer = ng;
    push(0, ["Mỗi hàng là một đỉnh", "Each row is a node"], [`Hai hàng nối nhau nếu có ít nhất <b>${num(k)}</b> giá trị chung. Giá trị lặp <b>chỉ tính một lần</b>.`, `Two rows connect if they share at least <b>${numE(k)}</b> value${es(k)}. Repeats <b>count once</b>.`], {});
    push(0, [`Có ${num(answer)} nhóm`, `There ${answer === 1 ? "is" : "are"} ${numE(answer)} group${es(answer)}`], ["Cùng màu là <b>cùng một nhóm</b>, có thể nối qua hàng khác.", "Same color, <b>same group</b>, possibly through other rows."], { c: [...c], e: E.length });
    push(1, ["Đếm cả các số lặp?", "Count repeated numbers too?"], ["Sai. [1, 1] và [1, 1] chỉ chung <b>một</b> giá trị.", "Wrong. [1, 1] and [1, 1] share just <b>one</b> value."], {});
    push(1, ["Phải là hai hàng nối trực tiếp?", "Must two rows be joined directly?"], ["Không. A nối B, B nối C thì cả ba <b>cùng nhóm</b>.", "No. If A joins B and B joins C, all three are <b>one group</b>."], {});
    push(2, [`Ban đầu mỗi hàng một nhóm: ${num(n)}`, `At first each row is alone: ${numE(n)}`], ["Đổi hàng thành <b>tập hợp</b>: số lặp bị mờ đi.", "Turn rows into <b>sets</b>: repeats fade out."], { c: R.map((_, i) => i), e: 0, ng: n, st: true, lines: [0] });
    T.slice(0, -1).forEach((t) => push(2, t.ed.length ? [`Hàng ${t.i} nối với hàng ${t.ed.join(", ")}`, `Row ${t.i} connects to row${es(t.ed.length)} ${t.ed.join(", ")}`] : [`Hàng ${t.i}: không nối thêm hàng nào`, `Row ${t.i}: no later row connects`], t.jn.length ? [`Gộp được ${num(t.jn.length)} lần, còn <b>${num(t.ng)}</b> nhóm.`, `${numE(t.jn.length)} merge${es(t.jn.length)}, leaving <b>${numE(t.ng)}</b> group${es(t.ng)}.`] : t.ed.length ? [`Đã cùng nhóm từ trước, vẫn <b>${num(t.ng)}</b> nhóm.`, `Already in one group, still <b>${numE(t.ng)}</b>.`] : [`So với các hàng bên dưới, chưa ai đủ ${num(k)} giá trị chung.`, `None of the rows below shares ${numE(k)} value${es(k)}.`], { ...t, st: true, cur: t.i, lines: t.jn.length ? [1, 2, 3] : [1, 2] })); if (!sm) push(2, ["So từng cặp hàng", "Compare every pair of rows"], [`Sau mọi cặp còn <b>${num(answer)}</b> nhóm.`, `After every pair, <b>${numE(answer)}</b> group${es(answer)} remain.`], { lines: [1, 2, 3] });
    end([`Có <b>${num(answer)}</b> nhóm.`, `There ${answer === 1 ? "is" : "are"} <b>${numE(answer)}</b> group${es(answer)}.`], ["Mỗi cặp hàng so m giá trị: <b>O(n² · m)</b>, khoảng 500.000 bước.", "Each pair compares m values: <b>O(n² · m)</b>, about 500,000 steps."], ["Đồ thị không cho sẵn? <b>Tự dựng cạnh</b> từ định nghĩa rồi đếm nhóm.", "No graph given? <b>Build the edges</b> from the definition, then count groups."], { c: [...c], e: E.length, st: true, lines: [4] });
    return { answer, steps, R, k, E, sm };
  },

  draw(st, g, { R, k, E, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(bảng quá lớn để vẽ)", "(table too large to draw)"]); else { const n = R.length, m = R[0].length, co = ["g0", "g1", "g2", "g3", "g4", "ink"], a = 42, tw = 70 + m * a + 60, x0 = W / 2 - tw / 2 + 60, y0 = y + 20, rh = 40, Y = (i) => y0 + i * rh, cl = (i) => (st.c ? co[st.c[i] % 6] : ""), now = st.cur != null ? new Set(R[st.cur]) : null;
    R.forEach((q, i) => { g.text("h" + i, x0 - 10, Y(i), [`hàng ${i}`, `row ${i}`], { size: 14, a: "end", bold: st.cur === i || (st.ed || []).includes(i) }); q.forEach((v, j) => { const rep = st.st && q.indexOf(v) < j, hit = now && i > st.cur && now.has(v) && !rep; g.box(`c${i}_${j}`, x0 + (j + .5) * a, Y(i), a - 5, 32, { t: v, size: 17, bold: true, r: 7, ...look(rep ? "-~" : cl(i) + (st.cur === i || hit ? "!" : "")) }); }); });
    const xr = x0 + m * a + 2; E.slice(0, st.e || 0).forEach(([i, j], q) => g.line("e" + q, xr, Y(i) + 4, xr, Y(j) - 4, { c: cl(i), w: st.cur === i ? 4 : 2.5, bend: 10 + (j - i) * 8, layer: 2 })); y = Y(n - 1) + 24; note("n", [`cung nối: chung ít nhất ${k} giá trị`, `arcs: at least ${k} value${k === 1 ? "" : "s"} in common`], { size: 13 }); if (st.ng != null) chips("z", [[`còn ${st.ng} nhóm`, `${st.ng} group${st.ng === 1 ? "" : "s"} left`]], () => "g4"); }
    if (st.done) ans([`${answer} nhóm`, `${answer} group${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
