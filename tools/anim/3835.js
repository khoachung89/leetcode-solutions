const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3835, Count Subarrays With Cost Less Than or Equal to K. Widening a subarray never lowers its cost, so the left end only moves right. Two monotone queues give the window's maximum and minimum at once. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 5, 4, 8, 6, 7], 10] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 3, 2], 4] },
    ex1: { name: ["Mọi số bằng nhau", "All equal"], input: [[5, 5, 5, 5], 0] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 8), () => r(1, 9)), r(0, 14)];
  },
  code: [
    ["trái = 0,   tổng = 0", "left = 0,   total = 0"],
    ["với mỗi đầu phải r:", "for each right end r:"],
    ["    lớn: bỏ các số cuối ≤ nums[r], thêm r;     nhỏ: bỏ các số cuối ≥ nums[r], thêm r", "    maxq: pop tail values ≤ nums[r], add r;     minq: pop tail values ≥ nums[r], add r"],
    ["    khi (đầu lớn − đầu nhỏ) × độ dài > k:   trái += 1,  bỏ đầu hàng đã ra ngoài", "    while (maxq front − minq front) × length > k:   left += 1,  drop fronts that left"],
    ["    tổng += r − trái + 1", "    total += r − left + 1"],
    ["return tổng", "return total"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, X = [], N = [], log = []; let l = 0, t = 0, xi = 0, ni = 0; for (let e = 0; e < n; e++) { const x = A[e]; while (X.length > xi && A[X.at(-1)] <= x) X.pop(); X.push(e); while (N.length > ni && A[N.at(-1)] >= x) N.pop(); N.push(e); const l0 = l, c0 = (A[X[xi]] - A[N[ni]]) * (e - l + 1); while ((A[X[xi]] - A[N[ni]]) * (e - l + 1) > k) { l++; if (X[xi] < l) xi++; if (N[ni] < l) ni++; } t += e - l + 1; if (e < 10) log.push({ e, l0, l, c0, c: (A[X[xi]] - A[N[ni]]) * (e - l + 1), hi: A[X[xi]], lo: A[N[ni]], X: X.slice(xi), N: N.slice(ni), t, add: e - l + 1 }); } const answer = t, w = log.reduce((b, q) => (q.add > b.add ? q : b));
    push(0, ["Chi phí của một đoạn", "The cost of a subarray"], [`(Lớn nhất − nhỏ nhất) × độ dài. Ví dụ đoạn ${w.l}..${w.e}: (${w.hi} − ${w.lo}) × ${w.add} = <b>${num(w.c)}</b>.`, `(Largest − smallest) × length. For example ${w.l}..${w.e}: (${w.hi} − ${w.lo}) × ${w.add} = <b>${numE(w.c)}</b>.`], { l: w.l, e: w.e });
    push(0, [`Đếm các đoạn có chi phí ≤ ${num(k)}`, `Count subarrays costing ≤ ${numE(k)}`], [`Có <b>${num(answer)}</b> đoạn.`, `There ${answer === 1 ? "is" : "are"} <b>${numE(answer)}</b>.`], {});
    push(1, ["Xét mọi đoạn?", "Check every subarray?"], ["100.000 phần tử có khoảng <b>5 tỉ</b> đoạn.", "100,000 elements have about <b>5 billion</b> subarrays."], {});
    push(1, ["Quét lại để tìm lớn nhất, nhỏ nhất?", "Rescan for the max and min?"], ["Cửa sổ có thể dài cả mảng, quét lại mỗi bước vẫn là <b>O(n²)</b>.", "The window may span the whole array; rescanning is still <b>O(n²)</b>."], {});
    push(2, ["Đoạn rộng ra thì chi phí không giảm", "A wider subarray never costs less"], ["Vậy với mỗi đầu phải, các đầu trái hợp lệ là <b>một khoảng liền nhau</b>, và đầu trái không bao giờ lùi.", "So for each right end the valid left ends form <b>one block</b>, and the left end never moves back."], { t: 0, lines: [0] });
    log.slice(0, 9).forEach((q) => push(2, [`r = ${q.e}: thêm ${q.add} đoạn`, `r = ${q.e}: ${q.add} more`], [`${q.l > q.l0 ? `Chi phí ${num(q.c0)} > ${num(k)}, đầu trái tiến tới <b>${q.l}</b>. ` : ""}(${q.hi} − ${q.lo}) × ${q.add} = ${num(q.c)} ≤ ${num(k)}. Tổng <b>${num(q.t)}</b>.`, `${q.l > q.l0 ? `Cost ${numE(q.c0)} > ${numE(k)}, the left end moves to <b>${q.l}</b>. ` : ""}(${q.hi} − ${q.lo}) × ${q.add} = ${numE(q.c)} ≤ ${numE(k)}. Total <b>${numE(q.t)}</b>.`], { l: q.l, e: q.e, l0: q.l0, X: q.X, N: q.N, t: q.t, lines: q.l > q.l0 ? [2, 3, 4] : [2, 4] }));
    end([`Có <b>${num(answer)}</b> đoạn.`, `There ${answer === 1 ? "is" : "are"} <b>${numE(answer)}</b>.`], ["Mỗi chỉ số vào và ra mỗi hàng <b>một lần</b>: thời gian tuyến tính.", "Each index enters and leaves each queue <b>once</b>: linear time."], ["Mở rộng chỉ làm tệ hơn? Dùng <b>cửa sổ trượt</b>, và hàng đợi đơn điệu để biết lớn nhất, nhỏ nhất.", "Widening only makes it worse? Use a <b>sliding window</b> with monotone queues for the max and min."], { t: answer, lines: [5] });
    return { answer, steps, A, k };
  },

  draw(st, g, { A, k, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    chips("k", [`k = ${k}`], () => "g3"); y += 4; const inn = (i) => st.e != null && i >= st.l && i <= st.e, b = bars("a", A, 100, (v, i) => (st.X && i === st.X[0] ? "g1!" : st.N && i === st.N[0] ? "g2!" : inn(i) ? "g0" : st.e != null && i < st.l && i >= (st.l0 ?? 99) ? "red~" : st.e == null ? "g0" : "-"), { idx: true, max: 48 });
    if (st.e != null) { const a = b.X(st.l) - b.c / 2 + 2, z = b.X(st.e) + b.c / 2 - 2; g.box("w", (a + z) / 2, y + 1, z - a, 5, { c: "g0", fill: "solid", r: 3 }); y += 12; }
    if (st.X) { note("ln", ["cam: lớn nhất; xanh lá: nhỏ nhất trong cửa sổ", "orange: window maximum; green: minimum"], { size: 13 }); table("q", [0, 1].map((r) => Array.from({ length: Math.max(st.X.length, st.N.length, 3) }, (_, j) => { const i = (r ? st.N : st.X)[j]; return i == null ? null : A[i]; })), (v, i, j) => (i ? "g2" : "g1") + (j ? "" : "!"), { side: [["hàng lớn", "max queue"], ["hàng nhỏ", "min queue"]], sw: 62, max: 44, h: 28 }); }
    if (st.t != null) chips("t", [[`tổng = ${st.t}`, `total = ${st.t}`]], () => "g0"); if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
