const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3488, Closest Equal Element Queries. List the positions of each value in order. The closest equal element is always the previous or the next one in that list, and the list itself is a circle too. Viewers play, pause, step or scrub, switch language, change speed and try random circular arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 3, 8, 5, 4, 5, 3, 8, 2], [0, 6, 4, 3]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 3, 1, 4, 1, 3, 2], [0, 3, 5]] },
    ex1: { name: ["Không số nào lặp", "No repeats"], input: [[1, 2, 3, 4], [0, 1, 2, 3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(6, 10); return [arr(n, () => r(1, 5)), arr(r(3, 5), () => r(0, n - 1))];
  },
  code: [
    ["vị trí[v] = danh sách các chỉ số mang giá trị v, theo thứ tự", "places[v] = list of the indexes holding value v, in order"],
    ["với mỗi chỉ số i trong danh sách có ít nhất 2 phần tử:", "for each index i in a list of at least 2:"],
    ["    j = chỉ số đứng trước và chỉ số đứng sau trong danh sách     (nối vòng)", "    j = the previous and the next index in the list     (wrapping around)"],
    ["    d = |i − j|,   khoảng cách = min(d, n − d)", "    d = |i − j|,   distance = min(d, n − d)"],
    ["    gần[i] = khoảng cách nhỏ hơn trong hai cái", "    near[i] = the smaller of the two"],
    ["trả lời mỗi truy vấn bằng gần[q],   mặc định −1", "answer each query with near[q],   −1 by default"],
  ],

  record([A, Q]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, P = new Map(); A.forEach((v, i) => { if (!P.has(v)) P.set(v, []); P.get(v).push(i); }); const cd = (i, j) => { const d = Math.abs(i - j); return Math.min(d, n - d); }, inf = (q) => { const L = P.get(A[q]), m = L.length, p = L.indexOf(q); if (m === 1) return { d: -1, L }; const a = L[(p + m - 1) % m], b = L[(p + 1) % m], da = cd(q, a), db = cd(q, b); return { L, a, b, da, db, d: Math.min(da, db), j: da < db ? a : b }; }, answer = Q.map((q) => inf(q).d), sm = n <= 12, gs = [...P].filter((e) => e[1].length > 1), q0 = Q.findIndex((_, i) => answer[i] > 0), I0 = q0 >= 0 ? inf(Q[q0]) : null, nn = (v) => (v < 0 ? "−1" : v);
    push(0, [`${num(n)} số xếp thành vòng tròn`, `${numE(n)} number${es(n)} in a circle`], ["Với mỗi truy vấn: ô <b>cùng giá trị</b> gần nhất cách bao nhiêu bước?", "For each query: how far is the nearest <b>equal value</b>?"], {});
    push(0, ["Đi được cả hai chiều", "You may go either way"], I0 ? [`Từ ô ${Q[q0]}, số ${num(A[Q[q0]])} gần nhất ở ô ${I0.j}, cách <b>${num(I0.d)}</b>.`, `From cell ${Q[q0]}, the nearest ${numE(A[Q[q0]])} is cell ${I0.j}, <b>${numE(I0.d)}</b> away.`] : ["Không có số nào lặp lại, nên mọi câu trả lời là <b>−1</b>.", "Nothing repeats, so every answer is <b>−1</b>."], I0 ? { q: Q[q0], w: [I0.j, I0.d] } : {});
    push(1, ["Mỗi truy vấn quét cả vòng?", "Scan the whole circle per query?"], ["100.000 truy vấn × 100.000 ô là <b>10 tỉ</b> bước.", "100,000 queries × 100,000 cells is <b>10 billion</b> steps."], {});
    push(1, ["Chỉ lấy |i − j| là đủ?", "Is |i − j| enough?"], ["Không. Đi vòng qua mép có thể <b>ngắn hơn</b>: n − |i − j|.", "No. Going around the edge may be <b>shorter</b>: n − |i − j|."], {});
    push(2, ["Gom các ô cùng giá trị", "Group cells by value"], gs.length ? ["Mỗi màu là <b>một danh sách chỉ số</b> đã có thứ tự.", "Each color is <b>one sorted list of indexes</b>."] : ["Danh sách nào cũng chỉ có một phần tử.", "Every list has just one entry."], { gr: true, lines: [0] });
    if (gs.length) push(2, ["Chỉ cần xem hai hàng xóm", "Only two neighbors matter"], ["Các ô xa hơn trong danh sách thì cũng <b>xa hơn trên vòng</b>, theo cả hai chiều.", "Entries farther along the list are <b>farther on the circle</b> as well, both ways."], { gr: true, lines: [1, 2] });
    if (sm) Q.slice(0, 10).forEach((q, k) => { const t = inf(q), e = { gr: true, q, k, a: answer.slice(0, k + 1), lines: t.d < 0 ? [1, 5] : [2, 3, 4, 5] }; if (t.d < 0) push(2, [`Ô ${q}: −1`, `Cell ${q}: −1`], [`Số ${num(A[q])} chỉ có <b>một lần</b>.`, `The number ${numE(A[q])} occurs <b>only once</b>.`], e); else push(2, [`Ô ${q}: gần nhất cách ${num(t.d)}`, `Cell ${q}: nearest is ${numE(t.d)} away`], t.a === t.b ? [`Danh sách chỉ có thêm ô ${t.a}, cách min(${Math.abs(q - t.a)}, ${n} − ${Math.abs(q - t.a)}) = <b>${t.d}</b>.`, `The list has just one other cell, ${t.a}: min(${Math.abs(q - t.a)}, ${n} − ${Math.abs(q - t.a)}) = <b>${t.d}</b>.`] : [`Trước là ô ${t.a} (cách ${t.da}), sau là ô ${t.b} (cách ${t.db}).`, `Previous is cell ${t.a} (${t.da} away), next is cell ${t.b} (${t.db} away).`], { ...e, nb: [t.a, t.b], w: [t.j, t.d] }); });
    end(sm ? [`[${answer.map(nn).join("; ")}]`, `[${answer.map(nn).join("; ")}]`] : ["Đã trả lời mọi truy vấn.", "Every query is answered."], ["Mỗi ô xem hai hàng xóm: <b>O(n + q)</b>.", "Each cell checks two neighbors: <b>O(n + q)</b>."], ["Tìm cái <b>giống mình gần nhất</b>? Gom vị trí theo giá trị rồi xem hai bên.", "Looking for the <b>nearest twin</b>? Group positions by value and check both sides."], { gr: true, k: Q.length, a: sm ? answer : [], lines: [5] });
    return { answer, steps, A, Q, sm, P: gs.slice(0, 8) };
  },

  draw(st, g, { A, Q, sm, P, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ring = (k, list, f = () => "", o = {}) => { const n = list.length, R = o.R || 84, r = o.r || Math.min(18, Math.PI * R / n * .82), cy = y + R + r + 4, at = (i, q = R) => { const a = -Math.PI / 2 + (i + .5 * (o.half || 0)) * 2 * Math.PI / n; return [(o.x || W / 2) + Math.cos(a) * q, cy + Math.sin(a) * q]; }; list.forEach((v, i) => { const [a, b] = at(i); g.box(k + i, a, b, 2 * r, 2 * r, { t: v, size: Math.min(16, sizeOf([v], 2 * r - 6, 16)), bold: true, r, ...look(f(v, i)) }); }); y = cy + R + r + 8; return { at, cy, r, R }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(vòng quá lớn để vẽ)", "(circle too large to draw)"]); else { const n = A.length, co = ["g0", "g1", "g2", "g3", "g4"], gi = new Map(P.map(([v], i) => [v, co[i % 5]])), R = n < 3 ? 40 : 76; y += 14; const on = new Set(); if (st.w && st.q != null) { const [j, d] = st.w, u = (st.q + d) % n === j ? 1 : -1; for (let e = 1; e < d; e++) on.add((st.q + u * e + n * 2) % n); } const X = ring("r", A, (v, i) => { const c = st.gr ? gi.get(v) || "" : ""; if (st.q == null) return c; return i === st.q ? (c || "g0") + "#" : (st.nb && st.nb.includes(i)) || (st.w && st.w[0] === i) ? (c || "g0") + "!" : on.has(i) ? c : "-"; }, { R, r: 17 }); A.forEach((_, i) => { const [a, b] = X.at(i, R + 27); g.text("i" + i, a, b, i, { size: 12, bold: i === st.q, c: i === st.q ? "ink" : undefined }); });
    if (st.w && st.q != null) { const [j, d] = st.w, dir = (st.q + d) % n === j ? 1 : -1; for (let s = 0; s < d; s++) { const a = X.at((st.q + dir * s + n * 2) % n), b = X.at((st.q + dir * (s + 1) + n * 2) % n); g.line("p" + s, ...a, ...b, { c: "red", w: 5 }); } g.text("wd", W / 2, X.cy, [`${d} bước`, `${d} step${d === 1 ? "" : "s"}`], { size: 16, bold: true, c: "red" }); } y += 12;
    const L = st.gr ? P : []; note("n", st.gr ? ["các danh sách chỉ số:", "the index lists:"] : ["bên ngoài vòng là chỉ số", "outside the circle: indexes"], { size: 13 }); if (st.gr) chips("g", L.length ? L.map(([v, q]) => [`số ${v}: ${q.join(", ")}`, `${v} at ${q.join(", ")}`]) : [["không có số lặp", "no repeats"]], (_, i) => (L.length ? co[i % 5] + (st.q != null && L[i][0] === A[st.q] ? "!" : "") : "-"), { size: 13, h: 26 });
    if (st.a && !st.done) { note("qn", ["trả lời:", "answers:"], { size: 13 }); chips("q", Q.slice(0, 10).map((q, i) => (i < st.a.length ? `${q} → ${String(st.a[i]).replace("-", "−")}` : `${q}`)), (_, i) => (i === st.k ? "g2!" : i < st.k ? "g2" : "-"), { size: 13, h: 26 }); } }
    if (st.done) ans(sm ? [`[${answer.join(", ")}]`.replace(/-/g, "−"), `[${answer.join(", ")}]`.replace(/-/g, "−")] : ["xong", "done"]);
    g.text("floor", 0, y, "");
  },
};
