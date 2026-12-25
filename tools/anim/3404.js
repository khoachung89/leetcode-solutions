const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3404, Count Special Subsequences. Rewrite the product equation as two equal ratios and the four indexes fall into a left pair and a right pair. Sweep the third index, count left ratios in a map, and look up each right ratio. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 4, 4, 2, 6, 3, 3, 6]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 4, 3, 6, 1]] },
    ex1: { name: ["Xen kẽ", "Alternating"], input: [[3, 4, 3, 4, 3, 4, 3, 4]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(7, 9), () => [1, 2, 2, 3, 4, 6][r(0, 5)])];
  },
  code: [
    ["tỉ số = bảng rỗng,   tổng = 0", "ratios = empty map,   total = 0"],
    ["với r = 4 … n − 3:", "for r = 4 … n − 3:"],
    ["    q = r − 2 vừa dùng được:   với mọi p ≤ q − 2", "q = r − 2 has just become usable:   for every p ≤ q − 2"],
    ["        tỉ số[nums[p] / nums[q], đã rút gọn] += 1", "        ratios[nums[p] / nums[q], reduced] += 1"],
    ["    với mọi s ≥ r + 2:", "    for every s ≥ r + 2:"],
    ["        tổng += tỉ số[nums[s] / nums[r], đã rút gọn]", "        total += ratios[nums[s] / nums[r], reduced]"],
    ["trả về tổng", "return total"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, gc = (a, b) => (b ? gc(b, a % b) : a), R = new Map(), ky = (a, b) => { const q = gc(a, b); return a / q * 4096 + b / q; }, fs = (k) => (k % 4096 === 1 ? String(Math.floor(k / 4096)) : `${Math.floor(k / 4096)}/${k % 4096}`), T = [], sm = n <= 10; let answer = 0, ex = null; const L = [], cp = () => [...R].map(([k, c]) => [fs(k), c]); for (let r = 4; r < n - 2; r++) { const q = r - 2, nw = []; for (let p = 0; p < q - 1; p++) { const k = ky(A[p], A[q]); R.set(k, (R.get(k) || 0) + 1); if (sm) { nw.push([p, fs(k)]); L.push([p, q, k]); } } if (sm) T.push({ r, q, nw, M: cp(), a: answer }); for (let s = r + 2; s < n; s++) { const k = ky(A[s], A[r]), c = R.get(k) || 0; answer += c; if (sm) { const pr = L.filter((z) => z[2] === k).map((z) => [z[0], z[1]]); if (c && !ex) ex = [...pr[0], r, s]; T.push({ r, s, f: fs(k), c, pr, M: cp(), a: answer }); } } }
    push(0, ["Chọn bốn vị trí thưa nhau", "Pick four spread-out positions"], ["p, q, r, s cách nhau <b>ít nhất 2</b>, và nums[p] · nums[r] = nums[q] · nums[s].", "p, q, r, s are <b>at least 2 apart</b>, with nums[p] · nums[r] = nums[q] · nums[s]."], {});
    push(0, [`Có ${num(answer)} bộ`, `There ${answer === 1 ? "is" : "are"} ${numE(answer)}`], ex ? [`Ví dụ: ${num(A[ex[0]])} · ${num(A[ex[2]])} = ${num(A[ex[1]])} · ${num(A[ex[3]])}.`, `For example: ${numE(A[ex[0]])} · ${numE(A[ex[2]])} = ${numE(A[ex[1]])} · ${numE(A[ex[3]])}.`] : ["Đếm mọi bộ bốn chỉ số.", "Count every set of four indexes."], ex ? { pr: [[ex[0], ex[1]]], r: ex[2], s: ex[3], c: 1 } : {});
    push(1, ["Bốn vòng lặp?", "Four nested loops?"], ["Với n = 1.000 là khoảng <b>42 tỉ</b> bộ.", "For n = 1,000 that is about <b>42 billion</b> sets."], {});
    push(1, ["So tỉ số bằng số thập phân?", "Compare ratios as decimals?"], ["Dễ <b>sai số</b>. Hãy rút gọn phân số để có khóa chính xác.", "Rounding <b>may fool you</b>. Reduce the fraction for an exact key."], {});
    push(2, ["Chuyển vế để tách làm hai cặp", "Rearrange into two pairs"], ["nums[p] / nums[q] = nums[s] / nums[r]. Bên trái chỉ có <b>p, q</b>, bên phải chỉ có <b>r, s</b>.", "nums[p] / nums[q] = nums[s] / nums[r]. The left has only <b>p, q</b>, the right only <b>r, s</b>."], { M: [], lines: [0] });
    T.slice(0, 22).forEach((t) => push(2, t.nw ? [`r = ${t.r}: thêm các cặp có q = ${t.q}`, `r = ${t.r}: add pairs with q = ${t.q}`] : [`r = ${t.r}, s = ${t.s}: tỉ số ${t.f}`, `r = ${t.r}, s = ${t.s}: ratio ${t.f}`], t.nw ? [`Tỉ số mới: <b>${t.nw.map((z) => z[1]).join("; ")}</b>.`, `New ratios: <b>${t.nw.map((z) => z[1]).join("; ")}</b>.`] : t.c ? [`Bảng có <b>${num(t.c)}</b> cặp trái cùng tỉ số. Cộng ${num(t.c)}.`, `The map holds <b>${numE(t.c)}</b> left pair${es(t.c)} with this ratio. Add ${numE(t.c)}.`] : ["Bảng <b>không có</b> tỉ số này.", "The map <b>has no</b> such ratio."], { ...t, lines: t.nw ? [1, 2, 3] : [4, 5] })); if (!sm) push(2, ["Quét r từ trái sang phải", "Sweep r from left to right"], ["Thêm cặp trái mới, rồi tra mọi cặp phải.", "Add the new left pairs, then look up every right pair."], { lines: [1, 2, 3, 4, 5] });
    end([`Tổng: <b>${num(answer)}</b> bộ.`, `Total: <b>${numE(answer)}</b>.`], ["Mỗi cặp thêm một lần, tra một lần: <b>O(n²)</b>.", "Each pair is added once and looked up once: <b>O(n²)</b>."], ["Phương trình bốn biến? <b>Chuyển vế</b> cho mỗi bên hai biến rồi dùng bảng băm.", "An equation in four variables? <b>Rearrange</b> to two per side and use a map."], { M: sm ? cp() : [], lines: [6] });
    return { answer, steps, A, sm };
  },

  draw(st, g, { A, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá dài để vẽ)", "(array too long to draw)"]); else { const pr = st.pr || (st.nw ? st.nw.map((z) => [z[0], st.q]) : []), ps = new Set(pr.map((z) => z[0])), qs = new Set(pr.map((z) => z[1])), rt = st.s != null, has = st.r != null, md = A.length - 1; y += 14 + Math.min(4, md) * 9; const vt = y, X = cells("a", A, (_, i) => (i === st.r ? "g1!" : i === st.s ? "g1#" : qs.has(i) ? "g0!" : ps.has(i) ? "g0#" : has ? "-" : ""), { max: 44, h: 36 });
    pr.forEach(([a, b], q) => g.line("p" + a + "_" + b, X.X(a), vt - 1, X.X(b), vt - 1, { c: "g0", w: 3, bend: 12 + Math.min(4, b - a) * 7, layer: 2 })); if (rt) g.line("rs", X.X(st.r), vt - 1, X.X(st.s), vt - 1, { c: st.c ? "g1" : "red", w: 3, dash: !st.c, bend: 12 + Math.min(4, st.s - st.r) * 7, layer: 2 }); const lb = new Map(); qs.forEach((i) => lb.set(i, "q")); ps.forEach((i) => lb.set(i, lb.has(i) ? "p, q" : "p")); if (has) lb.set(st.r, "r"); if (rt) lb.set(st.s, "s"); lb.forEach((w, i) => g.text("b" + i, X.X(i), y + 6, w, { size: 15, bold: true, c: w === "r" || w === "s" ? "g1" : "g0" })); y += 18;
    note("n", ["xanh: cặp p, q; cam: cặp r, s", "blue: the pair p, q; orange: the pair r, s"], { size: 13 }); if (st.M) { note("m", ["bảng tỉ số (tỉ số: số cặp):", "the ratio map (ratio: pairs):"], { size: 13 }); chips("k", st.M.length ? st.M.map(([f, c]) => `${f}: ${c}`) : [["trống", "empty"]], (_, i) => (!st.M.length ? "-" : st.M[i][0] === st.f ? "g2!" : st.nw && st.nw.some((z) => z[1] === st.M[i][0]) ? "g0!" : "g0"), { size: 14, h: 27 }); } if (st.a != null && !st.done) chips("z", [[`tổng: ${st.a}`, `total: ${st.a}`]], () => "g4"); }
    if (st.done) ans([`${answer} bộ`, `${answer}`]);
    g.text("floor", 0, y, "");
  },
};
