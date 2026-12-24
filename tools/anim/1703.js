const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1703, Minimum Adjacent Swaps for K Consecutive Ones. Subtracting its order from every one's place turns the job into meeting at a median, tried for each window of k ones. Viewers play, pause, step or scrub, switch language, change speed and try random rows. It reads like a sliding window visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 0, 0, 1, 0, 1, 0, 0, 1], 3] },
    lc: { name: ["Gom tám ô", "Eight cells"], input: [[1, 0, 0, 0, 0, 0, 1, 1], 3] },
    near: { name: ["Có cặp sẵn", "A pair already there"], input: [[1, 1, 0, 1], 2] },
  },
  random() { const R = (a) => Math.floor(Math.random() * a); let a; do a = Array.from({ length: 7 + R(3) }, () => +(Math.random() < 0.5)); while (a.filter(Boolean).length < 2); const t = Math.min(6, a.filter(Boolean).length); return [a, 2 + R(t - 1)]; },
  code: [
    ["q = [vị trí − thứ tự của từng số 1]", "q = [place − order of every one]"],
    ["for mỗi k số 1 liên tiếp:", "for each k ones in a row:"],
    ["    x = q ở giữa          # trung vị", "    x = the middle q      # the median"],
    ["    phi = tổng |q − x|    # nhờ tổng cộng dồn", "    cost = sum of |q − x| # by prefix sums"],
    ["return phi nhỏ nhất", "return the smallest cost"],
  ],

  record([A, k]) {
    const P = []; A.forEach((v, i) => v && P.push(i)); const Q = P.map((p, i) => p - i), m = P.length, small = A.length <= 10 && m <= 7, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), pre = [0]; Q.forEach((q) => pre.push(pre.at(-1) + q));
    let best = Infinity, bi = -1; const log = []; for (let i = 0; i + k <= m; i++) { const mid = i + (k >> 1), x = Q[mid], c = x * (mid - i) - (pre[mid] - pre[i]) + (pre[i + k] - pre[mid + 1]) - x * (i + k - 1 - mid), up = c < best; if (up) { best = c; bi = i; } if (small) log.push({ i, mid, x, c, up }); }
    if (A.length <= 10) { let z = Infinity; for (let i = 0; i + k <= m; i++) for (let s = 0; s + k <= A.length; s++) { let c = 0; for (let j = 0; j < k; j++) c += Math.abs(P[i + j] - s - j); z = Math.min(z, c); } if (z !== best) throw new Error(`trying every landing place gives ${z}, not ${best}`); }
    const sw = (c) => `${c} ${c === 1 ? "swap" : "swaps"}`, S = small ? { on: true } : {};
    push(0, ["Gom k số 1 đứng cạnh nhau", "Bring k ones side by side"], [`Mỗi lượt đổi chỗ <b>hai ô kề nhau</b>. Cần ít nhất mấy lượt để có <b>${k} số 1 liền nhau</b>?`, `One move swaps <b>two neighbouring cells</b>. How few moves give <b>${k} ones in a row</b>?`], S);
    push(1, ["Chọn chỗ gom?", "Where should they meet?"], ["Với mỗi nhóm số 1 lại phải thử <b>mọi chỗ gom</b>. 100\u00a0000 ô thì quá nhiều. Các số 1 còn không được đứng chung một ô.", "For each group of ones we would try <b>every meeting place</b>. With 100,000 cells that is too many. And two ones cannot share a cell."], S);
    push(2, ["Trừ đi thứ tự", "Subtract the order"], ["Số 1 thứ i phải về ô x + i. Lấy <b>q = vị trí − i</b> thì mọi số 1 cùng về <b>một điểm x</b>. Tổng đường đi nhỏ nhất khi x là <b>trung vị</b>.", "The one numbered i must land on cell x + i. With <b>q = place − i</b>, all of them walk to <b>one point x</b>. The total is least when x is the <b>median</b>."], { ...S, ...(small ? { q: true } : {}), lines: [0] });
    if (small) log.forEach((e) => { const w = Q.slice(e.i, e.i + k).map((q) => Math.abs(q - e.x)); push(2, [`Số 1 thứ ${e.i} tới ${e.i + k - 1}`, `Ones ${e.i} to ${e.i + k - 1}`], [`Trung vị của q là <b>${e.x}</b>, nên gom vào ô ${e.x + e.i} tới ${e.x + e.i + k - 1}: <b>${e.c} lượt</b>${e.up ? ", ít nhất tới giờ" : ""}.`, `The median q is <b>${e.x}</b>, so they meet on cells ${e.x + e.i} to ${e.x + e.i + k - 1}: <b>${sw(e.c)}</b>${e.up ? ", the fewest so far" : ""}.`], { on: true, q: true, w: [e.i, e.mid, e.x], calc: k > 1 ? [{ t: `${w.join(" + ")} = ${e.c}`, c: e.up ? "g2" : "g1" }] : [], lines: [1, 2, 3] }); });
    else push(2, ["Trượt cửa sổ k số 1", "Slide a window of k ones"], ["Mỗi cửa sổ lấy q ở giữa, rồi tính tổng khoảng cách bằng <b>tổng cộng dồn</b>.", "Every window takes its middle q and gets the total distance from <b>prefix sums</b>."], { lines: [1, 2, 3] });
    const E = small ? { on: true, q: true, w: [bi, bi + (k >> 1), Q[bi + (k >> 1)]], end: true } : {}; push(3, [`Kết quả: ${best}`, `Result: ${best}`], best ? [`Cần ít nhất <b>${best} lượt</b> đổi chỗ.`, `At least <b>${sw(best)}</b> ${best === 1 ? "is" : "are"} needed.`] : [`Đã có sẵn ${k} số 1 liền nhau: <b>0 lượt</b>.`, `${k} ones already stand together: <b>0 swaps</b>.`], { ...E, lines: [4] });
    push(3, ["Chi phí", "Cost"], ["Một lần tính q và tổng cộng dồn, rồi mỗi cửa sổ vài phép tính: <b>O(n)</b>.", "One pass for q and its prefix sums, then a few operations per window: <b>O(n)</b>."], E);
    push(3, ["Điều nên nhớ", "What to remember"], ["Phải đứng <b>cạnh nhau</b> chứ không trùng nhau? <b>Trừ đi thứ tự</b> để biến thành gặp nhau tại một điểm, rồi dùng trung vị.", "They must stand <b>side by side</b>, not on one spot? <b>Subtract the order</b> to make them meet at a point, then use the median."], E);
    return { answer: best, steps, A, P, Q, k, m, small };
  },

  draw(st, g, { A, P, Q, k, m, small }) {
    const { W } = g, side = W > 640, n = A.length; if (!small) { g.text("big", W / 2, 60, [`${n} ô, ${m} số 1`, `${n} cells, ${m} ones`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const u = Math.min(52, (W - 4) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * u, w = st.w, inW = (j) => w && j >= w[0] && j < w[0] + k, col = st.end ? "g2" : "g0"; A.forEach((v, i) => { const j = P.indexOf(i), on = v && inW(j); g.text("i" + i, X(i), 10, String(i), { size: 14 }); g.box("a" + i, X(i), 38, u - 5, 34, { t: String(v), size: 18, bold: !!v, c: on ? (j === w[1] ? "g1" : col) : v ? "ink" : "soft", fill: on ? "tint" : "pane", dim: !v, r: 5 }); });
    if (w) for (let j = w[0]; j < w[0] + k; j++) { const to = w[2] + j, c = j === w[1] ? "g1" : col; g.line("m" + j, X(P[j]), 57, X(to), 96, { c, w: 3, arrow: true }); g.box("t" + j, X(to), 116, u - 5, 34, { t: "1", size: 18, bold: true, c, fill: "tint", on: st.end, r: 5 }); }
    if (st.q) { const lab = side ? 90 : 62, v = Math.min(60, (W - lab - 4) / m), x0 = W / 2 + lab / 2 - (m * v) / 2, Y = (j) => x0 + (j + 0.5) * v; [["thứ tự", "order"], ["vị trí", "place"], "q"].forEach((t, r) => { const y = 164 + r * 34; g.text("l" + r, x0 - 8, y, t, { size: 14, a: "end", c: r === 2 ? "g2" : "soft" }); for (let j = 0; j < m; j++) { const on = inW(j), md = w && j === w[1]; g.box(`q${r}-${j}`, Y(j), y, v - 6, 29, { t: String([j, P[j], Q[j]][r]), size: 16, bold: r === 2, c: md ? "g1" : on ? col : "soft", fill: on ? "tint" : "pane", on: r === 2 && md, dim: !!w && !on, r: 5 }); } }); }
    g.text("floor", 0, 256, "");
  },
};
