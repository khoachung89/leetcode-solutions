const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3229, Minimum Operations to Make Array Equal to Target. Only the differences matter. Draw them as columns above and below zero: each operation is one horizontal bar, and going left to right, bars already started simply extend, so only a rise in height needs new ones. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a brick layering column chart visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 2, 6, 3, 7, 4, 5], [7, 6, 9, 4, 5, 1, 4]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 3, 2], [2, 1, 4]] },
    up: { name: ["Chỉ cộng", "Only adding"], input: [[3, 5, 1, 2], [4, 6, 2, 4]] },
  },
  random() { const n = 5 + Math.floor(Math.random() * 4); let s = Math.random() < .5 ? 1 : -1; const A = Array.from({ length: n }, () => 5 + Math.floor(Math.random() * 5)); return [A, A.map((v) => { if (Math.random() < .3) s = -s; return v + s * Math.floor(Math.random() * 5); })]; },
  code: [
    "prev = total = 0",
    ["for từng vị trí i:", "for each position i:"],
    "    d = target[i] - nums[i]",
    ["    nếu d cùng dấu với prev:", "    if d has the same sign as prev:"],
    "        total += max(0, |d| - |prev|)",
    ["    ngược lại: total += |d|", "    otherwise: total += |d|"],
    "    prev = d",
  ],

  record([A, T]) {
    const n = A.length, steps = [], num = (z) => String(z).replace(/\B(?=(\d{3})+(?!\d))/g, "."), numE = (z) => String(z).replace(/\B(?=(\d{3})+(?!\d))/g, ","), es = (z) => (z === 1 ? "" : "s"), push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text, ...extra }); };
    const D = A.map((v, i) => T[i] - v), pic = n <= 9 && Math.max(...D.map(Math.abs)) <= 7, log = [], ops = []; let answer = 0, p = 0; D.forEach((d, i) => { const same = d * p > 0, add = same ? Math.max(0, Math.abs(d) - Math.abs(p)) : Math.abs(d); if (pic) { const s = Math.sign(d); for (let k = 1; k <= Math.abs(d); k++) { const o = same && k <= Math.abs(p) ? ops.find((z) => z.s === s && z.k === k && z.b === i - 1) : null; if (o) o.b = i; else ops.push({ s, k, a: i, b: i }); } } answer += add; log.push({ add, same, p, t: answer }); p = d; });
    { let c = Math.abs(D[0]) + Math.abs(D[n - 1]); for (let i = 1; i < n; i++) c += Math.abs(D[i] - D[i - 1]); if (c / 2 !== answer) throw new Error("the sweep differs from half the total change"); }
    const lazy = D.reduce((a, d) => a + Math.abs(d), 0), bad = lazy !== answer, sg = (d) => (d > 0 ? `+${num(d)}` : num(d).replace("-", "−")), sgE = (d) => (d > 0 ? `+${numE(d)}` : numE(d).replace("-", "−"));

    push(0, ["Cộng hoặc trừ cả đoạn", "Add or subtract on a stretch"], ["Mỗi thao tác chọn <b>một đoạn liền nhau</b> rồi cộng 1 hoặc trừ 1 cho mọi số trong đoạn. Cần biến mảng thành <b>mảng đích</b>.", "Each operation picks <b>one contiguous stretch</b> and adds 1 to, or subtracts 1 from, every number in it. Turn the array into <b>the target</b>."], {});
    push(0, ["Ít nhất mấy thao tác?", "How few operations?"], [`Ở đây là <b>${num(answer)}</b> thao tác.`, `Here it takes <b>${numE(answer)}</b> operation${es(answer)}.`], {});
    push(1, ["Sửa từng số một?", "Fix the numbers one by one?"], bad ? [`Làm vậy mất <b>${num(lazy)}</b> thao tác, trong khi chỉ cần <b>${num(answer)}</b>. Các số cạnh nhau cần đi <b>cùng chiều</b> thì sửa chung được.`, `That takes <b>${numE(lazy)}</b> operations when <b>${numE(answer)}</b> suffice. Neighbours that must move <b>the same way</b> can be fixed together.`] : ["Ở đây tình cờ đúng. Nói chung, các số cạnh nhau cần đi <b>cùng chiều</b> thì sửa chung được.", "It happens to be right here. In general neighbours that must move <b>the same way</b> can be fixed together."], { df: 1 });
    push(1, ["Thử chọn từng đoạn?", "Try choosing stretches?"], ["100.000 số có <b>5 tỉ</b> đoạn, mà mỗi thao tác lại phải chọn một đoạn.", "100,000 numbers have <b>5 billion</b> stretches, and every operation must choose one."], { df: 1 });
    push(2, ["Chỉ hiệu số là quan trọng", "Only the differences matter"], ["Vẽ <b>đích trừ mảng</b> thành cột: cần cộng thì lên trên, cần trừ thì xuống dưới. Mỗi thao tác là <b>một thanh ngang</b> dày 1.", "Draw <b>target minus array</b> as columns: up where we must add, down where we must subtract. Each operation is <b>one horizontal bar</b> of thickness 1."], { df: 1, out: 1, lines: [2] });
    push(2, ["Thanh cũ kéo dài miễn phí", "Old bars extend for free"], ["Đi từ trái sang phải: thanh đang có <b>kéo dài thêm một cột</b> không tốn gì. Chỉ khi cột <b>cao hơn cột trước</b> mới cần thanh mới. Đổi chiều thì phải làm lại từ đầu.", "Going left to right, a bar we already have <b>extends by one column</b> for free. Only where a column is <b>taller than the one before</b> do we need new bars. When the direction flips, start afresh."], { df: 1, out: 1, lines: [3, 4, 5] });
    if (pic) log.forEach((e, i) => { const d = D[i]; push(2, [`Cột ${i}: ${sg(d)}`, `Column ${i}: ${sgE(d)}`], !d ? [`Không cần sửa. Mọi thanh dừng lại. Tổng <b>${e.t}</b>.`, `Nothing to fix, so every bar ends. Total <b>${e.t}</b>.`] : e.same ? (e.add ? [`Cùng chiều, ${Math.abs(e.p)} thanh cũ kéo dài, thêm <b>${e.add} thanh mới</b>. Tổng <b>${e.t}</b>.`, `Same direction: the ${Math.abs(e.p)} old bar${es(Math.abs(e.p))} extend${e.p * e.p === 1 ? "s" : ""}, plus <b>${e.add} new</b>. Total <b>${e.t}</b>.`] : [`Cùng chiều và không cao hơn: <b>chỉ kéo dài</b>, không thêm thanh nào. Tổng <b>${e.t}</b>.`, `Same direction and no taller: <b>just extend</b>, no new bar. Total <b>${e.t}</b>.`]) : [`${i && e.p ? "Đổi chiều" : i ? "Cột trước bằng 0" : "Cột đầu tiên"}: cần <b>${e.add} thanh mới</b>. Tổng <b>${e.t}</b>.`, `${i && e.p ? "The direction flips" : i ? "The column before is 0" : "The first column"}: <b>${e.add} new bar${es(e.add)}</b>. Total <b>${e.t}</b>.`], { df: 1, out: 1, at: i, tot: e.t, lines: [1, 2, ...(e.same ? [3, 4] : [5]), 6] }); }); else push(2, ["Đi một lượt", "One pass"], [`Qua <b>${num(n)}</b> cột, tổng số thanh mới là <b>${num(answer)}</b>.`, `Over <b>${numE(n)}</b> column${es(n)}, the new bars add up to <b>${numE(answer)}</b>.`], { lines: [1, 2, 3, 4, 5, 6] });
    const end = { df: 1, at: n - 1, tot: answer, final: true }; push(3, ["Đáp án", "Answer"], [`<b>${num(answer)}</b> thanh, tức ${num(answer)} thao tác.`, `<b>${numE(answer)}</b> bar${es(answer)}, that is ${numE(answer)} operation${es(answer)}.`], end);
    push(3, ["Chi phí", "Cost"], ["Đi qua mảng một lần: <b>100.000</b> bước.", "One pass over the array: <b>100,000</b> steps."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Thao tác trên đoạn liền nhau thì nhìn vào <b>chỗ thay đổi giữa hai cột kề nhau</b>: chỉ chỗ tăng cao mới tốn thêm.", "With operations on stretches, look at <b>the change between neighbouring columns</b>: only a rise costs more."], end);
    return { A, T, D, n, ops, pic, answer, steps };
  },

  draw(st, g, { A, T, D, n, ops, pic }) {
    const { W } = g, side = W >= 640; if (!pic) { g.text("big", W / 2, 60, [`${n} số`, `${n} number${n === 1 ? "" : "s"}`], { size: 16, c: "soft" }); g.text("floor", 0, 120, ""); return; }
    const small = { size: side ? 14 : 12.5, c: "soft" }, lw = side ? 90 : 48, w = Math.min(64, (W - lw - 6) / n), x0 = (W - lw - n * w) / 2 + lw, X = (i) => x0 + (i + .5) * w, sg = (d) => (d > 0 ? `+${d}` : String(d).replace("-", "−")), rh = 31;
    [["mảng", "array"], ["đích", "target"], ["hiệu", "diff"]].forEach((t, r) => g.text("rl" + r, x0 - 8, 16 + r * rh, r < 2 || st.df ? t : "", { ...small, a: "end" })); for (let i = 0; i < n; i++) { const now = st.at === i && !st.final; g.box("a" + i, X(i), 16, w - 6, 26, { t: A[i], size: 16, r: 6, c: "line" }); g.box("t" + i, X(i), 16 + rh, w - 6, 26, { t: T[i], size: 16, r: 6, c: "line" }); g.box("d" + i, X(i), 16 + 2 * rh, w - 6, 26, { t: st.df ? sg(D[i]) : "", size: 15.5, bold: true, r: 6, c: !st.df || !D[i] ? "line" : D[i] > 0 ? "g0" : "g1", ink: "ink", fill: st.df && D[i] ? "tint" : "pane", on: now }); }
    const hi = Math.max(1, ...D), lo = Math.max(0, ...D.map((d) => -d)), u = Math.min(24, 200 / (hi + lo)), z = 108 + hi * u, F = z + lo * u + 52, Y = (s, k) => (s > 0 ? z - (k - .5) * u : z + (k - .5) * u);
    if (st.df) { g.line("zero", x0 - 4, z, x0 + n * w + 4, z, { c: "ink", w: 2, layer: 2 }); g.text("z0", x0 - 10, z, "0", { ...small, a: "end" }); { g.text("zu", x0 - 10, z - Math.max(16, hi * u / 2), ["cộng", "add"], { ...small, a: "end", c: "g0" }); if (lo) g.text("zd", x0 - 10, z + Math.max(16, lo * u / 2), ["trừ", "take"], { ...small, a: "end", c: "g1" }); }
      for (let i = 0; i < n; i++) if (D[i]) g.box("h" + i, X(i), z - D[i] * u / 2, w - 2, Math.abs(D[i]) * u, { t: "", r: 2, c: "line", fill: "pane", layer: 0 });
      if (st.at !== undefined) ops.forEach((o, q) => { if (o.a > st.at) return; const b = Math.min(o.b, st.at), nw = o.a === st.at && !st.final, live = b === st.at; g.box("o" + q, (X(o.a) + X(b)) / 2, Y(o.s, o.k), (b - o.a + 1) * w - 6, u - 3, { t: "", r: 5, c: o.s > 0 ? "g0" : "g1", fill: nw ? "solid" : "tint", on: live && !st.final && !nw, layer: 1 }); }); }
    if (st.tot !== undefined) g.box("tot", W / 2, F - 18, 170, 30, { t: [`${st.tot} thanh`, `${st.tot} bar${st.tot === 1 ? "" : "s"}`], size: 16, bold: true, r: 8, c: "g2", fill: st.final ? "solid" : "tint" });
    g.text("floor", 0, F, "");
  },
};
