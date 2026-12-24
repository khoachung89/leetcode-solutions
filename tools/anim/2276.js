const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2276, Count Integers in Intervals. Disjoint ranges are kept sorted, and a new one swallows every range it touches while a running total follows along. Viewers play, pause, step or scrub, switch language, change speed and try random ranges. It reads like an interval merging visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["CountIntervals", "add", "add", "count", "add", "count"], [[], [2, 3], [7, 10], [], [5, 8], []]] },
    big: { name: ["Nuốt cả ba", "Swallow all three"], input: [["CountIntervals", "add", "add", "add", "count", "add", "count"], [[], [2, 3], [6, 7], [11, 13], [], [3, 12], []]] },
    same: { name: ["Thêm lại đoạn cũ", "The same range twice"], input: [["CountIntervals", "count", "add", "count", "add", "count"], [[], [], [4, 9], [], [5, 7], []]] },
  },
  random() { const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), o = ["CountIntervals"], a = [[]], k = R(3, 4); for (let i = 0; i < k; i++) { const l = R(1, 13); o.push("add"); a.push([l, Math.min(16, l + R(0, i === k - 1 ? 9 : 4))]); if (i >= k - 2) { o.push("count"); a.push([]); } } return [o, a]; },
  input: (c) => (c.ops ? [c.ops, c.args] : c),
  code: [
    ["đoạn rời nhau, sắp theo đầu trái; tổng = 0", "disjoint ranges sorted by start; total = 0"],
    ["add(trái, phải):", "add(left, right):"],
    ["    i = đoạn đầu tiên có cuối ≥ trái", "    i = first range ending at ≥ left"],
    ["    j = đoạn đầu tiên có đầu > phải", "    j = first range starting at > right"],
    ["    nuốt đoạn i .. j−1: tổng −= độ dài của chúng", "    swallow i .. j−1: total −= their lengths"],
    ["    nới [trái, phải] ra; tổng += phải − trái + 1", "    widen [left, right]; total += right − left + 1"],
    ["count(): return tổng", "count(): return total"],
  ],

  record([ops, args]) {
    let I = [], tot = 0; const ans = [], small = ops.length <= 8 && args.every((a) => !a.length || (a[0] >= 1 && a[1] <= 16)), log = [], chk = ops.length <= 200 && args.every((a) => !a.length || a[1] <= 1e4) ? new Set() : null; ops.forEach((o, q) => { if (o === "CountIntervals") { ans.push(null); return; } if (o === "count") { if (chk && chk.size !== tot) throw new Error("marking every number disagrees"); ans.push(tot); if (small) log.push({ o, I: [...I], tot }); return; } let [l, r] = args[q]; const L = l, R = r, bs = (f) => { let a = 0, b = I.length; while (a < b) { const m = (a + b) >> 1; if (f(I[m])) b = m; else a = m + 1; } return a; }, i = bs((x) => x[1] >= l), j = bs((x) => x[0] > r), was = tot, old = [...I]; let sub = 0; const eat = I.slice(i, j); if (i < j) { l = Math.min(l, I[i][0]); r = Math.max(r, I[j - 1][1]); for (const x of eat) sub += x[1] - x[0] + 1; } tot += r - l + 1 - sub; I.splice(i, Math.max(0, j - i), [l, r]); if (chk) for (let k = L; k <= R; k++) chk.add(k); ans.push(null); if (small) log.push({ o, L, R, l, r, eat, sub, was, tot, old, I: [...I] }); });
    const steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), S = small ? { I: [] } : {}, seg = (x) => `[${x[0]}, ${x[1]}]`;
    push(0, ["Đếm số đã được phủ", "Count the covered numbers"], ["<b>add</b> phủ thêm mọi số nguyên từ trái tới phải. <b>count</b> hỏi: <b>bao nhiêu số</b> đã được phủ ít nhất một lần?", "<b>add</b> covers every integer from left to right. <b>count</b> asks: <b>how many integers</b> are covered at least once?"], S);
    push(1, ["Đánh dấu từng số?", "Mark every number?"], ["Một đoạn có thể dài <b>1 tỉ số</b>. Còn cứ cộng độ dài các đoạn thì chỗ chồng nhau bị <b>đếm hai lần</b>.", "A single range can hold <b>a billion numbers</b>. And simply adding lengths <b>counts overlaps twice</b>."], S);
    push(2, ["Giữ các đoạn luôn rời nhau", "Keep the ranges disjoint"], ["Đoạn mới đè lên đoạn nào thì <b>nuốt luôn đoạn đó</b> thành một. Tổng độ dài sửa ngay lúc nuốt nên count chỉ việc <b>đọc ra</b>.", "A new range <b>swallows every range it touches</b> into one. The total is fixed at that moment, so count just <b>reads it</b>."], { ...S, lines: [0] });
    if (small) log.forEach((x) => { if (x.o === "count") { push(2, ["count()", "count()"], [`Đọc luôn tổng: <b>${x.tot}</b>.`, `Read the total: <b>${x.tot}</b>.`], { I: x.I, tot: x.tot, ct: true, lines: [6] }); return; } const k = x.eat.length, len = x.r - x.l + 1; push(2, [`add(${x.L}, ${x.R})`, `add(${x.L}, ${x.R})`], k ? [`Đè lên <b>${x.eat.map(seg).join(", ")}</b>. Gộp lại thành <b>[${x.l}, ${x.r}]</b>.`, `It touches <b>${x.eat.map(seg).join(", ")}</b>. Together they become <b>[${x.l}, ${x.r}]</b>.`] : ["Không đè lên đoạn nào nên <b>đứng riêng</b>.", "It touches nothing, so it <b>stands alone</b>."], { I: x.I, nw: [x.L, x.R], old: x.old, eat: x.eat, mg: [x.l, x.r], tot: x.tot, calc: [{ t: `${x.was}${k ? ` − ${x.sub}` : ""} + ${len} = ${x.tot}`, c: "g2" }], lines: k ? [1, 2, 3, 4, 5] : [1, 2, 3, 5] }); });
    else push(2, ["Xử lý từng lệnh", "Handle each call"], ["Tìm các đoạn bị đè bằng <b>tìm nhị phân</b>.", "The touched ranges are found by <b>binary search</b>."], { lines: [1, 2, 3, 4, 5, 6] });
    const cs = ans.filter((x) => x !== null), F = small ? { I, tot, end: true } : {}; push(3, small ? [`Kết quả: ${cs.join(", ")}`, `Result: ${cs.join(", ")}`] : ["Kết quả", "Result"], cs.length === 1 ? ["Một lần <b>count</b>.", "One <b>count</b>."] : [`Đáp án của <b>${cs.length} lần count</b>.`, `The answers to <b>${cs.length} counts</b>.`], F);
    push(3, ["Chi phí", "Cost"], ["Mỗi đoạn <b>bị nuốt nhiều nhất một lần</b>, nên tính chung mỗi lệnh rất rẻ.", "Each range is <b>swallowed at most once</b>, so calls are cheap on average."], F);
    push(3, ["Điều nên nhớ", "What to remember"], ["Giữ dữ liệu ở <b>dạng gọn nhất</b>: các đoạn rời nhau, sắp thứ tự. Câu trả lời <b>cập nhật dần</b>, không tính lại.", "Keep data in its <b>tidiest form</b>: disjoint, sorted ranges. <b>Update the answer</b> as you go."], F);
    return { answer: ans, steps, small, nc: ops.length - 1 };
  },

  draw(st, g, { small, nc }) {
    const { W } = g; if (!small) { g.text("big", W / 2, 60, [`${nc} lệnh`, `${nc} ${nc === 1 ? "call" : "calls"}`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const u = Math.min(46, (W - 8) / 16), X = (v) => W / 2 + (v - 8.5) * u, bar = (k, [a, b], y, o) => g.box(k, (X(a) + X(b)) / 2, y, (b - a + 1) * u - 4, 28, { r: 7, ...o }), y0 = 42, y1 = 104, y2 = 170; if (st.nw) { g.text("nl", W / 2, 13, ["đoạn mới", "new range"], { size: 14, c: "g1" }); bar("nw", st.nw, y0, { c: "g1", fill: "solid" }); g.text("ol", W / 2, y1 - 29, ["trước đó", "before"], { size: 14 }); st.old.forEach((x) => { const e = st.eat.includes(x); bar("o" + x[0], x, y1, { c: e ? "red" : "g0", fill: "tint", dash: e }); }); }
    g.text("cl", W / 2, y2 - 30, st.nw ? ["sau khi gộp", "after merging"] : ["các đoạn đang giữ", "ranges kept"], { size: 14 }); st.I.forEach((x) => { const m = st.mg && x[0] === st.mg[0] && x[1] === st.mg[1]; bar("k" + x[0], x, y2, { t: x[1] - x[0] ? String(x[1] - x[0] + 1) : "1", size: 15, bold: true, c: m || st.ct || st.end ? "g2" : "g0", fill: "tint", on: !!m }); }); g.line("ax", X(1) - u / 2, y2 + 22, X(16) + u / 2, y2 + 22, { c: "line", w: 2 }); for (let v = 1; v <= 16; v++) g.text("x" + v, X(v), y2 + 36, String(v), { size: 14, c: "soft" }); g.text("tot", W / 2, y2 + 70, st.tot !== undefined ? [`tổng: ${st.tot}`, `total: ${st.tot}`] : "", { size: 18, bold: true, c: "g2" }); g.text("floor", 0, y2 + 88, "");
  },
};
