const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2170, Minimum Operations to Make the Array Alternating. Even and odd positions are two separate groups, and each wants to keep its most frequent value. Only when both want the same one must one side settle for its second choice, so two values per group are enough. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 4, 7, 9, 4, 4, 4, 5]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 1, 3, 2, 4, 3]] },
    ex1: { name: ["Mọi số như nhau", "All numbers equal"], input: [[1, 1, 1, 1, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 10), () => r(1, 4))];
  },
  code: [
    ["với vị trí chẵn và vị trí lẻ:     tìm hai giá trị xuất hiện nhiều nhất", "for even positions and for odd positions:     find the two most frequent values"],
    ["hai giá trị đứng đầu khác nhau:     giữ = số lần chẵn 1 + số lần lẻ 1", "the two favourites differ:     keep = even count 1 + odd count 1"],
    ["trùng nhau:     giữ = max(chẵn 1 + lẻ 2,     chẵn 2 + lẻ 1)", "they are the same:     keep = max(even 1 + odd 2,     even 2 + odd 1)"],
    ["trả về n − giữ", "return n − keep"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, grp = (p) => { const C = new Map(); for (let i = p; i < n; i += 2) C.set(A[i], (C.get(A[i]) || 0) + 1); return [...C].sort((a, b) => b[1] - a[1]); }, G = [grp(0), grp(1)], pd = (q, i) => q[i] || [0, 0], [e1, c1] = pd(G[0], 0), [, c2] = pd(G[0], 1), [o1, d1] = pd(G[1], 0), [, d2] = pd(G[1], 1), same = e1 === o1, nv = Math.max(...A) + 1, opA = [e1, pd(G[1], 1)[0] || (n > 1 ? nv : 0)], opB = [pd(G[0], 1)[0] || nv, o1], kA = c1 + d2, kB = c2 + d1, keep = same ? Math.max(kA, kB) : c1 + d1, answer = n - keep, best = same ? (kA >= kB ? opA : opB) : [e1, o1], sm = n <= 12 && nv <= 999 && G[0].length <= 5 && G[1].length <= 5, nm = (v) => (v === nv ? ["số mới", "a new value"] : [num(v), numE(v)]);
    push(0, ["Hai giá trị xen kẽ nhau", "Two values taking turns"], ["Mọi vị trí <b>chẵn</b> cùng một giá trị, mọi vị trí <b>lẻ</b> cùng một giá trị, và hai giá trị <b>khác nhau</b>. Đổi ít số nhất.", "All <b>even</b> positions share one value, all <b>odd</b> ones share another, and the two <b>differ</b>. Change as few as possible."], {});
    push(0, [`Đổi ${num(answer)} số`, `Change ${numE(answer)}`], ["Ô viền đậm là ô bị đổi.", "Bold frames mark the changed ones."], { v: best });
    push(1, ["Mỗi nhóm giữ giá trị phổ biến nhất?", "Each group keeps its favourite?"], same ? [`Cả hai nhóm đều chọn <b>${num(e1)}</b>, nên mọi số giống nhau. <b>Không hợp lệ.</b>`, `Both groups choose <b>${numE(e1)}</b>, so all numbers are equal. <b>Not allowed.</b>`] : ["Lần này được, vì hai nhóm chọn khác nhau. Nếu trùng thì <b>không hợp lệ</b>.", "It works here since the choices differ. If they matched, it would be <b>invalid</b>."], { v: [e1, o1], bad: same });
    push(2, ["Hai nhóm tách biệt", "Two separate groups"], ["Đếm số lần xuất hiện trong từng nhóm. Giữ cái nhiều nhất thì phải đổi <b>ít nhất</b>.", "Count each group's values. Keeping the most frequent changes the <b>fewest</b>."], { c: 0, lines: [0] });
    push(2, ["Nhóm vị trí chẵn", "The even positions"], [`Nhiều nhất là ${num(e1)}: ${num(c1)} lần. ${c2 ? `Thứ hai: ${num(c2)} lần.` : "Không có giá trị thứ hai."}`, `Most frequent: ${numE(e1)}, ${numE(c1)} time${es(c1)}. ${c2 ? `Second: ${numE(c2)}.` : "There is no second value."}`], { c: 1, g: 0, lines: [0] });
    if (n > 1) push(2, ["Nhóm vị trí lẻ", "The odd positions"], [`Nhiều nhất là ${num(o1)}: ${num(d1)} lần. ${d2 ? `Thứ hai: ${num(d2)} lần.` : "Không có giá trị thứ hai."}`, `Most frequent: ${numE(o1)}, ${numE(d1)} time${es(d1)}. ${d2 ? `Second: ${numE(d2)}.` : "There is no second value."}`], { c: 2, g: 1, lines: [0] });
    if (same) { push(2, ["Trùng nhau: nhóm lẻ nhường", "A clash: the odd group gives way"], [`Chẵn giữ ${nm(opA[0])[0]}, lẻ dùng ${nm(opA[1])[0]}: giữ được ${num(c1)} + ${num(d2)} = <b>${num(kA)}</b>.`, `Even keeps ${nm(opA[0])[1]}, odd takes ${nm(opA[1])[1]}: ${numE(c1)} + ${numE(d2)} = <b>${numE(kA)}</b> kept.`], { c: 2, v: opA, lines: [2] }); push(2, ["Hoặc nhóm chẵn nhường", "Or the even group gives way"], [`Chẵn dùng ${nm(opB[0])[0]}, lẻ giữ ${nm(opB[1])[0]}: giữ được ${num(c2)} + ${num(d1)} = <b>${num(kB)}</b>.`, `Even takes ${nm(opB[0])[1]}, odd keeps ${nm(opB[1])[1]}: ${numE(c2)} + ${numE(d1)} = <b>${numE(kB)}</b> kept.`], { c: 2, v: opB, lines: [2] }); push(2, [`Chọn cách giữ ${num(keep)} số`, `Take the way keeping ${numE(keep)}`], [`Đổi ${num(n)} − ${num(keep)} = <b>${num(answer)}</b> số.`, `Change ${numE(n)} − ${numE(keep)} = <b>${numE(answer)}</b>.`], { c: 2, v: best, lines: [2, 3] }); } else push(2, ["Khác nhau: giữ cả hai", "Different: keep both"], [`Giữ ${num(c1)} + ${num(d1)} = ${num(keep)}, đổi <b>${num(answer)}</b> số.`, `Keep ${numE(c1)} + ${numE(d1)} = ${numE(keep)}, change <b>${numE(answer)}</b>.`], { c: 2, v: best, lines: [1, 3] });
    end([`Đổi ít nhất <b>${num(answer)}</b> số.`, `Change at least <b>${numE(answer)}</b>.`], ["Đếm một lượt: <b>O(n)</b>.", "One counting pass: <b>O(n)</b>."], ["Hai lựa chọn không được trùng? Mỗi bên nhớ <b>hai ứng viên tốt nhất</b>.", "Two choices must differ? Remember <b>the top two</b> on each side."], { v: best, lines: [3] });
    return { answer, steps, A: sm ? A : [], G: sm ? G : [], nv, sm, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { A, G, nv, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá lớn để vẽ)", "(array too large to draw)"]); else { const n = A.length, s = Math.min(44, (W - 10) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * s, y1 = y + 34, V = st.v; A.forEach((v, i) => { const p = i % 2, t = V ? V[p] : v, ch = V && t !== v; g.text("x" + i, X(i), y1 - 26, String(i), { size: 12, c: "soft" }); g.box("a" + i, X(i), y1, s - 5, 36, { t: String(v), size: 17, bold: true, r: 6, c: p ? "g1" : "g0", ink: ch ? "soft" : undefined, fill: ch ? "pane" : "tint", on: st.g === p }); if (V) g.box("b" + i, X(i), y1 + 46, s - 5, 36, { t: t === nv ? "?" : String(t), size: 17, bold: true, r: 6, c: st.bad ? "red" : p ? "g1" : "g0", fill: st.bad ? "tint" : ch ? "tint" : "solid", on: ch && !st.bad }); }); y = y1 + (V ? 46 : 0) + 28; if (st.c) for (let p = 0; p < st.c; p++) if (G[p].length) chips("g" + p, [p ? ["lẻ", "odd"] : ["chẵn", "even"]].concat(G[p].map(([v, c]) => `${v} × ${c}`)), (_, i) => (i ? (p ? "g1" : "g0") + (i === 1 ? "!" : "") : "-"), { size: 14, h: 27, min: 40 }); }
    if (st.done) ans([`đổi ${out} số`, `change ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
