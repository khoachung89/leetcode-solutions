const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2201, Count Artifacts That Can Be Extracted. Put every dug cell into a set. An artifact covers at most four cells, so checking each of them in the set is all the work there is. Viewers play, pause, step or scrub, switch language, change speed and try random small digging sites.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [4, [[0, 0, 0, 1], [0, 3, 2, 3], [1, 0, 2, 1], [3, 2, 3, 2]], [[0, 0], [2, 3], [1, 0], [3, 1], [0, 1], [1, 1], [1, 3], [2, 0], [0, 3], [3, 2]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [2, [[0, 0, 0, 0], [0, 1, 1, 1]], [[0, 0], [0, 1]]] },
    ex1: { name: ["Đào gần đủ", "Almost dug out"], input: [3, [[0, 0, 1, 1], [2, 2, 2, 2]], [[0, 0], [0, 1], [1, 0], [2, 1]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(2, 5), U = new Set(), A = []; for (let z = 14; z--;) { const h = r(1, 3), w = h === 1 ? r(1, 4) : h === 2 ? r(1, 2) : 1, a = r(0, n - 1), b = r(0, n - 1), q = []; if (a + h > n || b + w > n) continue; for (let i = 0; i < h; i++) for (let j = 0; j < w; j++) q.push((a + i) * n + b + j); if (q.some((c) => U.has(c))) continue; q.forEach((c) => U.add(c)); A.push([a, b, a + h - 1, b + w - 1]); } const D = []; for (let c = 0; c < n * n; c++) if (r(0, 3)) D.push([Math.floor(c / n), c % n]); return [n, A.length ? A : [[0, 0, 0, 0]], D.length ? D : [[0, 0]]];
  },
  code: [
    ["đào = tập các ô đã đào,     mỗi ô ghi thành số r × n + c", "dug = set of dug cells,     each written as the number r × n + c"],
    ["với mỗi cổ vật:", "for each artifact:"],
    ["    mọi ô của nó đều có trong đào:     đếm += 1", "    all of its cells are in dug:     count += 1"],
    ["trả về đếm", "return count"],
  ],

  record([n, A, D]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const S = new Set(D.map(([a, b]) => a * n + b)), sm = n <= 6, C = A.map(([a, b, c, d]) => { const q = []; for (let i = a; i <= c; i++) for (let j = b; j <= d; j++) q.push(i * n + j); return q; }), R = C.map((q) => q.every((c) => S.has(c))), answer = R.filter(Boolean).length, tch = C.filter((q) => q.some((c) => S.has(c))).length; const nm = (z) => (A.length <= 26 ? "ABCDEFGHIJKLMNOPQRSTUVWXYZ"[z] : String(z)), cl = (c) => `(${Math.floor(c / n)}, ${c % n})`;
    push(0, ["Cổ vật nào đã lộ hết?", "Which artifacts are fully uncovered?"], ["Mỗi khung là một cổ vật, nhiều nhất 4 ô. Nó lấy lên được khi <b>mọi ô</b> của nó đã được đào.", "Each frame is an artifact of at most 4 cells. It can be lifted once <b>all its cells</b> are dug."], {});
    push(0, [`Lấy được ${num(answer)} cổ vật`, `${numE(answer)} artifact${es(answer)} can be lifted`], ["Ô nâu là ô đã đào.", "Brown cells have been dug."], { d: true, k: A.length });
    push(1, ["Đào trúng là tính?", "Does one dug cell count?"], tch > answer ? [`Có <b>${num(tch)}</b> cổ vật bị đào trúng, nhưng chỉ ${num(answer)} lộ hết.`, `<b>${numE(tch)}</b> were touched, but only ${numE(answer)} fully uncovered.`] : ["Không. Phải lộ <b>hết mọi ô</b> mới lấy lên được.", "No. <b>Every cell</b> must be uncovered."], { d: true });
    push(2, ["Hỏi nhanh: ô này đào chưa?", "Quick question: is this cell dug?"], ["Đưa các ô đã đào vào một <b>tập</b>, tra cứu tức thì. Ô (r, c) ghi thành <b>r × n + c</b>.", "Put the dug cells into a <b>set</b> for instant lookup. Cell (r, c) becomes <b>r × n + c</b>."], { d: true, id: true, lines: [0] });
    if (sm && A.length <= 10) C.forEach((q, z) => { const ms = q.find((c) => !S.has(c)); push(2, R[z] ? [`Cổ vật ${nm(z)}: lộ hết`, `Artifact ${nm(z)}: uncovered`] : [`Cổ vật ${nm(z)}: chưa`, `Artifact ${nm(z)}: not yet`], R[z] ? [`Cả ${q.length} ô đều có trong tập.`, q.length === 1 ? "Its only cell is in the set." : `All ${q.length} cells are in the set.`] : [`Ô ${cl(ms)} chưa đào. Dừng ngay.`, `Cell ${cl(ms)} is not dug. Stop right there.`], { d: true, id: true, cur: z, ms: R[z] ? null : ms, k: z + 1, ct: R.slice(0, z + 1).filter(Boolean).length, lines: [1, 2] }); }); else push(2, ["Kiểm tra từng cổ vật", "Check each artifact"], ["Mỗi cổ vật tối đa 4 lần tra tập.", "At most 4 lookups per artifact."], { d: true, lines: [1, 2] });
    end([`Lấy được <b>${num(answer)}</b> cổ vật.`, `<b>${numE(answer)}</b> artifact${es(answer)}.`], ["Mỗi ô đào và mỗi cổ vật xét một lần: <b>O(D + A)</b>.", "Each dug cell and artifact once: <b>O(D + A)</b>."], ["Hỏi “có trong danh sách không?” nhiều lần? Dùng <b>tập</b>.", "Asking “is it in the list?” many times? Use a <b>set</b>."], { d: true, k: A.length, lines: [3] });
    return { answer, steps, A: sm ? A : [], C: sm ? C : [], R, S: sm ? [...S] : [], n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, C, R, S, n, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(khu đất quá lớn để vẽ)", "(site too large to draw)"]); else { const s = Math.min(56, (W - 16) / n, 280 / n), X = (j) => W / 2 + (j - (n - 1) / 2) * s, yt = y + s / 2 + 6, Y = (i) => yt + i * s; for (let c = 0; c < n * n; c++) { const i = Math.floor(c / n), j = c % n, dg = st.d && S.includes(c); g.box("c" + c, X(j), Y(i), s - 3, s - 3, { t: st.id ? String(c) : "", size: 12, r: 3, c: st.ms === c ? "red" : dg ? "g1" : "line", ink: "soft", fill: st.ms === c || dg ? "tint" : "pane", layer: 0 }); } A.forEach(([a, b, c, d], z) => { const done = z < (st.k || 0), cur = st.cur === z, col = done ? (R[z] ? "g2" : "red") : "g0"; g.box("a" + z, (X(b) + X(d)) / 2, (Y(a) + Y(c)) / 2, (d - b) * s + s - 13, (c - a) * s + s - 13, { t: "", r: 9, c: col, fill: "none", on: cur || !st.cur && st.cur !== 0, layer: 1 }); g.box("n" + z, X(b) - s / 2 + 15, Y(a) - s / 2 + 14, 18, 18, { t: "ABCDEFGHIJKLMNOPQRSTUVWXYZ"[z] || "", size: 12, bold: true, r: 9, c: col, fill: "solid", layer: 2 }); }); y = Y(n - 1) + s / 2 + 10; if (st.ct != null) chips("k", [[`đếm: ${st.ct}`, `count: ${st.ct}`]], () => "g2", { size: 14, h: 27 }); }
    if (st.done) ans([`${out} cổ vật`, `${outE} artifact${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
