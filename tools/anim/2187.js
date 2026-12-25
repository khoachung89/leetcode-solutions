const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2187, Minimum Time to Complete Trips. For a given moment it is easy to count the finished trips. More time never means fewer trips, so binary search the first moment with enough of them. Viewers play, pause, step or scrub, switch language, change speed and try random a few buses.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 5, 4], 6] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3], 5] },
    ex1: { name: ["Các xe như nhau", "Identical buses"], input: [[3, 3, 3], 7] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 5), () => r(1, 7)), r(1, 9)];
  },
  code: [
    ["đủ(t):   tổng của (t / time[i], làm tròn xuống) ≥ totalTrips", "enough(t):   sum of (t / time[i], rounded down) ≥ totalTrips"],
    ["trái = 1,     phải = xe nhanh nhất × totalTrips", "lo = 1,     hi = fastest bus × totalTrips"],
    ["khi trái < phải:     giữa = (trái + phải) / 2", "while lo < hi:     mid = (lo + hi) / 2"],
    ["    đủ(giữa):   phải = giữa", "    enough(mid):   hi = mid"],
    ["    chưa đủ:   trái = giữa + 1", "    not enough:   lo = mid + 1"],
    ["trả về trái", "return lo"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const mn = Math.min(...A), H = mn * k, n = A.length, sm = H <= 30 && n <= 6, cnt = (t) => A.reduce((s, x) => s + Math.floor(t / x), 0), T = []; let lo = 1, hi = H; while (lo < hi) { const md = Math.floor((lo + hi) / 2), c = cnt(md), ok = c >= k, a = lo, b = hi; if (ok) hi = md; else lo = md + 1; T.push({ md, c, ok, lo, hi }); } const answer = lo, ev = Math.ceil(k / n) * Math.max(...A);
    push(0, [`Đủ ${num(k)} chuyến sớm nhất khi nào?`, `When are ${numE(k)} trip${es(k)} done?`], ["Các xe chạy <b>cùng lúc</b>, hết chuyến này chạy ngay chuyến sau. Mỗi ô là một chuyến.", "All buses drive <b>at the same time</b>, one trip right after another. Each box is a trip."], { t: 0 });
    push(0, [`Lúc ${num(answer)}`, `At time ${numE(answer)}`], [`Đã xong ${num(cnt(answer))} chuyến. Sớm hơn một chút thì chưa đủ.`, `${numE(cnt(answer))} trip${es(cnt(answer))} are done. Any earlier is not enough.`], { t: answer, ok: true });
    push(1, ["Chia đều chuyến cho các xe?", "Share the trips evenly?"], ev > answer && n > 1 ? [`Mỗi xe ${num(Math.ceil(k / n))} chuyến thì phải đợi xe chậm nhất tới lúc <b>${num(ev)}</b>. Xe nhanh nên chạy nhiều hơn.`, `${numE(Math.ceil(k / n))} trip${es(Math.ceil(k / n))} each means waiting for the slowest until <b>${numE(ev)}</b>. Fast buses should do more.`] : ["Lần này không thua, nhưng xe nhanh thường nên chạy nhiều hơn xe chậm.", "No loss here, but fast buses should usually do more."], { t: 0 });
    push(2, ["Hỏi ngược: lúc t được mấy chuyến?", "Ask instead: how many trips by time t?"], [`Mỗi xe xong t / time[i] chuyến. t càng lớn, số chuyến <b>không bao giờ giảm</b>. Tìm từ 1 tới ${num(H)}.`, `Each bus finishes t / time[i] trips. With more time the count <b>never drops</b>. Search 1 to ${numE(H)}.`], { t: 0, lo: 1, hi: H, lines: [0, 1] });
    if (sm) T.forEach((t) => push(2, [`Lúc ${t.md}: ${t.c} chuyến`, `Time ${t.md}: ${t.c} trip${es(t.c)}`], t.ok ? [`Đủ ${num(k)}. Có thể sớm hơn: từ ${t.lo} tới ${t.hi}.`, `Enough for ${numE(k)}. Maybe earlier: ${t.lo} to ${t.hi}.`] : [`Chưa đủ ${num(k)}. Phải muộn hơn: từ ${t.lo} tới ${t.hi}.`, `Not ${numE(k)} yet. It must be later: ${t.lo} to ${t.hi}.`], { t: t.md, ok: t.ok, bad: !t.ok, lo: t.lo, hi: t.hi, c: t.c, lines: [2, t.ok ? 3 : 4] })); else push(2, [`${num(T.length)} lần thử`, `${numE(T.length)} tries`], ["Mỗi lần thử bỏ đi một nửa.", "Each try drops half."], { lines: [2, 3, 4] });
    end([`Sớm nhất là lúc <b>${num(answer)}</b>.`, `The earliest time is <b>${numE(answer)}</b>.`], ["Khoảng 47 lần thử là nhiều nhất, mỗi lần đếm n xe: <b>O(n·log)</b>.", "At most about 47 tries, each counting n buses: <b>O(n·log)</b>."], ["“Sớm nhất mà đủ”? <b>Tìm nhị phân trên đáp án</b>.", "“Earliest that is enough”? <b>Binary search the answer</b>."], { t: answer, ok: true, lines: [5] });
    return { answer, steps, A: sm ? A : [], H, sm, k0: num(k), k1: numE(k), out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { A, H, sm, k0, k1, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(thời gian quá dài để vẽ)", "(time too long to draw)"]); else { const n = A.length, sw = 46, s = (Math.min(W, 470) - sw - 34) / H, x0 = W / 2 - (sw + s * H + 22) / 2 + sw, rh = 36, y0 = y + 38, yb = y0 + (n - 1) * rh + 22; let tot = 0; A.forEach((x, i) => { const Y = y0 + i * rh, q = Math.floor(st.t / x), m = Math.floor(H / x); tot += q; g.text("l" + i, x0 - sw / 2 - 2, Y, [`xe ${i}`, `bus ${i}`], { size: 13, c: "soft" }); for (let z = 0; z < m; z++) g.box(`t${i}_${z}`, x0 + (z + 0.5) * x * s, Y, x * s - 2.5, 26, { t: z === 0 && x * s > 15 ? String(x) : "", size: 13, bold: true, r: 4, c: z < q ? (st.bad ? "g1" : "g2") : "line", ink: z < q ? undefined : "soft", fill: z < q ? "solid" : "pane" }); }); g.line("ax", x0, yb, x0 + s * H, yb, { c: "soft", w: 1.8 }); const se = H > 20 ? 5 : H > 10 ? 2 : 1; for (let v = 0; v <= H; v += se) g.text("x" + v, x0 + v * s, yb + 13, String(v), { size: 12, c: "soft" }); if (st.lo != null && !st.done) g.box("rg", x0 + ((st.lo + st.hi) / 2) * s, yb, Math.max(9, (st.hi - st.lo) * s + 9), 9, { t: "", r: 4, c: "g3", fill: "solid", layer: 2 }); if (st.t) { const X = x0 + st.t * s; g.line("tl", X, y0 - 20, X, yb + 3, { c: "red", w: 2.8, layer: 2 }); g.text("tt", X, y0 - 30, "t = " + st.t, { size: 13.5, bold: true, c: "red" }); } y = yb + 28; if (st.lo != null) note("lg", ["tím: các thời điểm còn có thể", "purple: times still possible"], { size: 12.5, c: "g3" }); if (st.t && !st.done) chips("c", [[`${tot} chuyến, cần ${k0}`, `${tot} trip${tot === 1 ? "" : "s"}, need ${k1}`]], () => (st.bad ? "red!" : "g2!"), { size: 14, h: 27 }); }
    if (st.done) ans([`lúc ${out}`, `time ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
