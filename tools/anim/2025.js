const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2025, Maximum Number of Ways to Partition an Array. Every cut carries the gap between its two sides, and changing one number moves the gaps left and right of it by opposite amounts. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a prefix sum gap counting visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, -1, -1, 2, -2, 3], 0] },
    lc: { name: ["Ba số", "Three numbers"], input: [[2, -1, 2], 3] },
    same: { name: ["Không cần đổi", "No change needed"], input: [[0, 0, 0, 0], 1] },
  },
  random() { const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), n = R(3, 6); return [Array.from({ length: n }, () => R(-2, 4)), R(-3, 5)]; },
  code: [
    ["lệch[p] = tổng bên trái − tổng bên phải của chỗ cắt p", "gap[p] = left sum − right sum at cut p"],
    ["tốt nhất = số chỗ cắt có lệch 0", "best = number of cuts with gap 0"],
    ["với mỗi j, thử đổi nums[j] thành k:", "for each j, try changing nums[j] to k:"],
    ["    d = k − nums[j]", "    d = k − nums[j]"],
    ["    a = số chỗ cắt trước j có lệch = d", "    a = cuts before j with gap = d"],
    ["    b = số chỗ cắt sau j có lệch = −d", "    b = cuts after j with gap = −d"],
    ["    tốt nhất = max(tốt nhất, a + b)", "    best = max(best, a + b)"],
  ],

  record([A, k]) {
    const n = A.length, tot = A.reduce((a, b) => a + b, 0), gap = []; let r = 0; for (let p = 1; p < n; p++) { r += A[p - 1]; gap.push(2 * r - tot); } const z0 = gap.filter((x) => x === 0).length, small = n <= 7 && Math.max(...A.map(Math.abs), Math.abs(k)) < 100; let best = z0, bj = -1; const aft = new Map(), bef = new Map(); gap.forEach((x) => aft.set(x, (aft.get(x) || 0) + 1)); const log = []; for (let j = 0; j < n; j++) { const d = k - A[j], a = bef.get(d) || 0, b = aft.get(-d) || 0, o = best; if (a + b > best) { best = a + b; bj = j; } if (small) log.push({ j, d, a, b, o, best }); if (j < n - 1) { aft.set(gap[j], aft.get(gap[j]) - 1); bef.set(gap[j], (bef.get(gap[j]) || 0) + 1); } }
    if (n <= 60) { const cnt = (B) => { const t = B.reduce((a, b) => a + b, 0); let q = 0, c = 0; for (let i = 0; i < n - 1; i++) { q += B[i]; if (q * 2 === t) c++; } return c; }; let m = cnt(A); for (let j = 0; j < n; j++) { const B = [...A]; B[j] = k; m = Math.max(m, cnt(B)); } if (m !== best) throw new Error("trying every change disagrees"); }
    const f = (x) => String(x).replace("-", "−"), steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), S = small ? { j: -1 } : {}, B = small ? { j: -1, gap: true } : {};
    push(0, ["Cắt mảng thành hai nửa bằng nhau", "Cut the array into equal halves"], [`Đếm số chỗ cắt mà <b>tổng bên trái bằng tổng bên phải</b>. Trước khi đếm, được đổi <b>nhiều nhất một số</b> thành <b>${f(k)}</b>. Nhiều nhất được mấy chỗ cắt?`, `Count the cuts where the <b>left sum equals the right sum</b>. First you may change <b>at most one number</b> to <b>${f(k)}</b>. What is the largest count?`], S);
    push(1, ["Đổi từng số rồi đếm lại?", "Change each one and recount?"], ["Mỗi lần đổi lại cộng lại cả mảng: 100\u00a0000 số thành <b>10 tỉ bước</b>.", "Every change means summing the array again: 100,000 numbers give <b>10 billion steps</b>."], S);
    push(2, ["Độ lệch ở mỗi chỗ cắt", "The gap at each cut"], [`Ghi <b>trái trừ phải</b> tại mỗi chỗ cắt. Lệch 0 là cắt được: hiện có <b>${z0} chỗ</b>.`, `Write <b>left minus right</b> at each cut. A gap of 0 is a valid cut: there ${z0 === 1 ? "is" : "are"} <b>${z0}</b> now.`], { ...B, lines: [0, 1] });
    push(2, ["Đổi một số thì sao?", "What does a change do?"], ["Tăng nums[j] thêm d. Chỗ cắt <b>trước j</b>: số này ở bên phải, lệch <b>giảm d</b>. Chỗ cắt <b>sau j</b>: số này ở bên trái, lệch <b>tăng d</b>.", "Raise nums[j] by d. At cuts <b>before j</b> it sits on the right, so the gap <b>drops by d</b>. At cuts <b>after j</b> it sits on the left, so the gap <b>grows by d</b>."], { ...B, lines: [2, 3, 4, 5] });
    if (small) log.forEach((l) => push(2, [`Đổi ${f(A[l.j])} thành ${f(k)}`, `Change ${f(A[l.j])} to ${f(k)}`], [`d = ${f(l.d)}. ${l.j ? `Trước nó cần lệch ${f(l.d)}: <b>${l.a} chỗ</b>. ` : ""}${l.j < n - 1 ? `Sau nó cần lệch ${f(-l.d || 0)}: <b>${l.b} chỗ</b>.` : ""}`, `d = ${f(l.d)}. ${l.j ? `Cuts before it need gap ${f(l.d)}: <b>${l.a}</b>. ` : ""}${l.j < n - 1 ? `Cuts after it need gap ${f(-l.d || 0)}: <b>${l.b}</b>.` : ""}`], { j: l.j, d: l.d, gap: true, calc: [l.best > l.o ? { t: [`tốt nhất: ${l.o} → ${l.best}`, `best: ${l.o} → ${l.best}`], c: "g2" } : { t: [`tốt nhất vẫn là ${l.best}`, `best stays ${l.best}`], c: "g0" }], lines: [3, 4, 5, 6] }));
    else push(2, ["Hai bảng đếm", "Two tables of counts"], ["Giữ số lần xuất hiện của mỗi độ lệch <b>trước j</b> và <b>sau j</b>. Đi qua j thì chuyển một chỗ cắt từ bảng sau sang bảng trước.", "Keep how often each gap occurs <b>before j</b> and <b>after j</b>. Passing j moves one cut from the second table to the first."], { lines: [2, 3, 4, 5, 6] });
    const F = small ? { j: bj, d: bj < 0 ? 0 : k - A[bj], gap: true, end: true } : {}; push(3, [`Kết quả: ${best} chỗ cắt`, `Result: ${best} ${best === 1 ? "cut" : "cuts"}`], bj < 0 ? ["<b>Để nguyên mảng</b> là không thua cách đổi nào.", "<b>Leaving the array alone</b> is as good as any change."] : [`Tốt nhất là đổi ${f(A[bj])} ở vị trí thứ ${bj + 1} <b>thành ${f(k)}</b>.`, `The best is to turn ${f(A[bj])} at position ${bj + 1} <b>into ${f(k)}</b>.`], { ...F, lines: [6] });
    push(3, ["Chi phí", "Cost"], ["Mỗi số chỉ cần <b>tra hai bảng đếm</b>: một lượt đi qua mảng.", "Each number takes <b>two table look-ups</b>: one pass over the array."], F);
    push(3, ["Điều nên nhớ", "What to remember"], ["Một thay đổi làm <b>cả đoạn dịch cùng một lượng</b>? Đừng tính lại, hãy hỏi trước đó có bao nhiêu giá trị <b>sẽ thành số cần tìm</b>.", "When a change <b>shifts a whole stretch equally</b>, do not recompute: ask how many old values <b>would become the target</b>."], F);
    return { answer: best, steps, A, k, gap, n, small };
  },

  draw(st, g, { A, k, gap, n, small }) {
    const { W } = g; if (!small) { g.text("big", W / 2, 60, [`mảng có ${n} số`, `an array of ${n} ${n === 1 ? "number" : "numbers"}`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const u = Math.min(84, (W - 6) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * u, f = (x) => String(x).replace("-", "−"), y = 64, c = st.j >= 0; g.text("kk", W / 2, 14, [`được đổi một số thành ${f(k)}`, `one number may become ${f(k)}`], { size: 14 }); A.forEach((v, i) => { const me = i === st.j; g.box("a" + i, X(i), y, u - 16, 42, { t: f(me ? k : v), size: 20, bold: true, c: me ? "g1" : "g0", fill: me ? "tint" : "pane", on: me, r: 6 }); });
    if (st.gap) { g.text("cg", W / 2, y + 58, c ? ["lệch sau khi đổi", "gaps after the change"] : ["lệch = trái trừ phải", "gap = left minus right"], { size: 14 }); gap.forEach((q, p) => { const v = c ? (p < st.j ? q - st.d : q + st.d) : q, ok = v === 0, x = (X(p) + X(p + 1)) / 2; g.line("cut" + p, x, y - 24, x, y + 26, { c: ok ? "g2" : "line", w: ok ? 4 : 2, dash: !ok }); g.box("g" + p, x, y + 92, Math.min(46, u - 8), 34, { t: f(v), size: 18, bold: true, c: ok ? "g2" : "soft", fill: ok ? "tint" : "pane", on: ok, r: 6 }); g.text("o" + p, x, y + 126, c ? [`cũ ${f(q)}`, `was ${f(q)}`] : "", { size: 13, c: "soft" }); }); } else for (let p = 0; p < n - 1; p++) { const x = (X(p) + X(p + 1)) / 2; g.line("cut" + p, x, y - 24, x, y + 26, { c: "line", w: 2, dash: true }); } g.text("floor", 0, y + 142, "");
  },
};
