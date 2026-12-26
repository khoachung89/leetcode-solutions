const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 199, Binary Tree Right Side View. Seen from the right, each level shows only its last node, whichever branch it hangs on. So walk the tree level by level and keep the last one. Viewers play, pause, step or scrub, switch language, change speed and try random small binary trees.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 3, 8, 1, 4, null, 9, null, 2]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, null, 5, null, 4]] },
    ex1: { name: ["Cây rỗng", "An empty tree"], input: [[]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(1, 9), P = [null]; const ch = [[0, 0]]; for (let i = 1; i < n; i++) { let p, s; do { p = r(0, i - 1); s = r(0, 1); } while (ch[p][s]); ch[p][s] = i; ch.push([0, 0]); } const o = [], q = [0]; while (q.length) { const v = q.shift(); if (v === null) { o.push(null); continue; } o.push(r(-4, 5)); q.push(ch[v][0] || null, ch[v][1] || null); } while (o.at(-1) === null) o.pop(); return [o];
  },
  code: [
    ["tầng = [gốc],     kết quả = []", "level = [root],     result = []"],
    ["khi tầng còn nút:", "while the level has nodes:"],
    ["    thêm giá trị nút cuối tầng vào kết quả", "    add the last node of the level to the result"],
    ["    tầng = mọi con của tầng này,     trái trước phải sau", "    level = all children of this level,     left before right"],
    ["trả về kết quả", "return result"],
  ],

  record([L]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const none = !L.length; if (none) L = [0]; const N = [{ v: L[0], p: -1, d: 0, l: -1, r: -1 }], q0 = [0]; for (let i = 1, h = 0; i < L.length; h++) for (const s of ["l", "r"]) if (i < L.length) { if (L[i] !== null) { N.push({ v: L[i], p: q0[h], d: N[q0[h]].d + 1, l: -1, r: -1 }); N[q0[h]][s] = N.length - 1; q0.push(N.length - 1); } i++; } const n = N.length, io = [], sk = []; let c = 0; while (sk.length || c >= 0) { while (c >= 0) { sk.push(c); c = N[c].l; } c = sk.pop(); io.push(c); c = N[c].r; } const rk = Array(n); io.forEach((i, k) => { rk[i] = k; }); const D = N[n - 1].d + 1, po = []; { const st = [0]; while (st.length) { const v = st.pop(); po.push(v); if (N[v].l >= 0) st.push(N[v].l); if (N[v].r >= 0) st.push(N[v].r); } po.reverse(); } 
    const V = Array.from({ length: D }, (_, d) => N.map((t, i) => i).filter((i) => N[i].d === d)), last = V.map((l) => l.at(-1)), answer = none ? [] : last.map((i) => N[i].v), sm = n <= 12 && D <= 6, ch = [0], f = (l) => l.map((i) => num(N[i].v)).join(", "); while (N[ch.at(-1)].r >= 0) ch.push(N[ch.at(-1)].r); const miss = last.length - ch.length;
    { const see = [], go = (i, d) => { if (i < 0) return; if (see[d] === undefined) see[d] = N[i].v; go(N[i].r, d + 1); go(N[i].l, d + 1); }; if (!none) go(0, 0); if (see.join() !== answer.join()) throw new Error("view"); }
    push(0, ["Đứng bên phải cây thì thấy những nút nào?", "Which nodes can be seen from the right?"], ["Ở mỗi tầng chỉ thấy <b>một nút</b>, nút đó che hết các nút phía sau. Liệt kê từ trên xuống.", "On each level only <b>one node</b> can be seen, it hides all the others. List them from top to bottom."], {});
    push(0, none ? ["Cây rỗng: không thấy gì", "Empty tree: nothing to see"] : [`Thấy ${num(D)} nút`, `${numE(D)} node${es(D)} can be seen`], none ? ["Kết quả là danh sách rỗng.", "The result is an empty list."] : [`<b>${f(last.slice(0, 12))}${D > 12 ? ", …" : ""}</b>.`, `<b>${f(last.slice(0, 12))}${D > 12 ? ", …" : ""}</b>.`], { up: D, all: 1 });
    push(1, ["Cứ đi theo con phải từ gốc xuống?", "Just follow the right children down?"], none ? ["Ở đây không có nút nào để đi.", "There is no node to follow here."] : miss > 0 ? [`Chỉ được ${f(ch)}. Nhánh phải dừng sớm nên <b>thiếu ${num(miss)} tầng</b>, nơi nhánh trái lộ ra.`, `That gives only ${f(ch)}. The right branch ends early and <b>${numE(miss)} level${es(miss)} ${miss === 1 ? "is" : "are"} missing</b>, where the left branch shows.`] : ["Ở đây tình cờ đủ, nhưng khi nhánh phải <b>ngắn hơn</b> nhánh trái thì sẽ thiếu các tầng dưới.", "It happens to be enough here, but when the right branch is <b>shorter</b> than the left, the lower levels are missing."], miss > 0 && !none ? { ch } : {});
    push(2, ["Nút phải nhất của từng tầng", "The rightmost node of each level"], ["Thuộc nhánh nào cũng được. Vậy cứ duyệt <b>từng tầng, từ trái sang phải</b>, và giữ nút <b>cuối cùng</b>.", "Whichever branch it is on. So go <b>level by level, left to right</b>, and keep the <b>last</b> node."], { up: 0, o: 1, lines: [0] });
    if (none) push(2, ["Không có tầng nào", "There are no levels"], ["Vòng lặp không chạy lần nào.", "The loop never runs."], { lines: [1, 4] }); else if (sm) V.forEach((l, d) => push(2, [`Tầng ${d + 1}: thấy ${num(N[l.at(-1)].v)}`, `Level ${d + 1}: ${num(N[l.at(-1)].v)} is seen`], l.length > 1 ? [`Tầng này có ${f(l)}. Nút cuối <b>che</b> các nút kia.`, `This level has ${f(l)}. The last node <b>hides</b> the others.`] : ["Tầng này chỉ có một nút.", "This level has just one node."], { up: d + 1, at: d, o: 1, lines: d === D - 1 ? [1, 2] : [1, 2, 3] })); else push(2, ["Đi lần lượt từng tầng", "Go level by level"], [`${num(D)} tầng.`, `${numE(D)} levels.`], { up: D, lines: [1, 2, 3] });
    end(none ? ["Danh sách rỗng.", "An empty list."] : [`<b>${f(last.slice(0, 12))}${D > 12 ? ", …" : ""}</b>.`, `<b>${f(last.slice(0, 12))}${D > 12 ? ", …" : ""}</b>.`], ["Mỗi nút được thăm một lần: <b>O(n)</b>.", "Every node is visited once: <b>O(n)</b>."], ["Hỏi gì đó về <b>từng tầng</b> của cây? Duyệt theo chiều rộng và xử lý trọn một tầng mỗi vòng.", "A question about <b>each level</b> of a tree? Go breadth first and handle one whole level per round."], { up: D, all: 1, o: 1 });
    return { answer, steps, N: sm && !none ? N : [], rk, n, D, last, none, sm, as: none ? "[]" : f(last.slice(0, 8)) + (D > 8 ? ", …" : ""), answer };
  },

  draw(st, g, { N, rk, n, D, last, none, sm, as }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (none) note("e", ["(cây rỗng)", "(empty tree)"], { size: 15 }); else if (!sm) note("nb", ["(cây quá lớn để vẽ)", "(tree too large to draw)"]); else { const RM = 26, cw = Math.min(56, (W - 8 - RM) / n), X = (i) => (W - RM) / 2 + (rk[i] - (n - 1) / 2) * cw, r = Math.max(13, Math.min(17, cw / 2 + 3)), y0 = y + r + 4, dy = 54, Y = (i) => y0 + N[i].d * dy, C = new Set(st.ch || []), up = st.up || 0; N.forEach((t, i) => { if (t.p >= 0) g.line("e" + i, X(t.p), Y(t.p), X(i), Y(i), { c: C.has(i) && C.has(t.p) ? "red" : "soft", w: C.has(i) && C.has(t.p) ? 3.5 : 1.8 }); }); N.forEach((t, i) => { const s = String(t.v).replace("-", "−"), see = last[t.d] === i && t.d < up, cur = st.at === t.d, c = C.has(i) ? "red" : see ? "g2" : cur ? "g1" : "soft"; g.box("n" + i, X(i), Y(i), 2 * r, 2 * r, { t: s, size: Math.max(11, Math.min(16, (r * 2) / (s.length * 0.72))), bold: true, r, c, fill: see || C.has(i) ? "solid" : "tint", dash: st.ch && !C.has(i) && last[t.d] === i }); }); for (let d = 0; d < Math.min(up, D); d++) g.line("v" + d, W - 3, Y(last[d]), X(last[d]) + r + 3, Y(last[d]), { c: "g2", w: st.at === d ? 3 : 1.8, arrow: true, dash: true }); y = y0 + (D - 1) * dy + r + 12; if (st.o) { cells("o", last.map((i, d) => (d < up ? String(N[i].v).replace("-", "−") : "")), (v, d) => (d < up ? (st.at === d ? "g2#" : "g2") : "line"), { max: 46, h: 30, idx: false }); note("ol", ["kết quả", "result"], { size: 13 }); } else y += 64; }
    if (st.done) ans(as);
    g.text("floor", 0, y, "");
  },
};
