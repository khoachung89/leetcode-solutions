const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2251, Number of Flowers in Full Bloom. Flowers open now are those that have started minus those that have finished, and each count is one binary search. Viewers play, pause, step or scrub, switch language, change speed and try random flowers. It reads like a sorting and binary search visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 6], [3, 7], [9, 12], [4, 13]], [2, 3, 7, 11]] },
    lc: { name: ["Nở đúng một ngày", "Open for one day"], input: [[[1, 10], [3, 3]], [3, 3, 2]] },
    touch: { name: ["Nối tiếp nhau", "End to end"], input: [[[2, 4], [4, 6], [6, 8]], [4, 6, 1, 9]] },
  },
  random() { const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1)); return [Array.from({ length: R(3, 6) }, () => { const a = R(1, 11); return [a, Math.min(13, a + R(0, 7))]; }), Array.from({ length: R(3, 4) }, () => R(1, 13))]; },
  code: [
    ["bắt đầu = các ngày nở, sắp tăng dần", "starts = opening days, sorted"],
    ["kết thúc = các ngày tàn, sắp tăng dần", "ends = last days, sorted"],
    ["với mỗi người đến ngày t:", "for each person arriving on day t:"],
    ["    đã nở = số ngày nở ≤ t   (nhị phân)", "    opened = starts ≤ t   (binary search)"],
    ["    đã tàn = số ngày tàn < t   (nhị phân)", "    gone = ends < t   (binary search)"],
    ["    đáp án = đã nở − đã tàn", "    answer = opened − gone"],
  ],

  record([F, Q]) {
    const n = F.length, A = F.map((x) => x[0]).sort((a, b) => a - b), B = F.map((x) => x[1]).sort((a, b) => a - b), cnt = (v, t) => { let l = 0, r = v.length; while (l < r) { const m = (l + r) >> 1; if (v[m] < t) l = m + 1; else r = m; } return l; }, R = Q.map((t) => [cnt(A, t + 1), cnt(B, t)]), ans = R.map(([a, b]) => a - b), T = Math.max(...F.map((x) => x[1]), ...Q), small = n <= 6 && Q.length <= 5 && T <= 13; if (n * Q.length <= 1e6 && Q.some((t, i) => F.filter(([a, b]) => a <= t && t <= b).length !== ans[i])) throw new Error("counting flower by flower disagrees");
    const steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), f = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, "\u00a0"), e = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, ","), fl = (k) => `${e(k)} ${k === 1 ? "flower" : "flowers"}`;
    push(0, ["Đến ngắm được mấy bông?", "How many flowers are open?"], [`Mỗi bông nở suốt một khoảng ngày, <b>tính cả hai đầu</b>. Với mỗi người đến một ngày, đếm số bông <b>đang nở</b> hôm đó.`, "Each flower is open for a range of days, <b>both ends included</b>. For every visitor's day, count the flowers <b>open that day</b>."], { done: 0 });
    push(1, ["Đếm cho từng người từng bông?", "Check every flower per person?"], ["50\u00a0000 bông nhân 50\u00a0000 người là <b>2,5 tỉ lần xem</b>. Mà ngày lại lên tới 1 tỉ nên cũng không lập bảng theo ngày được.", "50,000 flowers times 50,000 people is <b>2.5 billion checks</b>. Days go up to a billion, so a table per day will not fit either."], { done: 0 });
    push(2, ["Đang nở = đã nở − đã tàn", "Open = opened − gone"], ["Không cần biết bông nào đi với bông nào. Chỉ cần <b>hai danh sách riêng</b>, sắp tăng dần: ngày nở và ngày cuối.", "Which start goes with which end does not matter. <b>Two separate lists</b>, sorted, are enough: opening days and last days."], { done: 0, tb: true, lines: [0, 1] });
    if (small) Q.forEach((t, i) => push(2, [`Người đến ngày ${t}`, `Visitor on day ${t}`], [`<b>${R[i][0]} bông</b> đã nở (ngày nở ≤ ${t}), <b>${R[i][1]} bông</b> đã tàn (ngày cuối &lt; ${t}).`, `<b>${fl(R[i][0])}</b> opened (start ≤ ${t}), <b>${R[i][1]}</b> gone (last day &lt; ${t}).`], { done: i + 1, tb: true, t, a: R[i][0], b: R[i][1], calc: [{ t: `${R[i][0]} − ${R[i][1]} = ${ans[i]}`, c: "g2" }], lines: [2, 3, 4, 5] }));
    else push(2, ["Mỗi người hai lần tìm nhị phân", "Two binary searches per person"], ["Một lần trong danh sách ngày nở, một lần trong danh sách ngày cuối.", "One in the opening days, one in the last days."], { lines: [2, 3, 4, 5] });
    const G = { done: Q.length, tb: true, end: true }; push(3, small ? [`Kết quả: ${ans.join(", ")}`, `Result: ${ans.join(", ")}`] : ["Kết quả", "Result"], [`Mỗi người <b>một con số</b>, theo thứ tự ban đầu.`, "<b>One number</b> per visitor, in the original order."], G);
    push(3, ["Chi phí", "Cost"], ["Sắp xếp một lần, rồi mỗi người <b>hai lần tìm nhị phân</b>.", "Sort once, then <b>two binary searches</b> per person."], G);
    push(3, ["Điều nên nhớ", "What to remember"], ["Đếm khoảng đang chứa một điểm: <b>số khoảng đã mở trừ số khoảng đã đóng</b>. Hai đầu tách rời nhau được.", "To count intervals over a point: <b>those opened minus those closed</b>. The two ends can be handled apart."], G);
    return { answer: ans, steps, F, Q, A, B, n, small, ans };
  },

  draw(st, g, { F, Q, A, B, n, small, ans }) {
    const { W } = g; if (!small) { g.text("big", W / 2, 60, [`${n} bông hoa, ${Q.length} người`, `${n} ${n === 1 ? "flower" : "flowers"}, ${Q.length} ${Q.length === 1 ? "visitor" : "visitors"}`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const u = Math.min(48, (W - 10) / 13), X = (d) => W / 2 + (d - 7) * u, h = 24, y0 = 40, Y = y0 + n * h; for (let d = 1; d <= 13; d++) { const p = st.t === d; g.text("d" + d, X(d), 14, String(d), { size: 14, c: p ? "g1" : "soft", bold: p }); } if (st.t) g.box("day", X(st.t), (28 + Y - 8) / 2, u - 2, Y - 36, { c: "g1", fill: "none", dash: true, r: 5, layer: 2 }); F.forEach(([a, b], i) => { const op = st.t && a <= st.t && st.t <= b, w = (b - a + 1) * u - 5; g.box("f" + i, (X(a) + X(b)) / 2, y0 + i * h, w, 18, { c: op ? "g2" : st.t ? "line" : "g3", fill: op ? "solid" : st.t ? "pane" : "tint", r: 9, layer: 1 }); });
    const lab = 74, z = Math.min(48, (W - lab - 6) / Math.max(n, 5)), lx = W / 2 - (lab + n * z) / 2 + lab, y1 = Y + 18; if (st.tb) { [["ngày nở", "starts", A, "g2", st.a], ["ngày cuối", "last days", B, "red", st.b]].forEach(([vi, en, V, c, k], r) => { const y = y1 + r * 36; g.text("tl" + r, lx - 8, y, [vi, en], { size: 14, a: "end" }); V.forEach((v, i) => { const on = k !== undefined && i < k; g.box(`v${r}-${i}`, lx + (i + 0.5) * z, y, z - 6, 28, { t: String(v), size: 16, bold: on, c: on ? c : "soft", fill: on ? "tint" : "pane", r: 5 }); }); }); }
    const y2 = y1 + 84, m = Q.length, z2 = Math.min(60, (W - lab - 6) / m), qx = W / 2 - (lab + m * z2) / 2 + lab; g.text("ql", qx - 8, y2, ["đến ngày", "day"], { size: 14, a: "end" }); g.text("al", qx - 8, y2 + 32, ["đáp án", "answer"], { size: 14, a: "end", bold: true }); Q.forEach((t, i) => { const x = qx + (i + 0.5) * z2, on = i < st.done, me = i === st.done - 1 && !st.end; g.text("q" + i, x, y2, String(t), { size: 16, bold: true, c: me ? "g1" : "ink" }); g.box("a" + i, x, y2 + 32, z2 - 8, 32, { t: on ? String(ans[i]) : "", size: 17, bold: true, c: on ? "g2" : "line", fill: on ? "tint" : "pane", on: me, r: 5 }); }); g.text("floor", 0, y2 + 56, "");
  },
};
