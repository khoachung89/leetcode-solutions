const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1964, Find the Longest Valid Obstacle Course at Each Position. For every length the lowest possible last height is kept, and a binary search finds where each obstacle fits. Viewers play, pause, step or scrub, switch language, change speed and try random obstacles. It reads like a longest non decreasing subsequence visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 1, 5, 6, 4, 2]] },
    lc: { name: ["Có số bằng nhau", "Equal heights"], input: [[1, 3, 2, 2, 3, 1]] },
    down: { name: ["Thấp dần", "Going down"], input: [[5, 4, 3, 2, 1]] },
  },
  random() { return [Array.from({ length: 5 + Math.floor(Math.random() * 4) }, () => 1 + Math.floor(Math.random() * 8))]; },
  code: [
    ["cuối = []   # cuối[L]: chiều cao cuối thấp nhất, dài L", "tails = []   # tails[L]: lowest last height, length L"],
    ["với mỗi chướng ngại cao h:", "for each obstacle of height h:"],
    ["    p = chỗ đầu tiên có cuối[p] > h  (nhị phân)", "    p = first place with tails[p] > h  (binary search)"],
    ["    đặt h vào cuối[p], không có chỗ thì thêm mới", "    put h at tails[p], or append it"],
    ["    đáp án = p, tính từ 1", "    answer = p, counting from 1"],
    ["return mọi đáp án", "return all answers"],
  ],

  record([A]) {
    const n = A.length, small = n <= 9 && Math.max(...A) < 100, T = [], ans = [], log = []; for (const h of A) { let lo = 0, hi = T.length; while (lo < hi) { const m = (lo + hi) >> 1; if (T[m] > h) hi = m; else lo = m + 1; } const o = lo < T.length ? T[lo] : null; T[lo] = h; ans.push(lo + 1); if (small) log.push({ p: lo, o, h, T: [...T] }); }
    if (n <= 1000) { const d = []; for (let i = 0; i < n; i++) { let b = 1; for (let j = 0; j < i; j++) if (A[j] <= A[i] && d[j] + 1 > b) b = d[j] + 1; d.push(b); if (b !== ans[i]) throw new Error("the slow table disagrees"); } }
    const steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), S = small ? { u: 0, T: [] } : {};
    push(0, ["Đường chạy dài nhất kết thúc ở đây", "Longest course ending here"], ["Với <b>mỗi vị trí</b>, chọn vài chướng ngại từ đầu tới đó, <b>phải có chính nó</b>, giữ thứ tự, sao cho cái sau <b>không thấp hơn</b> cái trước. Nhiều nhất được mấy cái?", "For <b>each position</b>, pick obstacles from the start up to it, <b>itself included</b>, in order, each <b>no lower</b> than the one before. How many at most?"], S);
    push(1, ["Nhìn lại mọi cái trước?", "Look back at all of them?"], ["Mỗi vị trí xem hết các vị trí trước thì với 100\u00a0000 chướng ngại là <b>5 tỉ lần so</b>.", "Looking back at all earlier ones, 100,000 obstacles take <b>5 billion comparisons</b>."], S);
    push(2, ["Cùng độ dài, cuối thấp thì tốt hơn", "Same length, lower end is better"], ["Với mỗi độ dài, chỉ nhớ <b>chiều cao cuối thấp nhất</b> đạt được: cuối càng thấp càng dễ nối tiếp. Dãy này luôn <b>không giảm</b>, nên tìm nhị phân được.", "For each length remember only the <b>lowest possible last height</b>: a low end is easier to extend. This row never <b>decreases</b>, so binary search works."], { ...S, lines: [0] });
    if (small) log.forEach((l, i) => push(2, [`Chướng ngại cao ${l.h}`, `Obstacle of height ${l.h}`], l.o === null ? (l.p ? [`Không số nào lớn hơn ${l.h}, nên nối được vào đường <b>dài nhất</b>: dài ${l.p + 1}.`, `Nothing is above ${l.h}, so it extends the <b>longest</b> course: length ${l.p + 1}.`] : [`Chưa có gì: đường <b>dài 1</b>.`, `Nothing yet: a course of <b>length 1</b>.`]) : [`Số đầu tiên lớn hơn ${l.h} là ${l.o}, ở độ dài ${l.p + 1}. ${l.p ? `Nối sau đường dài ${l.p}, được <b>dài ${l.p + 1}</b>` : "Không nối được vào đâu, <b>dài 1</b>"}, với cuối thấp hơn.`, `The first number above ${l.h} is ${l.o}, at length ${l.p + 1}. ${l.p ? `It follows a course of ${l.p}, giving <b>length ${l.p + 1}</b>` : "It follows nothing: <b>length 1</b>"}, with a lower end.`], { u: i + 1, i, T: l.T, p: l.p, calc: l.o === null ? undefined : [{ t: `${l.o} → ${l.h}`, c: "g1" }], lines: [1, 2, 3, 4] }));
    else push(2, ["Từng chướng ngại một", "One obstacle at a time"], ["Tìm <b>số đầu tiên lớn hơn h</b> rồi thay bằng h. Vị trí đó chính là độ dài.", "Find the <b>first number above h</b> and replace it by h. That place is the length."], { lines: [1, 2, 3, 4] });
    const F = small ? { u: n, T: [...T], end: true } : {}; push(3, ["Kết quả", "Result"], n <= 10 ? [`Từ trái sang: <b>${ans.join(", ")}</b>.`, `From left to right: <b>${ans.join(", ")}</b>.`] : [`Đã có đáp án cho <b>${n} vị trí</b>.`, `All <b>${n} positions</b> are answered.`], { ...F, lines: [5] });
    push(3, ["Chi phí", "Cost"], ["Mỗi chướng ngại một lần tìm nhị phân: <b>n log n</b>.", "One binary search per obstacle: <b>n log n</b>."], F);
    push(3, ["Điều nên nhớ", "What to remember"], ["Dãy con <b>không giảm</b> thì tìm số đầu tiên <b>lớn hơn</b> h. Dãy con <b>tăng hẳn</b> thì tìm số đầu tiên <b>lớn hơn hoặc bằng</b>.", "For a <b>non-decreasing</b> subsequence look for the first number <b>above</b> h. For a <b>strictly increasing</b> one, the first <b>at or above</b> it."], F);
    return { answer: ans, steps, A, ans, n, small };
  },

  draw(st, g, { A, ans, n, small }) {
    const { W } = g, side = W > 640; if (!small) { g.text("big", W / 2, 60, [`${n} chướng ngại`, `${n} obstacles`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const lab = side ? 110 : 62, u = Math.min(58, (W - lab - 4) / n), x0 = W / 2 - (lab + n * u) / 2 + lab, X = (i) => x0 + (i + 0.5) * u, mx = Math.max(...A), by = 104; g.text("lh", x0 - 8, by - 16, ["cao", "height"], { size: 14, a: "end" }); A.forEach((h, i) => { const hh = 26 + (h / mx) * 66, me = i === st.i && !st.end; g.box("b" + i, X(i), by - hh / 2, u - 7, hh, { t: String(h), size: 17, bold: true, c: me ? "g1" : "g0", fill: me ? "tint" : "pane", on: me, dim: !st.end && st.u > 0 && i >= st.u, r: 6 }); }); g.text("la", x0 - 8, by + 24, ["đáp án", "answer"], { size: 14, a: "end" }); for (let i = 0; i < n; i++) { const d = i < st.u, me = i === st.i && !st.end; g.box("c" + i, X(i), by + 24, u - 7, 30, { t: d ? String(ans[i]) : "", size: 16, bold: true, c: !d ? "line" : me || st.end ? "g2" : "g0", fill: d && (me || st.end) ? "tint" : "pane", on: me, dim: !d, r: 5 }); }
    const y = by + 100; g.text("cap", W / 2, y - 34, ["chiều cao cuối thấp nhất, theo độ dài", "lowest last height, by length"], { size: 14 }); g.text("lt", x0 - 8, y, ["cuối", "end"], { size: 14, a: "end" }); g.text("ll", x0 - 8, y + 32, ["dài", "length"], { size: 14, a: "end" }); for (let i = 0; i < n; i++) { const d = i < st.T.length, me = i === st.p && !st.end; g.box("t" + i, X(i), y, u - 7, 36, { t: d ? String(st.T[i]) : "", size: 18, bold: true, c: !d ? "line" : me ? "g1" : "g3", fill: d ? "tint" : "pane", on: me, dim: !d, r: 6 }); g.text("n" + i, X(i), y + 32, String(i + 1), { size: 14, bold: me, c: me ? "g1" : "soft" }); } g.text("floor", 0, y + 48, "");
  },
};
