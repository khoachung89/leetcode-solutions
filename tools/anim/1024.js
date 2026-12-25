const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1024, Video Stitching. Stand at the edge of what is covered. Every clip that starts no later is allowed, and the one that ends furthest is never a worse choice. Viewers play, pause, step or scrub, switch language, change speed and try random a few clips on a time line.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[2, 8], [0, 4], [9, 13], [4, 9], [0, 2], [7, 11], [11, 13]], 13] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[0, 2], [4, 6], [8, 10], [1, 9], [1, 5], [5, 9]], 10] },
    ex1: { name: ["Có chỗ hở", "There is a gap"], input: [[[0, 3], [2, 5], [6, 9], [7, 10]], 10] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const t = r(1, 12); return [arr(r(1, 7), () => { const a = r(0, 10); return [a, r(a, Math.min(14, a + 6))]; }).concat(r(0, 2) ? [[0, r(1, 5)]] : []), t];
  },
  code: [
    ["phủ = 0,     số đoạn = 0", "covered = 0,     count = 0"],
    ["trong khi phủ < thời lượng:", "while covered < time:"],
    ["    trong các đoạn bắt đầu ≤ phủ,     lấy điểm cuối xa nhất", "    among clips starting ≤ covered,     take the furthest end"],
    ["    không vượt được phủ:     trả về −1", "    not beyond covered:     return −1"],
    ["    phủ = điểm cuối đó,     số đoạn + 1", "    covered = that end,     count + 1"],
    ["trả về số đoạn", "return count"],
  ],

  record([C, T]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = C.length, od = C.map((_, i) => i).sort((a, b) => C[a][0] - C[b][0] || C[a][1] - C[b][1]), S = []; let cv = 0, answer = 0; const pk = []; while (cv < T) { let b = -1; const cand = []; od.forEach((i) => { if (C[i][0] <= cv && !pk.includes(i)) { if (C[i][1] > cv) cand.push(i); if (b < 0 || C[i][1] > C[b][1]) b = i; } }); if (b < 0 || C[b][1] <= cv) { S.push({ from: cv, b: -1, cand: [], pk: [...pk], cv }); answer = -1; break; } pk.push(b); const f = cv; cv = C[b][1]; answer++; S.push({ from: f, b, cand, pk: [...pk], cv }); } const mx = Math.max(T, ...C.map((c) => c[1])), sm = n <= 9 && mx <= 24, lg = [], un = new Set(); for (const i of [...od].sort((a, b) => C[b][1] - C[b][0] - (C[a][1] - C[a][0]))) { let a = 0; for (let t = C[i][0]; t < Math.min(C[i][1], T); t++) if (!un.has(t)) { un.add(t); a++; } if (a) lg.push(i); } const f2 = (i) => `[${C[i].join(", ")}]`;
    push(0, [`Phủ kín từ 0 tới ${num(T)} bằng ít đoạn nhất`, `Cover 0 to ${numE(T)} with the fewest clips`], ["Mỗi thanh là một đoạn video. Được cắt bớt và <b>được chồng lên nhau</b>, nhưng không được hở.", "Each bar is a clip. They may be cut and <b>may overlap</b>, but there must be no gap."], { pk: [], cv: 0 });
    push(0, answer < 0 ? ["Không phủ kín được: −1", "It cannot be covered: −1"] : [`Ít nhất ${num(answer)} đoạn`, `At least ${numE(answer)} clip${es(answer)}`], answer < 0 ? ["Có quãng không đoạn nào phủ tới.", "Some stretch is not reached by any clip."] : [sm ? `Chọn ${pk.map(f2).join(", ")}.` : "Xem các bước sau.", sm ? `Choose ${pk.map(f2).join(", ")}.` : "See the next steps."], { pk, cv });
    push(1, ["Lấy đoạn dài nhất trước?", "Take the longest clips first?"], answer > 0 && lg.length > answer ? [`Cần tới <b>${num(lg.length)}</b> đoạn. Đoạn dài nằm giữa chừng có thể chẳng giúp gì.`, `That needs <b>${numE(lg.length)}</b> clips. A long clip in the middle may not help at all.`] : ["Lần này không tệ hơn, nhưng đoạn dài nằm giữa chừng có thể chẳng giúp gì.", "It is no worse this time, but a long clip in the middle may not help at all."], { pk: lg, cv: 0, bad: answer > 0 && lg.length > answer });
    push(2, ["Đứng ở mép phần đã phủ", "Stand at the edge of the covered part"], ["Đoạn kế tiếp phải bắt đầu <b>không muộn hơn mép</b>, nếu không sẽ hở. Trong số đó, đoạn <b>kết thúc xa nhất</b> luôn không kém đoạn khác.", "The next clip must start <b>no later than the edge</b>, or there is a gap. Among those, the one <b>ending furthest</b> is never worse."], { pk: [], cv: 0, lines: [0, 1] });
    if (sm) S.forEach((s, k) => push(2, s.b < 0 ? [`Mép ${s.from}: không đoạn nào đi tiếp`, `Edge ${s.from}: no clip goes on`] : [`Mép ${s.from}: lấy ${f2(s.b)}, phủ tới ${s.cv}`, `Edge ${s.from}: take ${f2(s.b)}, covered to ${s.cv}`], s.b < 0 ? ["Mọi đoạn bắt đầu tới đây đều kết thúc trước hoặc ngay tại mép: có chỗ hở, trả về −1.", "Every clip that starts by now ends at or before the edge: a gap, return −1."] : [s.cand.length > 1 ? `Có ${s.cand.length} đoạn dùng được: ${s.cand.map(f2).join(", ")}. Đoạn này đi xa nhất.` : "Chỉ đoạn này dùng được.", s.cand.length > 1 ? `${s.cand.length} clips can be used: ${s.cand.map(f2).join(", ")}. This one goes furthest.` : "Only this one can be used."], { pk: s.pk, cv: s.cv, u: s.b, cand: s.cand, e: s.from, gap: s.b < 0, lines: s.b < 0 ? [2, 3] : [2, 4] })); else push(2, ["Nhảy từ mép này tới mép kia", "Jump from edge to edge"], [`${num(S.length)} lần.`, `${numE(S.length)} time${es(S.length)}.`], { pk: [], cv: 0, lines: [2, 3, 4] });
    end([answer < 0 ? "<b>−1</b>: có chỗ hở." : `Cần ít nhất <b>${num(answer)}</b> đoạn.`, answer < 0 ? "<b>−1</b>: there is a gap." : `At least <b>${numE(answer)}</b> clip${es(answer)} are needed.`], ["Ghi điểm xa nhất cho mỗi giây bắt đầu rồi quét một lượt: <b>O(n + thời lượng)</b>.", "Note the furthest end for each starting second and scan once: <b>O(n + time)</b>."], ["Phủ một đường thẳng? <b>Từ mép hiện tại, nhảy xa nhất có thể</b>.", "Covering a line? <b>From the current edge, jump as far as possible</b>."], { pk, cv, gap: answer < 0, e: answer < 0 ? cv : undefined });
    return { answer, steps, C: sm ? C : [], od, T, mx, sm, answer };
  },

  draw(st, g, { C, od, T, mx, sm, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(quá nhiều đoạn để vẽ)", "(too many clips to draw)"]); else { const u = (W - 34) / mx, X = (t) => 17 + t * u, h = 23, y0 = y + 6, sp = mx > 14 ? 2 : 1, bot = y0 + od.length * h + 6; if (st.e != null) g.line("ed", X(st.e), y0 - 2, X(st.e), bot + 6, { c: st.gap ? "red" : "g1", w: 2.4, dash: true, layer: 0 }); od.forEach((i, k) => { const [a, b] = C[i], p = st.pk.includes(i), cd = st.cand && st.cand.includes(i), cy = y0 + k * h + 10, w = Math.max(7, (b - a) * u - 2); g.box("c" + i, X(a) + ((b - a) * u) / 2, cy, w, 17, { r: 5, c: p ? (st.bad ? "red" : st.u === i ? "g1" : "g2") : cd ? "g1" : "soft", fill: p ? "solid" : cd ? "tint" : "pane", on: st.u === i }); }); const cy = bot + 12; g.box("bg", X(T / 2), cy, T * u, 12, { r: 4, c: "line", fill: "pane" }); if (st.cv > 0) g.box("cv", X(Math.min(st.cv, mx) / 2), cy, Math.min(st.cv, mx) * u, 12, { r: 4, c: "g2", fill: "solid" }); for (let t = 0; t <= mx; t += sp) g.text("t" + t, X(t), cy + 18, String(t), { size: 12, bold: t === T, c: t === T ? "g2" : "soft" }); y = cy + 32; if (!st.done) note("lg", ["thanh dưới: phần đã phủ", "bottom bar: the covered part"], { size: 12.5, c: "soft" }); }
    if (st.done) ans(answer < 0 ? ["−1", "−1"] : [`${answer} đoạn`, `${answer} clip${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
