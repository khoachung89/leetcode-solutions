const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2398, Maximum Number of Robots Within Budget. A window of neighbouring robots grows on the right and shrinks on the left, while a deque keeps the largest charge cost. Viewers play, pause, step or scrub, switch language, change speed and try random robots. It reads like a sliding window and monotonic deque visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 6, 1, 3, 4], [2, 1, 3, 4, 5], 25] },
    none: { name: ["Không chạy nổi con nào", "Not even one"], input: [[11, 12, 19], [10, 8, 7], 19] },
    all: { name: ["Đủ tiền cho tất cả", "Enough for all"], input: [[1, 1, 1, 1], [1, 1, 1, 1], 20] },
  },
  random() { const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), n = R(5, 7); return [Array.from({ length: n }, () => R(1, 9)), Array.from({ length: n }, () => R(1, 5)), R(14, 34)]; },
  code: [
    ["trái = tổng = tốt nhất = 0;  hàng đợi rỗng", "left = sum = best = 0;  empty deque"],
    ["với mỗi đầu phải:", "for each right end:"],
    ["    bỏ các phí sạc ≤ phí mới ở đuôi hàng đợi", "    drop tail charges ≤ the new one"],
    ["    thêm phí mới;  tổng += phí chạy", "    add the new one;  sum += running cost"],
    ["    khi sạc lớn nhất + dài · tổng > ngân sách:", "    while max charge + length · sum > budget:"],
    ["        bỏ robot bên trái", "        drop the leftmost robot"],
    ["    tốt nhất = max(tốt nhất, dài)", "    best = max(best, length)"],
  ],

  record([C, R, B]) {
    const n = C.length, small = n <= 8 && B < 1000 && [...C, ...R].every((x) => x < 100), log = [], dq = []; let h = 0, l = 0, s = 0, best = 0, bw = null; for (let r = 0; r < n; r++) { while (dq.length > h && C[dq.at(-1)] <= C[r]) dq.pop(); dq.push(r); s += R[r]; const f0 = { m: C[dq[h]], L: r - l + 1, s }, ol = l; while (dq.length > h && C[dq[h]] + (r - l + 1) * s > B) { if (dq[h] === l) h++; s -= R[l]; l++; } const o = best; if (r - l + 1 > best) { best = r - l + 1; bw = [l, r]; } if (small) log.push({ r, l, ol, f0, s, m: dq.length > h ? C[dq[h]] : 0, w: r - l + 1, dq: dq.slice(h), best, up: best > o }); }
    if (n <= 60) { let z = 0; for (let i = 0; i < n; i++) { let m = 0, t = 0; for (let j = i; j < n; j++) { m = Math.max(m, C[j]); t += R[j]; if (m + (j - i + 1) * t <= B) z = Math.max(z, j - i + 1); } } if (z !== best) throw new Error("checking every window disagrees"); }
    const steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), f = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, "\u00a0"), e = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, ","), rb = (k) => `${e(k)} ${k === 1 ? "robot" : "robots"}`;
    push(0, ["Chạy nhiều robot nhất", "Run as many robots as possible"], [`Chọn một dãy robot <b>đứng liền nhau</b>. Tiền = <b>phí sạc lớn nhất + số robot × tổng phí chạy</b>, không quá ${f(B)}. Nhiều nhất mấy con?`, `Pick robots <b>standing side by side</b>. The bill is <b>largest charge + count × total running cost</b>, at most ${e(B)}. How many can you run?`], {});
    push(1, ["Thử mọi dãy?", "Try every run?"], ["Có n² dãy, mỗi dãy lại phải tìm <b>phí sạc lớn nhất</b>. Trượt cửa sổ thì tổng dễ sửa, nhưng <b>bỏ số lớn nhất đi</b> thì lấy số nào thay?", "There are n² runs, each needing its <b>largest charge</b>. Sliding a window updates the sum easily, but when <b>the largest leaves</b>, who is next?"], {});
    push(2, ["Hàng đợi giữ ứng viên lớn nhất", "A deque of candidates"], ["Robot đến sau mà phí sạc <b>lớn hơn hoặc bằng</b> thì các robot nhỏ trước nó <b>không bao giờ</b> là lớn nhất nữa: bỏ. Đầu hàng đợi luôn là <b>lớn nhất</b>.", "Once a later robot has an <b>equal or larger</b> charge, smaller ones before it can <b>never</b> be the largest again: drop them. The front is always <b>the largest</b>."], { lines: [0, 2, 4] });
    if (small) log.forEach((x) => { const cut = x.l - x.ol, b0 = x.f0.m + x.f0.L * x.f0.s; push(2, [`Thêm robot ${x.r + 1}`, `Add robot ${x.r + 1}`], cut ? [`Tiền ${x.f0.m} + ${x.f0.L} × ${x.f0.s} = ${b0}, <b>quá ${B}</b>. Bỏ <b>${cut} con bên trái</b>` + (x.w ? `, còn ${x.w} con.` : ", không còn con nào."), `The bill ${x.f0.m} + ${x.f0.L} × ${x.f0.s} = ${b0} is <b>over ${B}</b>. Drop <b>${cut} on the left</b>` + (x.w ? `, leaving ${x.w}.` : ", leaving none.")] : x.up ? [`Vẫn đủ tiền. Kỷ lục mới: <b>${x.w} con</b>.`, `Still affordable. A new record: <b>${rb(x.w)}</b>.`] : [`Vẫn đủ tiền với <b>${x.w} con</b>.`, `Still affordable with <b>${rb(x.w)}</b>.`], { ...x, on: true, calc: x.w ? [{ t: `${x.m} + ${x.w} × ${x.s} = ${x.m + x.w * x.s} ≤ ${B}`, c: "g2" }] : undefined, lines: cut ? [1, 2, 3, 4, 5] : [1, 2, 3, 6] }); });
    else push(2, ["Trượt cửa sổ", "Slide the window"], ["Đầu trái và hàng đợi <b>chỉ đi tới</b>, không quay lại.", "The left end and the deque <b>only move forward</b>."], { lines: [1, 2, 3, 4, 5, 6] });
    const F = small ? { best, bw, end: true } : {}; push(3, [`Kết quả: ${f(best)}`, `Result: ${e(best)}`], best ? small ? [`Robot <b>${bw[0] + 1}${bw[1] > bw[0] ? ` tới ${bw[1] + 1}` : ""}</b>.`, `${bw[1] > bw[0] ? "Robots" : "Robot"} <b>${bw[0] + 1}${bw[1] > bw[0] ? ` to ${bw[1] + 1}` : ""}</b>.`] : [`Chạy được <b>${f(best)} robot</b> liền nhau.`, `<b>${rb(best)}</b> side by side can run.`] : ["Một con thôi cũng <b>quá ngân sách</b>.", "Even a single one is <b>over budget</b>."], F);
    push(3, ["Chi phí", "Cost"], ["Mỗi robot vào và ra hàng đợi <b>nhiều nhất một lần</b>: O(n).", "Each robot enters and leaves the deque <b>at most once</b>: O(n)."], F);
    push(3, ["Điều nên nhớ", "What to remember"], ["Cửa sổ trượt mà cần <b>số lớn nhất</b>: giữ hàng đợi <b>giảm dần</b>, đầu hàng là đáp án.", "A sliding window that needs its <b>maximum</b>: keep a <b>decreasing</b> deque and read the front."], F);
    return { answer: best, steps, C, R, B, n, small };
  },

  draw(st, g, { C, R, B, n, small }) {
    const { W } = g; if (!small) { g.text("big", W / 2, 60, [`${n} robot`, `${n} ${n === 1 ? "robot" : "robots"}`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const lab = 64, u = Math.min(72, (W - lab - 6) / n), x0 = W / 2 - (lab + n * u) / 2 + lab, X = (i) => x0 + (i + 0.5) * u, on = st.on, w = on ? (st.w ? [st.l, st.r] : null) : st.bw; if (w) { const a = X(w[0]) - u / 2 + 1, b = X(w[1]) + u / 2 - 1; g.box("w", (a + b) / 2, 66, b - a, 104, { c: "g2", fill: "none", r: 9, layer: 0 }); } for (let i = 0; i < n; i++) { const q = w && i >= w[0] && i <= w[1], out = on && i < st.l, cut = on && i >= st.ol && i < st.l, fut = on && i > st.r, mx = on && st.dq?.[0] === i; g.box("c" + i, X(i), 42, u - 12, 38, { t: String(C[i]), size: 18, bold: true, c: mx ? "g1" : cut ? "red" : out ? "line" : "g0", fill: q ? "tint" : fut || out ? "pane" : st.end ? "pane" : "tint", on: mx, dash: cut, dim: out && !cut, r: 6 }); g.box("r" + i, X(i), 90, u - 12, 38, { t: String(R[i]), size: 18, bold: true, c: cut ? "red" : out ? "line" : "g3", fill: q ? "tint" : fut || out ? "pane" : st.end ? "pane" : "tint", dash: cut, dim: out && !cut, r: 6 }); }
    g.text("lc", x0 - 8, 42, ["phí sạc", "charge"], { size: 14, a: "end", c: "g0" }); g.text("lr", x0 - 8, 90, ["phí chạy", "running"], { size: 14, a: "end", c: "g3" }); if (on) { g.text("ld", W / 2, 142, ["hàng đợi phí sạc, đầu là lớn nhất", "deque of charges, largest first"], { size: 14, c: "g1" }); st.dq.forEach((i, j) => g.box("d" + i, W / 2 + (j - (st.dq.length - 1) / 2) * 54, 172, 44, 36, { t: String(C[i]), size: 17, bold: true, c: "g1", fill: j ? "pane" : "tint", on: !j, r: 6 })); } g.text("b", W / 2, on ? 212 : 146, st.best !== undefined ? [`nhiều nhất: ${st.best}`, `most so far: ${st.best}`] : [`ngân sách: ${B}`, `budget: ${B}`], { size: 17, bold: true, c: "g2" }); g.text("floor", 0, 230, "");
  },
};
