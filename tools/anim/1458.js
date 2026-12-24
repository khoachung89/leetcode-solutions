const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1458, Max Dot Product of Two Subsequences. A grid compares pairing the last two numbers with skipping either one. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a longest common subsequence visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 1, -2, 5], [3, 0, -6]] },
    neg: { name: ["Chỉ có tích âm", "Only negative products"], input: [[-1, -2], [3, 2]] },
    pos: { name: ["Hai số âm nhân nhau", "Two negatives"], input: [[3, -2], [2, -6, 7]] },
  },
  random() { const f = (n) => Array.from({ length: n }, () => Math.floor(Math.random() * 13) - 6); return [f(3 + Math.floor(Math.random() * 2)), f(3)]; },
  code: [
    ["prev = [-inf] * (m + 1)      # chưa có cặp nào", "prev = [-inf] * (m + 1)      # no pair yet"],
    "for a in nums1:",
    "    for j in range(1, m + 1):",
    "        cur[j] = max(",
    ["            a * nums2[j-1] + max(prev[j-1], 0),   # ghép", "            a * nums2[j-1] + max(prev[j-1], 0),   # pair"],
    ["            prev[j],                              # bỏ a", "            prev[j],                              # skip a"],
    ["            cur[j-1])                             # bỏ nums2[j-1]", "            cur[j-1])                             # skip nums2[j-1]"],
    "return prev[m]",
  ],

  record([A, B]) {
    const n = A.length, m = B.length, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), s = (x) => (x === -Infinity ? "−∞" : x < 0 ? "−" + -x : String(x + 0)), small = n <= 4 && m <= 4, dp = Array.from({ length: n + 1 }, () => Array(m + 1).fill(-Infinity)), way = Array.from({ length: n + 1 }, () => Array(m + 1).fill(null)), dot = (x, y) => `${s(x)} × ${y < 0 ? `(${s(y)})` : s(y)}`;
    for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) { const p = A[i - 1] * B[j - 1] + 0, q = dp[i - 1][j - 1], c = [p + Math.max(q, 0), dp[i - 1][j], dp[i][j - 1]], v = Math.max(...c); dp[i][j] = v; way[i][j] = c[0] === v ? (q > 0 ? "D" : "N") : c[1] === v ? "U" : "L"; }
    const ans = dp[n][m] + 0; if (n <= 7 && m <= 7) { let z = -Infinity; const go = (i, j, t, k) => { if (k) z = Math.max(z, t); for (let a = i; a < n; a++) for (let b = j; b < m; b++) go(a + 1, b + 1, t + A[a] * B[b], k + 1); }; go(0, 0, 0, 0); if (z !== ans) throw new Error(`trying every pairing gives ${z}, not ${ans}`); }
    const pairs = [], path = []; let i = n, j = m; while (i && j && way[i][j]) { path.push([i, j]); const w = way[i][j]; if (w === "D" || w === "N") { pairs.unshift([i - 1, j - 1]); if (w === "N") break; i--; j--; } else if (w === "U") i--; else j--; }

    push(0, ["Ghép cặp để tổng tích lớn nhất", "Pair up for the largest total"], ["Chọn vài số ở hàng trên và <b>bấy nhiêu số</b> ở hàng dưới, giữ thứ tự, rồi nhân từng cặp và cộng lại. Phải chọn <b>ít nhất một cặp</b>. Tổng lớn nhất là bao nhiêu?", "Pick some numbers from the top and <b>as many</b> from the bottom, in order, then multiply the pairs and add up. Pick <b>at least one pair</b>. What is the largest total?"], {});
    push(1, ["Cẩn thận với số 0 ban đầu", "Beware of starting at 0"], ans < 0 ? ["Mọi tích đều âm. Nếu coi “chưa chọn gì” là 0 thì máy sẽ trả lời <b>0</b>, trong khi <b>bắt buộc phải chọn một cặp</b>.", "Every product is negative. Calling “nothing chosen” 0 would answer <b>0</b>, but <b>one pair is required</b>."] : ["Nếu coi “chưa chọn gì” là 0 thì khi <b>mọi tích đều âm</b> sẽ ra đáp án 0, sai luật. Nên “chưa có cặp nào” phải là <b>−∞</b>.", "If “nothing chosen” counts as 0, then with <b>only negative products</b> the answer would be 0, which breaks the rule. So “no pair yet” must be <b>−∞</b>."], {});
    push(2, ["Bảng theo hai đoạn đầu", "A table over two prefixes"], ["Mỗi ô: tổng lớn nhất khi chỉ dùng <b>các số tới hàng đó và tới cột đó</b>. Mép ngoài chưa có cặp nào: −∞.", "Each cell: the largest total using only <b>numbers up to that row and that column</b>. On the border there is no pair yet: −∞."], small ? { upto: [0, m], lines: [0] } : { lines: [0] });
    if (small) for (let a = 1; a <= n; a++) for (let b = 1; b <= m; b++) { const w = way[a][b], x = A[a - 1], y = B[b - 1], p = x * y + 0, q = dp[a - 1][b - 1], cand = p + Math.max(q, 0) + 0; push(2, [`${s(x)} với ${s(y)}: ${s(dp[a][b])}`, `${s(x)} with ${s(y)}: ${s(dp[a][b])}`], w === "D" ? [`Ghép hai số này <b>nối tiếp</b> tổng ${s(q)} ở ô chéo là tốt nhất.`, `Pairing them <b>on top of</b> the diagonal total ${s(q)} is best.`] : w === "N" ? (q === -Infinity ? ["Ghép hai số này, <b>cặp đầu tiên</b>, là tốt nhất.", "Pairing them as <b>the first pair</b> is best."] : [`Ô chéo là ${s(q)}, không có ích, nên <b>bắt đầu lại</b> từ cặp này.`, `The diagonal ${s(q)} does not help, so <b>start again</b> from this pair.`]) : w === "U" ? [`Ghép chỉ được ${s(cand)}. <b>Bỏ ${s(x)}</b>, lấy ô phía trên.`, `Pairing gives only ${s(cand)}. <b>Skip ${s(x)}</b> and copy the cell above.`] : [`Ghép chỉ được ${s(cand)}. <b>Bỏ ${s(y)}</b>, lấy ô bên trái.`, `Pairing gives only ${s(cand)}. <b>Skip ${s(y)}</b> and copy the cell on the left.`], { upto: [a, b], w, calc: [{ t: `${dot(x, y)}${q > 0 ? ` + ${s(q)}` : ""} = ${s(cand)}`, c: w === "D" || w === "N" ? "g2" : "g1" }], lines: [1, 2, 3, w === "U" ? 5 : w === "L" ? 6 : 4] }); }
    else push(2, ["Điền cả bảng", "Fill the table"], ["Mỗi ô chọn tốt nhất trong ba: ghép cặp, bỏ số trên, bỏ số dưới.", "Each cell takes the best of three: pair, skip the top number, skip the bottom one."], { lines: [1, 2, 3, 4, 5, 6] });
    const E = small ? { upto: [n, m], win: true } : {};
    push(3, [`Kết quả: ${s(ans)}`, `Result: ${s(ans)}`], small ? [`Ghép ${pairs.map(([x, y]) => dot(A[x], B[y])).join(" + ")} = <b>${s(ans)}</b>.`, `Take ${pairs.map(([x, y]) => dot(A[x], B[y])).join(" + ")} = <b>${s(ans)}</b>.`] : [`Tổng lớn nhất là <b>${s(ans)}</b>.`, `The largest total is <b>${s(ans)}</b>.`], { ...E, lines: [7] });
    push(3, ["Chi phí", "Cost"], ["Mỗi ô so ba lựa chọn: <b>n × m</b> bước. Chỉ cần nhớ hai hàng.", "Each cell compares three choices: <b>n × m</b> steps. Two rows are enough memory."], E);
    push(3, ["Điều nên nhớ", "What to remember"], ["Hai dãy, giữ thứ tự? Xét <b>hai phần tử cuối</b>: ghép chúng, hoặc bỏ một trong hai.", "Two sequences in order? Look at <b>the last two items</b>: pair them, or skip one of them."], E);
    return { answer: ans, steps, A, B, n, m, dp, s, small, pairs, path };
  },

  draw(st, g, { A, B, n, m, dp, s, small, pairs }) {
    const { W } = g, side = W > 640; if (!small) { g.text("big", W / 2, 60, [`${n} số và ${m} số`, `${n} numbers and ${m} numbers`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const u = Math.min(side ? 66 : 54, (W - 10) / 5); if (!st.upto) { const Xa = (i) => W / 2 + (i - (n - 1) / 2) * u, Xb = (j) => W / 2 + (j - (m - 1) / 2) * u; A.forEach((x, i) => g.box("ha" + i, Xa(i), 50, u - 8, 42, { t: s(x), size: 19, bold: true, c: "g0", fill: "tint", r: 7 })); B.forEach((x, j) => g.box("hb" + j, Xb(j), 140, u - 8, 42, { t: s(x), size: 19, bold: true, c: "g1", fill: "tint", r: 7 })); g.text("floor", 0, 262, ""); return; }
    const h = 44, cols = m + 2, L = (W - cols * u) / 2, X = (j) => L + (j + 1.5) * u, Y = (i) => 74 + i * h, [a, b] = st.upto, wp = st.win ? pairs : [];
    A.forEach((x, i) => { const on = (!st.win && a === i + 1) || wp.some((p) => p[0] === i); g.box("ha" + i, L + u * 0.5, Y(i + 1), u - 8, 36, { t: s(x), size: 18, bold: true, c: on ? "g0" : "soft", fill: on ? "tint" : "pane", on, r: 7 }); }); B.forEach((x, j) => { const on = (!st.win && a > 0 && b === j + 1) || wp.some((p) => p[1] === j); g.box("hb" + j, X(j + 1), 24, u - 8, 36, { t: s(x), size: 18, bold: true, c: on ? "g1" : "soft", fill: on ? "tint" : "pane", on, r: 7 }); });
    for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) { const kn = !i || !j || i < a || (i === a && j <= b), now = !st.win && a && i === a && j === b, src = !st.win && a && ((st.w === "D" && i === a - 1 && j === b - 1) || (st.w === "U" && i === a - 1 && j === b) || (st.w === "L" && i === a && j === b - 1)), fin = st.win && i === n && j === m, pw = wp.some((p) => p[0] + 1 === i && p[1] + 1 === j), c = now || fin ? "g2" : src || pw ? "g3" : "soft"; g.box(`c${i}-${j}`, X(j), Y(i), u - 6, h - 6, { t: kn ? s(dp[i][j]) : "", size: 17, bold: c !== "soft", c, fill: c === "soft" ? "pane" : "tint", on: now || fin, dim: kn && dp[i][j] === -Infinity, r: 5 }); }
    if (st.w && st.w !== "N") { const [fi, fj] = st.w === "D" ? [a - 1, b - 1] : st.w === "U" ? [a - 1, b] : [a, b - 1], dx = X(b) - X(fj), dy = Y(a) - Y(fi); g.line("ar", X(fj) + (dx ? (u - 6) / 2 - 4 : 0), Y(fi) + (dy ? 15 : 0), X(b) - (dx ? (u - 6) / 2 - 2 : 0), Y(a) - (dy ? 17 : 0), { c: "g3", w: 2.5, arrow: true, layer: 2 }); }
    g.text("floor", 0, Math.max(262, Y(n) + 28), "");
  },
};
