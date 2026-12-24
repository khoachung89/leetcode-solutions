const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1312, Minimum Insertion Steps to Make a String Palindrome. A table over all substrings compares the two ends: equal ends cost nothing, different ends cost one insertion. Viewers play, pause, step or scrub, switch language, change speed and try random strings. It reads like an interval dynamic programming visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["abcbd"] },
    already: { name: ["Đã đối xứng", "Already a palindrome"], input: ["level"] },
    diff: { name: ["Không chữ nào trùng", "All different"], input: ["code"] },
  },
  random() { const n = 4 + Math.floor(Math.random() * 3); return [Array.from({ length: n }, () => "abcd"[Math.floor(Math.random() * 4)]).join("")]; },
  code: [
    ["dp[i][j] = số chữ ít nhất cần chèn cho đoạn s[i..j]", "dp[i][j] = fewest insertions for the substring s[i..j]"],
    ["for i từ n-2 về 0:", "for i from n-2 down to 0:"],
    ["    for j từ i+1 đến n-1:", "    for j from i+1 to n-1:"],
    "        if s[i] == s[j]: dp[i][j] = dp[i+1][j-1]",
    "        else: dp[i][j] = 1 + min(dp[i+1][j], dp[i][j-1])",
    "return dp[0][n-1]",
  ],

  record([s]) {
    const n = s.length, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), pl = (x, one, many) => `${x} ${x === 1 ? one : many}`;
    const dp = Array.from({ length: n + 1 }, () => Array(n + 1).fill(0));
    for (let i = n - 2; i >= 0; i--) for (let j = i + 1; j < n; j++) dp[i][j] = s[i] === s[j] ? (i + 1 <= j - 1 ? dp[i + 1][j - 1] : 0) : 1 + Math.min(dp[i + 1][j], dp[i][j - 1]);
    const ans = n ? dp[0][n - 1] : 0;
    // longest palindromic subsequence found by trying every subset
    if (n <= 10) { let b = 0; for (let m = 0; m < 1 << n; m++) { const t = [...s].filter((_, i) => (m >> i) & 1); if (t.length > b && t.every((c, i) => c === t[t.length - 1 - i])) b = t.length; } if (n - b !== ans) throw new Error(`the longest palindrome inside leaves ${n - b}, not ${ans}`); }
    // build one shortest palindrome, remembering which letters are new
    let i = 0, j = n - 1; const L = [], R = [], walk = []; while (i < j) { walk.push([i, j]); if (s[i] === s[j]) { L.push([s[i], false]); R.push([s[j], false]); i++; j--; } else if (dp[i + 1][j] <= dp[i][j - 1]) { L.push([s[i], false]); R.push([s[i], true]); i++; } else { L.push([s[j], true]); R.push([s[j], false]); j--; } } if (i === j) { walk.push([i, j]); L.push([s[i], false]); }
    const pal = [...L, ...R.reverse()], pw = pal.map((x) => x[0]).join(""); if (pw !== [...pw].reverse().join("") || pal.filter((x) => x[1]).length !== ans || pal.filter((x) => !x[1]).map((x) => x[0]).join("") !== s) throw new Error(`built ${pw} for ${s}`);
    const one = [...s, ...[...s].reverse().slice(1)].map((c, k) => [c, k >= n]), start = { i: n, j: 0 }, q = (a, b) => `“${s.slice(a, b + 1)}”`;

    push(0, ["Chèn cho thành đối xứng", "Insert to make a palindrome"], [`Được chèn chữ bất kỳ vào <b>chỗ bất kỳ</b>. Cần chèn <b>ít nhất</b> mấy chữ để “${s}” đọc xuôi ngược như nhau?`, `You may insert any letter <b>anywhere</b>. What is the <b>fewest</b> insertions that make “${s}” read the same both ways?`], { word: [...s].map((c) => [c, false]) });
    push(1, ["Chép ngược cả chuỗi vào sau?", "Append the string reversed?"], n - 1 > ans ? [`Luôn được, nhưng tốn <b>${n - 1} chữ</b>. Ở đây chỉ cần <b>${ans}</b>, vì có những chữ <b>đã sẵn cặp</b>.`, `It always works but costs <b>${pl(n - 1, "letter", "letters")}</b>. Here <b>${ans}</b> ${ans === 1 ? "is" : "are"} enough, because some letters <b>already have a partner</b>.`] : [`Luôn được và tốn <b>${Math.max(0, n - 1)} chữ</b>. Ở đây đúng là cần chừng ấy, vì <b>không chữ nào có cặp</b>.`, `It always works and costs <b>${pl(Math.max(0, n - 1), "letter", "letters")}</b>. Here that is really needed, since <b>no letter has a partner</b>.`], { word: one, bad: n - 1 > ans });
    push(2, ["Chỉ nhìn hai đầu", "Look only at the two ends"], ["<b>Giống nhau</b> thì ghép thành cặp, khỏi chèn. <b>Khác nhau</b> thì chèn 1 chữ để ghép với một đầu, rồi làm tiếp phần còn lại.", "<b>Equal</b> ends pair up for free. <b>Different</b> ends need 1 insertion to pair one of them; then go on with the rest."], { ...start, lines: [0] });
    push(2, ["Đoạn một chữ: 0", "One letter: 0"], ["Mỗi ô (i, j) là đoạn từ chữ i đến chữ j. Trên đường chéo, đoạn <b>một chữ đã đối xứng</b> nên là 0.", "Cell (i, j) is the substring from letter i to letter j. On the diagonal, <b>a single letter</b> is already a palindrome: 0."], { i: n - 1, j: n - 1, diag: true, lines: [0] });
    if (n <= 7) for (let a = n - 2; a >= 0; a--) for (let b = a + 1; b < n; b++) { if (n > 5 && b > a + 1 && b < n - 1 && s[a] !== s[b]) continue; const eq = s[a] === s[b], u = dp[a + 1][b], l = dp[a][b - 1]; push(2, [`Đoạn ${q(a, b)}`, `Substring ${q(a, b)}`], eq ? (b === a + 1 ? [`Hai chữ <b>${s[a]}</b> giống nhau: <b>khỏi chèn</b>.`, `Both letters are <b>${s[a]}</b>: <b>nothing to insert</b>.`] : [`Hai đầu cùng là <b>${s[a]}</b>: lấy nguyên kết quả của <b>phần bên trong</b> ${q(a + 1, b - 1)}.`, `Both ends are <b>${s[a]}</b>: take the value of <b>the inside</b>, ${q(a + 1, b - 1)}, as it is.`]) : u === l ? [`Đầu <b>${s[a]}</b> khác <b>${s[b]}</b>. Bỏ đầu nào cũng còn ${u}, <b>cộng 1 chữ chèn</b>.`, `<b>${s[a]}</b> and <b>${s[b]}</b> differ. Dropping either end leaves ${u}, <b>plus 1 insertion</b>.`] : [`Đầu <b>${s[a]}</b> khác <b>${s[b]}</b>. Đoạn ${u < l ? q(a + 1, b) : q(a, b - 1)} <b>rẻ hơn</b>, cộng 1 chữ chèn.`, `<b>${s[a]}</b> and <b>${s[b]}</b> differ. ${u < l ? q(a + 1, b) : q(a, b - 1)} is <b>cheaper</b>, plus 1 insertion.`], { i: a, j: b, eq, from: eq ? (b > a + 1 ? [[a + 1, b - 1]] : []) : [[a + 1, b], [a, b - 1]], best: eq ? undefined : Math.min(u, l), calc: eq ? [{ t: `${s[a]} = ${s[b]} → ${dp[a][b]}`, c: "g2" }] : [{ t: `1 + min(${u}, ${l}) = ${dp[a][b]}`, c: "g1" }], lines: eq ? [2, 3] : [2, 4] }); }
    const E = { i: 0, j: n - 1, end: true, walk, word: pal };
    push(3, [`Kết quả: ${ans}`, `Result: ${ans}`], ans ? [`Lần ngược từ góc trên phải ra <b>“${pw}”</b>. ${ans} chữ cam là <b>chữ chèn thêm</b>.`, `Tracing back from the top right gives <b>“${pw}”</b>. The ${ans === 1 ? "orange letter is" : `${ans} orange letters are`} <b>inserted</b>.`] : [`“${s}” <b>đã đối xứng</b>, không cần chèn gì.`, `“${s}” <b>is a palindrome already</b>, so nothing is inserted.`], { ...E, lines: [5] });
    push(3, ["Chi phí", "Cost"], ["Mỗi đoạn tính một lần: <b>n² bước</b>. Mỗi hàng chỉ cần hàng ngay dưới, nên <b>một mảng n số</b> là đủ.", "Each substring is worked out once: <b>n² steps</b>. A row needs only the row below, so <b>one array of n numbers</b> is enough."], E);
    push(3, ["Điều nên nhớ", "What to remember"], ["Bài về đối xứng thì xét <b>hai đầu của đoạn</b>, và tính <b>đoạn ngắn trước đoạn dài</b>.", "For palindromes, look at <b>both ends of a substring</b> and solve <b>short ones before long ones</b>."], E);
    return { answer: ans, steps, s, n, dp };
  },

  draw(st, g, { s, n, dp }) {
    const { W } = g, side = W > 640, N = Math.min(n, 7), Q = Math.min(48, 262 / N), x0 = W / 2 - (N * Q) / 2 + 14, X = (j) => x0 + (j + 0.5) * Q, Y = (i) => 88 + (i + 0.5) * Q;
    const z = st.word || [...s].map((c) => [c, false]), m = Math.min(z.length, 13), w = Math.min(38, (W - 4) / m), act = (k) => !st.word && st.i < n && !st.diag && (k === st.i || k === st.j), inn = (k) => !st.word && !st.diag && st.i < n && k > st.i && k < st.j;
    z.slice(0, m).forEach(([c, ins], k) => g.box("w" + k, W / 2 + (k - (m - 1) / 2) * w, 24, w - 5, 36, { t: c, size: 20, bold: true, c: ins ? (st.bad ? "red" : "g1") : st.end ? "g2" : act(k) ? (st.eq ? "g2" : "g1") : inn(k) ? "g0" : "soft", fill: ins || st.end || act(k) || inn(k) ? "tint" : "pane", on: act(k), r: 5 }));
    for (let k = 0; k < N; k++) { const hi = st.i < n && !st.diag; g.text("h" + k, X(k), 74, s[k], { size: 17, bold: true, c: hi && k === st.j ? "ink" : undefined, dim: hi && k !== st.j && !st.end }); g.text("v" + k, x0 - 14, Y(k), s[k], { size: 17, bold: true, c: hi && k === st.i ? "ink" : undefined, dim: hi && k !== st.i && !st.end }); }
    for (let i = 0; i < N; i++) for (let j = i; j < N; j++) { const known = st.i !== undefined && st.i < n && (i === j || i > st.i || (i === st.i && j <= st.j)), now = !st.end && !st.diag && i === st.i && j === st.j, f = st.from?.some(([a, b]) => a === i && b === j), use = f && (st.best === undefined || dp[i][j] === st.best), on = st.end && st.walk.some(([a, b]) => a === i && b === j);
      g.box(`c${i}_${j}`, X(j), Y(i), Q - 4, Q - 4, { t: known ? String(dp[i][j]) : "", size: 18, bold: true, c: now ? (st.eq ? "g2" : "g1") : use ? "g2" : on ? "g2" : known ? "g0" : "soft", fill: known ? (f && !use ? "pane" : "tint") : "pane", on: now || use || on, r: 4 }); }
    g.text("floor", 0, 88 + N * Q + 4, "");
  },
};
