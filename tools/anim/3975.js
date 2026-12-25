const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3975, Filter Occupied Intervals. Merge first, joining integer intervals that merely touch, then cut the free window out of each block, which leaves at most a left piece and a right piece. Viewers play, pause, step or scrub, switch language, change speed and try random intervals.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[10, 12], [2, 6], [4, 8], [9, 9], [14, 16]], 7, 11] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 5], [2, 3]], 3, 8] },
    ex1: { name: ["Khoét ở giữa", "A hole in the middle"], input: [[[3, 12]], 6, 8] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const a = r(1, 13); return [arr(r(1, 6), () => { const s = r(1, 15); return [s, Math.min(16, s + r(0, 5))]; }), a, a + r(0, 4)];
  },
  code: [
    ["sắp các khoảng theo điểm đầu", "sort the intervals by start"],
    ["với mỗi [a, b]:   nếu a ≤ cuối khối đang gộp + 1:   kéo dài khối", "for each [a, b]:   if a ≤ end of the current block + 1:   extend it"],
    ["                  ngược lại:   mở khối mới", "                   otherwise:   open a new block"],
    ["với mỗi khối [a, b]:", "for each block [a, b]:"],
    ["    nếu a < đầu rảnh:   giữ [a, min(b, đầu rảnh − 1)]", "    if a < freeStart:   keep [a, min(b, freeStart − 1)]"],
    ["    nếu b > cuối rảnh:   giữ [max(a, cuối rảnh + 1), b]", "    if b > freeEnd:   keep [max(a, freeEnd + 1), b]"],
    ["return các phần giữ lại", "return the kept pieces"],
  ],

  record([A, fs, fe]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const Z = [...A].sort((p, q) => p[0] - q[0] || p[1] - q[1]), M = [], mg = []; Z.forEach(([a, b], i) => { const t = M.at(-1), join = t && a <= t[1] + 1; const touch = join && a === t[1] + 1; if (join) t[1] = Math.max(t[1], b); else M.push([a, b]); mg.push({ i, join, touch, now: M.map((x) => [...x]) }); });
    const answer = [], ct = []; M.forEach(([a, b], i) => { const got = []; if (a < fs) got.push([a, Math.min(b, fs - 1)]); if (b > fe) got.push([Math.max(a, fe + 1), b]); answer.push(...got); ct.push({ i, a, b, got, now: answer.map((x) => [...x]) }); });
    const f = (L) => (L.length ? L.slice(0, 8).map((x) => `[${x.join(", ")}]`).join(", ") : "[]"), tch = mg.find((x) => x.touch);
    push(0, ["Các khoảng bận và một khoảng rảnh", "Busy intervals and one free window"], [`Có ${A.length} khoảng bận, có thể chồng nhau. Khoảng rảnh là <b>[${num(fs)}, ${num(fe)}]</b>: mọi điểm trong đó phải bỏ.`, `There ${A.length === 1 ? "is 1 busy interval" : `are ${A.length} busy intervals`}, possibly overlapping. The free window is <b>[${numE(fs)}, ${numE(fe)}]</b>: every point in it must go.`], { all: true, free: true });
    push(0, ["Phần bận còn lại, ít khoảng nhất", "The busy rest, in as few intervals as possible"], [`Đáp án là <b>${f(answer)}</b>.`, `The answer is <b>${f(answer)}</b>.`], { all: true, free: true, res: answer });
    push(1, ["Đánh dấu từng điểm?", "Mark every point?"], ["Các mốc có thể tới <b>một tỉ</b>, không thể đánh dấu từng điểm.", "The times can reach <b>one billion</b>, too many to mark one by one."], { all: true, free: true });
    push(1, ["Chỉ gộp khi chồng nhau?", "Merge only when they overlap?"], tch ? [`[${Z[tch.i].join(", ")}] không chồng khối trước, nhưng <b>sát ngay sau</b> nó: giữa hai số nguyên liền nhau không có chỗ trống. Vẫn phải gộp.`, `[${Z[tch.i].join(", ")}] does not overlap the block before, but <b>follows right after</b>: there is nothing between two neighbouring integers. They must merge.`] : ["Chưa đủ: [1, 1] và [2, 2] <b>sát nhau</b>, giữa chúng không có số nguyên nào, nên cũng phải gộp thành [1, 2].", "Not enough: [1, 1] and [2, 2] <b>touch</b>, with no integer between them, so they must become [1, 2]."], { all: true });
    push(2, ["Sắp theo điểm đầu", "Sort by start"], ["Sau khi sắp, mỗi khoảng chỉ cần so với <b>khối đang gộp cuối cùng</b>.", "Once sorted, each interval only has to be compared with <b>the last block</b>."], { all: true, lines: [0] });
    mg.slice(0, 7).forEach((l) => push(2, l.join ? [`[${Z[l.i].join(", ")}]: gộp vào`, `[${Z[l.i].join(", ")}]: join`] : [`[${Z[l.i].join(", ")}]: khối mới`, `[${Z[l.i].join(", ")}]: new block`], l.join ? [`Bắt đầu ở ${num(Z[l.i][0])}, ${l.touch ? "sát ngay sau" : "nằm trong"} khối cuối. Khối thành <b>[${l.now.at(-1).join(", ")}]</b>.`, `It starts at ${numE(Z[l.i][0])}, ${l.touch ? "right after" : "inside"} the last block. The block becomes <b>[${l.now.at(-1).join(", ")}]</b>.`] : [l.i ? "Còn cách khối cuối ít nhất một điểm trống, nên <b>mở khối mới</b>." : "Khoảng đầu tiên <b>mở khối đầu tiên</b>.", l.i ? "At least one empty point separates it from the last block, so <b>a new block opens</b>." : "The first interval <b>opens the first block</b>."], { all: true, i: l.i, mer: l.now, lines: l.join ? [1] : [1, 2] }));
    ct.slice(0, 5).forEach((l) => push(2, [`Cắt khối [${l.a}, ${num(l.b)}]`, `Cut the block [${l.a}, ${numE(l.b)}]`], l.got.length === 1 && l.got[0][0] === l.a && l.got[0][1] === l.b ? ["Khối này không chạm khoảng rảnh: <b>giữ nguyên</b>.", "This block does not meet the free window: <b>keep it</b>."] : l.got.length ? [`Bỏ phần nằm trong [${num(fs)}, ${num(fe)}], còn <b>${f(l.got)}</b>.`, `Drop what lies in [${numE(fs)}, ${numE(fe)}]; <b>${f(l.got)}</b> remains.`] : ["Khối nằm trọn trong khoảng rảnh: <b>không còn gì</b>.", "The block lies fully inside the free window: <b>nothing remains</b>."], { mer: M, free: true, cur: l.i, res: l.now, lines: [3, 4, 5] }));
    end([`Còn lại <b>${f(answer)}</b>.`, `What remains: <b>${f(answer)}</b>.`], ["Một lần <b>sắp xếp</b>, rồi hai lượt duyệt.", "One <b>sort</b>, then two passes."], ["Trên số nguyên, hai khoảng <b>sát nhau cũng là một</b>: so với cuối + 1. Và gộp trước, cắt sau.", "On integers, <b>touching intervals are one</b>: compare with end + 1. And merge first, cut later."], { mer: M, free: true, res: answer, lines: [6] });
    return { answer, steps, A, Z, M, fs, fe };
  },

  draw(st, g, { A, Z, M, fs, fe, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const lo = Math.min(fs, ...A.map((p) => p[0])), hi = Math.max(fe, ...A.map((p) => p[1])), span = hi - lo + 1, x0 = 8, c = Math.min(34, (W - 16) / span), left = W / 2 - span * c / 2, X = (v) => left + (v - lo + .5) * c, top = y, sorted = st.i !== undefined || (st.all && st.lines && st.lines.includes(0)) || st.mer; y += 16;
    const bar = (k, [a, b], yy, s, h = 24) => { const o = look(s), w = (b - a + 1) * c, t = `${a}–${b}`, one = a === b ? String(a) : t; g.box(k, (X(a) + X(b)) / 2, yy, w - 3, h, { t: w > one.length * 7.5 + 4 ? one : w > 14 ? undefined : undefined, size: 13.5, bold: true, r: 5, ...o }); };
    if (span < 40) { for (let v = lo; v <= hi; v++) if (c > 15 || (v - lo) % 2 === 0) g.text("x" + v, X(v), top + 6, v, { size: 12.5, c: st.free && v >= fs && v <= fe ? "red" : "soft", bold: st.free && v >= fs && v <= fe }); }
    const y0 = y; if (st.all) { (sorted ? Z : A).forEach((p, i) => { bar("a" + i, p, y + 14, i === st.i ? "g0!" : st.i !== undefined && i > st.i ? "-" : "g0"); y += 27; }); y += 4; }
    if (st.mer) { note("mn", ["các khối đã gộp", "merged blocks"], { size: 13 }); st.mer.forEach((p, i) => bar("m" + i, p, y + 14, i === st.cur || (st.i !== undefined && i === st.mer.length - 1) ? "g1!" : "g1", 26)); y += 32; }
    if (st.res) { note("rn", ["phần còn lại", "what remains"], { size: 13 }); st.res.forEach((p, i) => bar("r" + i, p, y + 14, "g2", 26)); y += 32; }
    if (st.free) g.box("free", (X(fs) + X(fe)) / 2, (y0 + y) / 2, (fe - fs + 1) * c, y - y0 + 2, { c: "red", fill: "tint", dash: true, layer: 0, r: 4 });
    if (st.free) note("fn", [`vùng đỏ: khoảng rảnh ${fs} đến ${fe}`, `red area: free window ${fs} to ${fe}`], { size: 13, c: "red" });
    if (st.done) ans(answer.length ? [`còn ${answer.length} khoảng`, `${answer.length} interval${answer.length === 1 ? "" : "s"} left`] : ["không còn gì: []", "nothing left: []"]);
    g.text("floor", 0, y, "");
  },
};
