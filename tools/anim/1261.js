const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1261, Find Elements in a Contaminated Binary Tree. The root is 0 and every child follows from its parent, so one walk from the top restores the whole tree. Keep all values in a set and each question is one lookup. Viewers play, pause, step or scrub, switch language, change speed and try random small trees and questions.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["FindElements", "find", "find", "find"], [[[-1, -1, -1, -1, null, null, -1, null, -1]], [8], [5], [6]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["FindElements", "find", "find", "find"], [[[-1, -1, -1, -1, -1]], [1], [3], [5]]] },
    ex1: { name: ["Cây lệch phải", "Leaning right"], input: [["FindElements", "find", "find"], [[[-1, null, -1, null, -1, null, -1]], [14], [7]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(1, 9), out = [-1]; let open = 1, k = 1; while (k < n) { open--; for (let s = 0; s < 2 && k < n; s++) { if (r(0, 3) === 0 && (open > 0 || s === 0)) out.push(null); else { out.push(-1); k++; open++; } } } const o = ["FindElements"], a = [[out]]; for (let q = r(1, 5); q--;) { o.push("find"); a.push([r(0, 14)]); } return [o, a];
  },
  code: [
    ["khởi tạo:     gốc = 0,     tập giá trị rỗng", "constructor:     root = 0,     empty set of values"],
    ["    đi từ gốc xuống,     ghi giá trị mỗi nút vào tập", "    walk down from the root,     put every value in the set"],
    ["        con trái = 2x + 1,     con phải = 2x + 2", "        left child = 2x + 1,     right child = 2x + 2"],
    ["find(t):     t có trong tập không", "find(t):     is t in the set"],
  ],

  record([ops, args]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const L = args[0][0], N = [{ v: 0, p: -1, d: 0, l: -1, r: -1 }], q0 = [0]; for (let i = 1, h = 0; i < L.length; h++) for (const s of ["l", "r"]) if (i < L.length) { if (L[i] !== null) { const u = q0[h]; N.push({ v: 2 * N[u].v + (s === "l" ? 1 : 2), p: u, d: N[u].d + 1, l: -1, r: -1 }); N[u][s] = N.length - 1; q0.push(N.length - 1); } i++; }
    const n = N.length, io = [], sk = []; let c = 0; while (sk.length || c >= 0) { while (c >= 0) { sk.push(c); c = N[c].l; } c = sk.pop(); io.push(c); c = N[c].r; } const rk = Array(n); io.forEach((i, k) => { rk[i] = k; }); const D = Math.max(...N.map((t) => t.d)) + 1, set = new Set(N.map((t) => t.v)), Q = args.slice(1).map((a) => a[0]), answer = [null, ...Q.map((t) => set.has(t))], sm = n <= 13 && D <= 5, od = [], S2 = [0]; while (S2.length) { const u = S2.pop(); od.push(u); if (N[u].r >= 0) S2.push(N[u].r); if (N[u].l >= 0) S2.push(N[u].l); }
    push(0, ["Cây bị xoá hết số", "All the numbers were wiped out"], ["Lúc đầu gốc là <b>0</b>, con trái của x là <b>2x + 1</b>, con phải là <b>2x + 2</b>. Giờ mọi nút thành −1. Trả lời: số t có trong cây ban đầu không?", "The root was <b>0</b>, the left child of x was <b>2x + 1</b>, the right one <b>2x + 2</b>. Now all are −1. Answer: was t in the original tree?"], { k: 0 });
    push(0, Q.length && Q.length <= 4 ? [Q.map((t) => `${num(t)}: ${set.has(t) ? "có" : "không"}`).join(", "), Q.map((t) => `${numE(t)}: ${set.has(t) ? "yes" : "no"}`).join(", ")] : [`${num(Q.length)} câu hỏi`, `${numE(Q.length)} question${es(Q.length)}`], ["Có thể có tới 10.000 câu hỏi về cùng một cây.", "Up to 10,000 questions may come about the same tree."], { k: 0 });
    push(1, ["Mỗi câu hỏi lại đi khắp cây?", "Walk the whole tree for each question?"], ["10.000 câu × 10.000 nút: <b>100 triệu</b> bước, trong khi cây không hề thay đổi.", "10,000 questions × 10,000 nodes: <b>100 million</b> steps, though the tree never changes."], { k: 0 });
    push(2, ["Biết gốc là biết tất cả", "Knowing the root is knowing all"], ["Gốc là 0. Đi từ trên xuống, mỗi nút <b>tính ra số của hai con</b>, và ghi mọi số vào một tập.", "The root is 0. Going down, each node <b>gives its children their numbers</b>, and every number goes into a set."], { k: 1, u: 0, lines: [0] });
    if (sm) od.forEach((u, z) => { if (!z) return; const t = N[u], P = N[t.p], lf = P.l === u; push(2, [`Con ${lf ? "trái" : "phải"} của ${P.v}: 2 × ${P.v} + ${lf ? 1 : 2} = ${t.v}`, `${lf ? "Left" : "Right"} child of ${P.v}: 2 × ${P.v} + ${lf ? 1 : 2} = ${t.v}`], [`Ghi <b>${t.v}</b> vào tập.`, `Put <b>${t.v}</b> in the set.`], { k: z + 1, u, lines: [1, 2] }); }); else push(2, ["Đi hết cây một lượt", "Walk the tree once"], [`Tập có ${num(n)} số.`, `The set holds ${numE(n)} numbers.`], { k: n, lines: [1, 2] });
    Q.slice(0, 6).forEach((t) => { const h = set.has(t); push(2, [`find(${num(t)}) → ${h}`, `find(${numE(t)}) → ${h}`], h ? ["Có trong tập.", "It is in the set."] : ["Không có trong tập, khỏi cần nhìn vào cây.", "Not in the set; no need to look at the tree."], { k: n, t, h, lines: [3] }); });
    end([`Đã trả lời ${num(Q.length)} câu hỏi.`, `${numE(Q.length)} question${es(Q.length)} answered.`], ["Dựng một lần <b>O(n)</b>, mỗi câu hỏi <b>O(1)</b>.", "One build <b>O(n)</b>, each question <b>O(1)</b>."], ["Hỏi nhiều lần trên thứ <b>không đổi</b>? Bỏ công chuẩn bị một lần rồi tra cho nhanh.", "Many questions on something that <b>never changes</b>? Prepare once, then look up."], { k: n, lines: [] });
    return { answer, steps, N: sm ? N : [], rk, od, n, D, sm, tx: Q.length && Q.length <= 4 ? Q.map((t) => (set.has(t) ? "true" : "false")).join(", ") : "✓", answer };
  },

  draw(st, g, { N, rk, od, n, D, sm, tx }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(cây quá lớn để vẽ)", "(tree too large to draw)"]); else { const cw = Math.min(50, (W - 20) / n), X = (k) => W / 2 + (k - (n - 1) / 2) * cw, r = Math.max(12, Math.min(17, cw / 2 - 1)), y0 = y + r + 3, Y = (d) => y0 + d * 50, dn = new Set(od.slice(0, st.k)); N.forEach((t, i) => { if (t.p >= 0) { const o = st.u === i; g.line("e" + i, X(rk[t.p]), Y(t.d - 1), X(rk[i]), Y(t.d), { c: o ? "g1" : "soft", w: o ? 4 : 1.8 }); } }); N.forEach((t, i) => { const sh = dn.has(i), hit = st.h && st.t === t.v; g.box("n" + i, X(rk[i]), Y(t.d), 2 * r, 2 * r, { t: sh ? String(t.v) : "−1", size: Math.min(16, r + 1), bold: sh, r, c: hit ? "g2" : st.u === i ? "g1" : sh ? "g0" : "line", fill: sh ? "tint" : "pane", on: st.u === i || hit }); }); y = Y(D - 1) + r + 14; const S = od.slice(0, st.k).map((i) => N[i].v).sort((a, b) => a - b); g.text("sl", W / 2, y, [`tập giá trị (${S.length})`, `set of values (${S.length})`], { size: 13, c: "soft" }); y += 14; chips("sv", S.length ? S.map(String) : ["–"], (v) => (!S.length ? "line" : st.h && Number(v) === st.t ? "g2!" : "g3"), { size: 14, h: 27 }); if (st.t != null && !st.h) chips("ms", [st.t + " ✗"], () => "red", { size: 14.5, h: 27 }); }
    if (st.done) ans(tx);
    g.text("floor", 0, y, "");
  },
};
