const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2471, Minimum Number of Operations to Sort a Binary Tree by Level. Levels never mix, so sort each on its own. Draw a line from every number to where it belongs: the lines form closed loops, and a loop of length L needs exactly L − 1 swaps. Viewers play, pause, step or scrub, switch language, change speed and try random small trees with distinct values.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 7, 3, 6, 9, 4, 8, null, null, 11, 10, null, null, 13, 12]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 4, 3, 7, 6, 8, 5, null, null, null, null, 9, null, 10]] },
    ex1: { name: ["Đã đúng sẵn", "Already sorted"], input: [[1, 2, 3, 4, 5, 6]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(2, 12), v = Array.from({ length: n }, (_, i) => i + 1); for (let i = n - 1; i > 0; i--) { const j = r(0, i); [v[i], v[j]] = [v[j], v[i]]; } return [v];
  },
  code: [
    ["lấy từng tầng của cây          (các tầng không ảnh hưởng nhau)", "take the tree level by level          (levels do not affect each other)"],
    ["    đích[i] = vị trí của số thứ i sau khi sắp xếp", "    target[i] = position of number i once sorted"],
    ["    từ mỗi i chưa thăm:   đi i → đích[i] → … tới khi quay lại", "    from each unvisited i:   follow i → target[i] → … until back"],
    ["        vòng dài L:   tổng += L − 1", "        loop of length L:   total += L − 1"],
    ["trả về tổng", "return total"],
  ],

  record([L]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const N = [{ v: L[0], p: -1, d: 0, l: -1, r: -1 }], q0 = [0]; for (let i = 1, h = 0; i < L.length; h++) for (const s of ["l", "r"]) if (i < L.length) { if (L[i] !== null) { N.push({ v: L[i], p: q0[h], d: N[q0[h]].d + 1, l: -1, r: -1 }); N[q0[h]][s] = N.length - 1; q0.push(N.length - 1); } i++; }
    const io = [], sk = []; let c = 0; while (sk.length || c >= 0) { while (c >= 0) { sk.push(c); c = N[c].l; } c = sk.pop(); io.push(c); c = N[c].r; } const n = N.length, rk = Array(n); io.forEach((i, k) => { rk[i] = k; }); const D = N[n - 1].d + 1, lv = Array.from({ length: D }, () => []); N.forEach((t) => lv[t.d].push(t.v)); let answer = 0, mis = 0; const T = lv.map((a, d) => { const so = [...a].sort((x, y) => x - y), pos = new Map(so.map((v, i) => [v, i])), to = a.map((v) => pos.get(v)), cy = Array(a.length).fill(-1), C = []; a.forEach((_, i) => { if (cy[i] >= 0) return; const q = []; let j = i; while (cy[j] < 0) { cy[j] = C.length; q.push(a[j]); j = to[j]; } C.push(q); }); const s = a.length - C.length; answer += s; mis += to.filter((t, i) => t !== i).length; return { d, a, so, to, cy, C, s, t: answer }; }), sm = n <= 16 && D <= 5 && lv.every((a) => a.length <= 9);
    push(0, ["Làm cho mỗi tầng tăng dần", "Make every level increase"], ["Mỗi lần được đổi chỗ <b>hai số cùng tầng</b>. Cần ít lần đổi nhất.", "One move swaps <b>two numbers on the same level</b>. Use the fewest moves."], {});
    push(0, [`Ít nhất ${num(answer)} lần đổi`, `At least ${numE(answer)} swap${es(answer)}`], sm ? [`Cộng từng tầng: <b>${T.map((t) => t.s).join(" + ")}</b>.`, `Level by level: <b>${T.map((t) => t.s).join(" + ")}</b>.`] : ["Mỗi tầng tính riêng.", "Each level is counted alone."], {});
    push(1, ["Mỗi số sai chỗ là một lần đổi?", "One swap per misplaced number?"], mis > answer ? [`Có ${num(mis)} số sai chỗ, nhưng chỉ cần ${num(answer)}. Một lần đổi có khi <b>sửa đúng cả hai số</b>.`, `${numE(mis)} numbers are misplaced, yet ${numE(answer)} swap${answer === 1 ? " is" : "s are"} enough. One swap may <b>fix two at once</b>.`] : ["Một lần đổi có khi <b>sửa đúng cả hai số</b>, nên đếm số sai chỗ là không đúng.", "One swap may <b>fix two at once</b>, so counting misplaced numbers is wrong."], { wr: true });
    push(2, ["Nối mỗi số tới chỗ đúng của nó", "Link each number to its right place"], ["Đi theo các đường nối luôn <b>quay về chỗ cũ</b>, tạo thành vòng. Vòng dài L cần đúng <b>L − 1</b> lần đổi.", "Following the links always <b>leads back</b>, making loops. A loop of length L needs exactly <b>L − 1</b> swaps."], { lines: [0] });
    if (sm) T.forEach((t) => { const B = t.C.filter((q) => q.length > 1); push(2, [`Tầng ${t.d}: cần ${t.s} lần đổi`, `Level ${t.d}: ${t.s} swap${es(t.s)}`], B.length ? [`${B.length === 1 ? "Một vòng" : `${B.length} vòng`}: ${B.map((q) => `${q.join(" → ")} (dài ${q.length})`).join("; ")}. Tổng: <b>${t.t}</b>.`, `${B.length === 1 ? "One loop" : `${B.length} loops`}: ${B.map((q) => `${q.join(" → ")} (length ${q.length})`).join("; ")}. Total: <b>${t.t}</b>.`] : [`${t.a.length === 1 ? "Chỉ có một số" : "Số nào cũng đúng chỗ"}. Tổng: <b>${t.t}</b>.`, `${t.a.length === 1 ? "Just one number" : "Everything is in place"}. Total: <b>${t.t}</b>.`], { lv: t.d, a: t.a, so: t.so, to: t.to, cy: t.cy, big: t.C.map((q) => q.length > 1), lines: [0, 1, 2, 3] }); }); else push(2, ["Đếm vòng ở từng tầng", "Count loops on each level"], ["Số lần đổi = số nút của tầng − số vòng.", "Swaps = nodes on the level − loops."], { lines: [0, 1, 2, 3] });
    end([`Tổng cộng <b>${num(answer)}</b> lần đổi.`, `<b>${numE(answer)}</b> swap${es(answer)} in total.`], ["Mỗi tầng sắp xếp một lần: <b>O(n log n)</b>.", "Each level is sorted once: <b>O(n log n)</b>."], ["Đổi chỗ ít nhất để sắp xếp? <b>Đếm vòng</b> trong hoán vị.", "Fewest swaps to sort? <b>Count the loops</b> of the permutation."], { fin: true, lines: [4] });
    return { answer, steps, N: sm ? N : [], rk, n, D, sm, lvA: sm ? lv.map((a) => [...a].sort((x, y) => x - y)) : [], lvB: sm ? lv : [], out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { N, rk, n, D, sm, lvA, lvB, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(cây quá lớn để vẽ)", "(tree too large to draw)"]); else { const cw = Math.min(40, (W - 16) / n), X = (k) => W / 2 + (k - (n - 1) / 2) * cw, r = Math.max(9.5, Math.min(14, cw / 2 - 1)), y0 = y + r + 3, Y = (d) => y0 + d * 34, kd = ["g0", "g1", "g3", "g4"], ix = Array(D).fill(0); N.forEach((t, i) => { if (t.p >= 0) g.line("e" + i, X(rk[t.p]), Y(N[t.p].d), X(rk[i]), Y(t.d), { c: "soft", w: 1.7 }); }); N.forEach((t, i) => { const k = ix[t.d]++, ok = lvA[t.d][k] === lvB[t.d][k], v = st.fin ? lvA[t.d][k] : t.v; const c = st.fin ? "g2" : st.lv === t.d ? (st.big[st.cy[k]] ? kd[st.cy[k] % 4] : "g2") : st.wr && !ok ? "red" : st.lv == null ? "g0" : "soft"; g.box("n" + v, X(rk[i]), Y(t.d), 2 * r, 2 * r, { t: String(v), size: Math.min(13.5, r + 1.5), bold: true, r, c, fill: c === "soft" ? "pane" : "tint", on: st.lv === t.d }); }); y = Y(D - 1) + r + 12; if (st.lv != null) { const A = cells("a", st.a, (_, i) => (st.big[st.cy[i]] ? kd[st.cy[i] % 4] : "g2"), { max: 38, idx: false, h: 30 }), ya = A.y + A.h / 2; y += 34; const B = cells("s", st.so, () => "g2", { max: 38, idx: false, h: 30 }), yb = B.y - B.h / 2; st.to.forEach((t, i) => g.line("l" + i, A.X(i), ya + 2, B.X(t), yb - 2, { c: st.big[st.cy[i]] ? kd[st.cy[i] % 4] : "g2", w: 2.4, arrow: true })); note("lg", ["trên: hiện tại, dưới: đã sắp xếp", "top: now, bottom: sorted"], { size: 12.5 }); } }
    if (st.done) ans([`${out} lần đổi`, `${outE} swap${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
