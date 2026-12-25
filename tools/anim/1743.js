const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1743, Restore the Array From Adjacent Pairs. Each value is a point and each pair a link, so the pairs form one line. A value with a single neighbour is an end: start there and keep stepping to the neighbour you did not come from. Viewers play, pause, step or scrub, switch language, change speed and try random shuffled pairs.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[4, 7], [2, 9], [5, 4], [9, 5], [7, 1]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[2, 1], [3, 4], [3, 2]]] },
    ex1: { name: ["Chỉ một cặp", "Just one pair"], input: [[[0, 5]]] },
  },
  expected: () => undefined,
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(2, 8), v = Array.from({ length: n }, (_, i) => i * 2 - r(0, 1) * 9 + i * 3); const u = [...new Set(v)]; for (let i = u.length - 1; i > 0; i--) { const j = r(0, i); [u[i], u[j]] = [u[j], u[i]]; } if (u.length < 2) return [[[1, 2]]]; const P = []; for (let i = 1; i < u.length; i++) P.push(r(0, 1) ? [u[i - 1], u[i]] : [u[i], u[i - 1]]); for (let i = P.length - 1; i > 0; i--) { const j = r(0, i); [P[i], P[j]] = [P[j], P[i]]; } return [P];
  },
  code: [
    ["kề = bảng: giá trị → các giá trị đứng cạnh", "near = map: value → the values next to it"],
    ["nay = một giá trị chỉ có 1 hàng xóm,     trước = không có", "cur = a value with just 1 neighbour,     prev = none"],
    ["lặp tới khi đủ số:", "until every value is placed:"],
    ["    kế = hàng xóm của nay mà khác trước", "    next = the neighbour of cur other than prev"],
    ["    ghi kế,     trước = nay,     nay = kế", "    write next,     prev = cur,     cur = next"],
    ["trả về dãy đã ghi", "return the written values"],
  ],

  record([E]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const G = new Map(); E.forEach(([a, b]) => { if (!G.has(a)) G.set(a, []); if (!G.has(b)) G.set(b, []); G.get(a).push(b); G.get(b).push(a); }); const ends = [...G].filter((x) => x[1].length === 1).map((x) => x[0]), n = G.size, answer = [ends[0]]; let p = null, c = ends[0]; for (let i = 0; i < E.length; i++) { const L = G.get(c), x = L[0] !== p ? L[0] : L[1]; answer.push(x); p = c; c = x; } const sm = n <= 8 && Math.max(...answer.map((v) => String(v).length)) <= 3, N = [...G], sh = n <= 10 ? answer.map((v) => num(v)).join(", ") : "…";
    push(0, ["Dựng lại mảng từ các cặp đứng cạnh", "Rebuild an array from neighbour pairs"], ["Các số đều khác nhau. Ta chỉ biết <b>những cặp đứng cạnh nhau</b>, đã xáo trộn, trong cặp cũng không rõ số nào trước.", "All values differ. We only know <b>which pairs stood side by side</b>, shuffled, with no order inside a pair."], { k: 0 });
    push(0, ["Một mảng hợp lệ", "A valid array"], [n <= 10 ? `${sh}. Đọc ngược lại cũng đúng.` : `Có ${num(n)} số. Đọc ngược lại cũng đúng.`, n <= 10 ? `${sh}. Reading it backwards is fine too.` : `It has ${numE(n)} values. Reading it backwards is fine too.`], { k: n });
    push(1, ["Ghép như domino, tìm từng miếng?", "Join like dominoes, searching each time?"], ["Mỗi lần nối phải <b>lục lại cả danh sách</b> để tìm cặp có chung một số: O(n²).", "Every join <b>scans the whole list</b> for a pair sharing a number: O(n²)."], { k: 0 });
    push(2, ["Ghi hàng xóm của từng số", "List each value's neighbours"], [`Số ở giữa có <b>hai</b> hàng xóm, số ở đầu mút chỉ có <b>một</b>: ${num(ends[0])} và ${num(ends[1])}.`, `A middle value has <b>two</b> neighbours, an end has just <b>one</b>: ${numE(ends[0])} and ${numE(ends[1])}.`], { k: 0, nb: true, end: true, lines: [0] });
    if (sm) answer.forEach((v, i) => push(2, i ? [`Từ ${num(answer[i - 1])} sang ${num(v)}`, `From ${numE(answer[i - 1])} to ${numE(v)}`] : [`Bắt đầu ở đầu mút ${num(v)}`, `Start at the end ${numE(v)}`], i ? (i > 1 ? [`${num(answer[i - 1])} đứng cạnh ${num(answer[i - 2])} và ${num(v)}. Vừa đi từ ${num(answer[i - 2])}, nên bước tiếp là <b>${num(v)}</b>.`, `${numE(answer[i - 1])} is next to ${numE(answer[i - 2])} and ${numE(v)}. We came from ${numE(answer[i - 2])}, so go to <b>${numE(v)}</b>.`] : [`Hàng xóm duy nhất của ${num(answer[0])} là <b>${num(v)}</b>.`, `The only neighbour of ${numE(answer[0])} is <b>${numE(v)}</b>.`]) : ["Nó chỉ có một hàng xóm nên phải nằm ở đầu hoặc cuối.", "With a single neighbour it must be first or last."], { k: i + 1, nb: true, lines: i ? [2, 3, 4] : [1] })); else push(2, ["Đi dọc theo đường", "Walk along the line"], ["Mỗi bước tra bảng một lần.", "One lookup per step."], { k: n, lines: [1, 2, 3, 4] });
    end([n <= 10 ? `Mảng: <b>${sh}</b>.` : `Đã dựng xong ${num(n)} số.`, n <= 10 ? `The array: <b>${sh}</b>.` : `All ${numE(n)} values are placed.`], ["Mỗi cặp ghi một lần, mỗi số đi qua một lần: <b>O(n)</b>.", "Each pair stored once, each value visited once: <b>O(n)</b>."], ["Có các cặp “đứng cạnh”? Xem chúng là <b>cạnh của đồ thị</b>, rồi tìm đầu mút.", "Pairs of “neighbours”? See them as <b>edges of a graph</b>, then find an end."], { k: n, lines: [5] });
    return { answer, steps, E: sm ? E : [], N: sm ? N : [], ends, n, sm, answer };
  },

  draw(st, g, { E, N, ends, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều số để vẽ)", "(too many values to draw)"]); else { const neg = (v) => String(v).replace("-", "−"), m = E.length, per = Math.min(m, 4), pw = Math.min(82, (W - 12) / per), b = (pw - 10) / 2, y0 = y + 20, rows = Math.ceil(m / per), at = (v) => answer.indexOf(v); E.forEach(([a, c], j) => { const row = Math.floor(j / per), inR = row === rows - 1 ? m - per * row : per, x = W / 2 + ((j % per) - (inR - 1) / 2) * pw, yy = y0 + row * 40, i1 = Math.max(at(a), at(c)), used = i1 < st.k, now = used && i1 === st.k - 1 && !st.done && st.part === 2; [a, c].forEach((v, q) => g.box(`p${j}_${q}`, x + (q - 0.5) * b, yy, b, 30, { t: neg(v), size: 16, bold: true, r: 5, c: now ? "g1" : used ? "g2" : "g0", fill: used && !now ? "pane" : "tint", on: now })); }); y = y0 + rows * 40 - 10; if (st.nb) { chips("n", N.map(([v, L]) => `${neg(v)}: ${L.map(neg).join(", ")}`), (t, i) => { const v = N[i][0]; return st.end ? (ends.includes(v) ? "g1!" : "") : st.k > 1 && v === answer[st.k - 2] ? "g3!" : ""; }, { size: 14, h: 26 }); y += 2; } const u = Math.min(46, (W - 12) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * u, yy = y + 20; answer.forEach((v, i) => { const sh = i < st.k, now = i === st.k - 1 && !st.done && st.part === 2; if (i && sh) g.line("l" + i, X(i - 1), yy, X(i), yy, { c: "g2", w: 3 }); g.box("r" + i, X(i), yy, u - 7, 34, { t: sh ? neg(v) : "", size: 17, bold: true, r: 6, c: sh ? (now ? "g1" : "g2") : "line", fill: sh ? "tint" : "pane", dash: !sh, on: now }); }); y = yy + 28; }
    if (st.done) ans(n <= 10 && sm ? answer.map((v) => String(v).replace("-", "−")).join(", ") : "✓");
    g.text("floor", 0, y, "");
  },
};
