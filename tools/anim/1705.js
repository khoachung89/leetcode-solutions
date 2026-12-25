const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1705, Maximum Number of Eaten Apples. Never skip a day while a good apple remains, and always eat the one that rots soonest. A heap ordered by rot day gives it at once. Viewers play, pause, step or scrub, switch language, change speed and try random small harvests.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 1, 2, 0, 1], [6, 1, 2, 0, 3]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 5, 2], [3, 2, 1, 4, 2]] },
    ex1: { name: ["Có những ngày cây không ra quả", "Days with no harvest"], input: [[3, 0, 0, 0, 0, 2], [3, 0, 0, 0, 0, 2]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 5), a = arr(n, () => r(0, 4)); return [a, a.map((v) => (v ? r(1, 6) : 0))];
  },
  code: [
    ["chờ = hàng đợi ưu tiên theo ngày hỏng,     ngày = 0,     ăn = 0", "heap = batches by rot day,     day = 0,     eaten = 0"],
    ["khi còn cây ra quả hoặc còn táo:", "while the tree still bears or apples remain:"],
    ["    hôm nay có táo mới:     cho mẻ (ngày hỏng, số quả) vào chờ", "    new apples today:     put (rot day, amount) in the heap"],
    ["    bỏ các mẻ đã hỏng hoặc đã hết", "    drop batches that are rotten or empty"],
    ["    còn mẻ nào:     ăn một quả của mẻ hỏng sớm nhất,     ăn + 1", "    any batch left:     eat one from the batch rotting first,     eaten + 1"],
    ["    ngày + 1", "    day + 1"],
    ["trả về ăn", "return eaten"],
  ],

  record([A, L]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, H = [], up = (x) => { H.push(x); let i = H.length - 1; while (i) { const p = (i - 1) >> 1; if (H[i][0] < H[p][0]) { [H[i], H[p]] = [H[p], H[i]]; i = p; } else break; } }, pp = () => { const z = H.pop(); if (H.length) { H[0] = z; let i = 0; for (;;) { let m = i; for (const c of [2 * i + 1, 2 * i + 2]) if (c < H.length && H[c][0] < H[m][0]) m = c; if (m === i) break; [H[i], H[m]] = [H[m], H[i]]; i = m; } } }; let answer = 0, d = 0; const E = [], T = [], ld = Math.max(1, ...A.map((v, i) => (v ? i + L[i] : 0)), n), sm = n <= 6 && ld <= 14; while (d < n || H.length) { if (d < n && A[d]) up([d + L[d], A[d], d]); while (H.length && (H[0][0] <= d || !H[0][1])) pp(); if (!H.length) { if (sm) { E.push(-1); T.push({ d, b: -1, e: answer }); } d++; continue; } if (d < n || sm) { H[0][1]--; answer++; if (sm) { E.push(H[0][2]); T.push({ d, b: H[0][2], rt: H[0][0], e: answer, o: H.filter((x) => x[1] > 0 || x === H[0]).length }); } d++; } else { const [rt, c] = H[0]; pp(); const t = Math.min(c, rt - d); answer += t; d += t; } } while (E.length && E[E.length - 1] < 0) { E.pop(); T.pop(); } let ff = 0; { const q = A.slice(); for (let t = 0, a = 0; t < ld && ld <= 50000; t++) { while (a < n && a <= t && (!q[a] || a + L[a] <= t)) a++; if (a < n && a <= t) { q[a]--; ff++; } } }
    push(0, ["Mỗi ngày ăn một quả táo", "Eat one apple a day"], ["Mỗi hàng là một mẻ táo, thanh là những ngày nó còn ăn được. Mỗi ngày ăn <b>nhiều nhất một quả</b>. Ăn được nhiều nhất mấy quả?", "Each row is a batch, its bar the days it stays good. Eat <b>at most one</b> a day. How many can be eaten?"], { k: 0 });
    push(0, [`Nhiều nhất ${num(answer)} quả`, `At most ${numE(answer)} apple${es(answer)}`], ["Các chấm là quả được ăn vào ngày đó.", "The dots show which batch is eaten each day."], { k: 99 });
    push(1, ["Ăn mẻ ra trước cho hết đã?", "Finish the oldest batch first?"], ff < answer ? [`Vậy chỉ được <b>${num(ff)}</b> quả: mẻ ra sau mà <b>mau hỏng</b> sẽ thối trước khi tới lượt.`, `That gives only <b>${numE(ff)}</b>: a later batch that <b>rots quickly</b> spoils before its turn.`] : ["Ở đây không thua, nhưng một mẻ ra sau mà <b>mau hỏng</b> có thể thối trước khi tới lượt.", "No loss here, but a later batch that <b>rots quickly</b> may spoil before its turn."], { k: 0 });
    push(2, ["Ăn quả sắp hỏng nhất", "Eat what rots soonest"], ["Đổi quả hỏng muộn lấy quả hỏng sớm thì <b>không bao giờ thiệt</b>: quả hỏng muộn vẫn còn đó cho các ngày sau. Dùng hàng đợi ưu tiên theo ngày hỏng.", "Trading a late-rotting apple for an early one <b>never hurts</b>: the late one stays good for later days. Use a heap by rot day."], { k: 0, lines: [0] });
    if (sm) T.forEach((t) => push(2, t.b < 0 ? [`Ngày ${t.d}: không có táo`, `Day ${t.d}: no apple`] : [`Ngày ${t.d}: ăn mẻ ${t.b}`, `Day ${t.d}: eat from batch ${t.b}`], t.b < 0 ? ["Mọi mẻ đã hết hoặc đã hỏng.", "Every batch is empty or rotten."] : [`Mẻ ${t.b} hỏng từ ngày ${t.rt}, <b>sớm nhất</b> trong ${t.o > 1 ? "các mẻ còn lại" : "những gì đang có"}.`, `Batch ${t.b} rots on day ${t.rt}, <b>the soonest</b> of what is left.`], { k: t.d + 1, d: t.d, e: t.e, lines: t.b < 0 ? [1, 3, 5] : [2, 3, 4, 5] })); else push(2, ["Sau ngày cuối thì ăn liền cả mẻ", "After the last day, eat in blocks"], ["Không còn táo mới, nên nhảy qua nhiều ngày một lúc.", "No new apples arrive, so jump many days at once."], { k: 99, lines: [1, 2, 3, 4, 5] });
    end([`Ăn được nhiều nhất <b>${num(answer)}</b> quả.`, `At most <b>${numE(answer)}</b> apple${es(answer)} can be eaten.`], ["Mỗi mẻ vào ra hàng đợi một lần: <b>O(n log n)</b>.", "Each batch enters and leaves the heap once: <b>O(n log n)</b>."], ["Có hạn dùng? <b>Hạn gần nhất trước</b>, lấy bằng hàng đợi ưu tiên.", "Things expire? <b>Nearest deadline first</b>, taken from a heap."], { k: 99, lines: [6] });
    return { answer, steps, A: sm ? A : [], L, E, n, ld, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, L, E, n, ld, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều ngày để vẽ)", "(too many days to draw)"]); else { const C = ["g0", "g1", "g3", "g4", "g2", "red"], sw = 58, u = Math.min(40, (W - sw - 44) / ld), x0 = sw, h = 33, y0 = y + 24, X = (d) => x0 + (d + 0.5) * u; for (let d = 0; d < ld; d++) if (ld <= 11 || d % 2 === 0) g.text("d" + d, X(d), y0 - 12, String(d), { size: 13, bold: st.d === d, c: st.d === d ? "ink" : "soft" }); g.text("dl", 26, y0 - 12, ["ngày", "day"], { size: 12, c: "soft" }); g.text("rl", W - 22, y0 - 12, ["còn", "left"], { size: 12, c: "soft" }); if (st.d != null) g.box("now", X(st.d), y0 + (n * h) / 2, u - 2, n * h, { t: "", r: 5, c: "soft", fill: "tint", edge: 0, layer: 0 }); A.forEach((a, i) => { const Yi = y0 + (i + 0.5) * h, eaten = E.slice(0, st.k).filter((b) => b === i).length; g.text("n" + i, 26, Yi, [`mẻ ${i}`, `batch ${i}`], { size: 13, c: a ? "ink" : "soft" }); if (a) { const dead = st.d != null && st.d >= i + L[i]; g.box("b" + i, x0 + (i + L[i] / 2) * u, Yi, L[i] * u - 3, h - 9, { t: "", r: 6, c: C[i], fill: "tint", dim: dead }); E.slice(0, st.k).forEach((b, d) => { if (b === i) g.box(`e${i}_${d}`, X(d), Yi, Math.min(17, u - 5), Math.min(17, u - 5), { t: "", r: 9, c: C[i], fill: "solid", layer: 2 }); }); g.text("r" + i, W - 22, Yi, String(a - eaten), { size: 16, bold: true, c: a - eaten ? C[i] : "soft" }); } else g.text("r" + i, W - 22, Yi, "–", { size: 15, c: "soft" }); }); y = y0 + n * h + 10; if (st.e != null) chips("e", [[`đã ăn: ${st.e}`, `eaten: ${st.e}`]], () => "g2", { size: 14, h: 27 }); }
    if (st.done) ans([`${out} quả`, outE]);
    g.text("floor", 0, y, "");
  },
};
