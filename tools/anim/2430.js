const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2430, Maximum Deletions on a String. From each position, a first block may go only if the next block is identical, and a table of common prefixes checks that at once. Viewers play, pause, step or scrub, switch language, change speed and try random strings. It reads like a string dynamic programming visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["aaabaab"] },
    two: { name: ["Xóa được một lần", "One early deletion"], input: ["abcabcd"] },
    none: { name: ["Không lặp gì", "No repeats"], input: ["abcd"] },
  },
  random() { const n = 6 + Math.floor(Math.random() * 3); return [Array.from({ length: n }, () => "aab"[Math.floor(Math.random() * 3)]).join("")]; },
  code: [
    ["dp[i] = nhiều lần nhất để xóa hết từ i", "dp[i] = most operations to clear from i"],
    ["với i từ cuối về đầu:", "for i from the end to the start:"],
    ["    dp[i] = 1, xóa hết một lần", "    dp[i] = 1, delete it all at once"],
    ["    với mỗi độ dài k có hai khối giống nhau:", "    for each k with two equal blocks:"],
    ["        s[i..i+k) = s[i+k..i+2k)", "        s[i..i+k) = s[i+k..i+2k)"],
    ["        dp[i] = max(dp[i], 1 + dp[i + k])", "        dp[i] = max(dp[i], 1 + dp[i + k])"],
    ["return dp[0]", "return dp[0]"],
  ],

  record([s]) {
    const n = s.length, dp = Array(n + 1).fill(0), ch = Array(n).fill(0), small = n <= 10, log = []; let nx = new Array(n + 2).fill(0); const one = [...s].every((c) => c === s[0]); if (one && !small) dp[0] = n; else for (let i = n - 1; i >= 0; i--) { const cu = new Array(n + 2).fill(0); let b = 1, k0 = 0; const op = []; for (let j = n - 1; j > i; j--) if (s[j] === s[i]) { cu[j] = nx[j + 1] + 1; if (cu[j] >= j - i) { if (small) op.unshift(j - i); if (dp[j] + 1 > b) { b = dp[j] + 1; k0 = j - i; } } } dp[i] = b; ch[i] = k0; nx = cu; if (small) log.push({ i, b, k: k0, op }); } const ans = dp[0];
    if (n <= 14) { const go = (t) => { let b = 1; for (let k = 1; 2 * k <= t.length; k++) if (t.slice(0, k) === t.slice(k, 2 * k)) b = Math.max(b, 1 + go(t.slice(k))); return b; }; if (go(s) !== ans) throw new Error("trying every deletion disagrees"); } const cut = []; if (small) for (let i = 0; i < n; ) { const k = ch[i] || n - i; cut.push([i, i + k]); i += k; } if (small && cut.length !== ans) throw new Error("the traced deletions do not match");
    const steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), f = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, "\u00a0"), e = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, ","), T = (k) => `${e(k)} ${k === 1 ? "operation" : "operations"}`;
    push(0, ["Xóa chuỗi bằng nhiều lần nhất", "Clear the string in the most moves"], ["Mỗi lần: xóa <b>cả chuỗi</b>, hoặc xóa một khối đầu nếu <b>khối ngay sau nó giống hệt</b>. Tối đa được mấy lần?", "Each move deletes <b>the whole string</b>, or a first block when <b>the block right after it is identical</b>. What is the most moves?"], {});
    push(1, ["Luôn xóa khối ngắn nhất?", "Always take the shortest block?"], ["Nghe hợp lý, nhưng khối ngắn có thể đẩy mình vào chỗ <b>không xóa tiếp được</b>. Còn so từng khối theo từng chữ thì tốn <b>n³ bước</b>.", "It sounds right, but a short block may lead to a spot with <b>no further move</b>. And comparing blocks letter by letter takes <b>n³ steps</b>."], {});
    push(2, ["Tính từ cuối về đầu", "Work from the end"], ["dp[i] là số lần nhiều nhất cho <b>phần từ i trở đi</b>. Một bảng độ dài <b>giống nhau chung</b> cho biết ngay hai khối có trùng không.", "dp[i] is the most moves for <b>the part from i on</b>. A table of <b>matching lengths</b> tells at once whether two blocks agree."], { lines: [0, 3, 4] });
    if (small) log.forEach((l) => push(2, [`Từ vị trí ${l.i}: ${l.b} lần`, `From position ${l.i}: ${l.b}`], l.k ? [`Khối <b>${s.slice(l.i, l.i + l.k)}</b> lặp lại ngay sau, xóa rồi tiếp từ vị trí ${l.i + l.k}.` + (l.op.length > 1 ? ` Đã thử các độ dài ${l.op.join(", ")}.` : ""), `The block <b>${s.slice(l.i, l.i + l.k)}</b> repeats right away: delete it and go on from ${l.i + l.k}.` + (l.op.length > 1 ? ` Lengths tried: ${l.op.join(", ")}.` : "")] : l.op.length ? ["Có khối lặp nhưng không hơn cách xóa hết.", "A block repeats, but it is no better."] : ["Không có khối đầu nào lặp lại ngay: chỉ còn cách <b>xóa hết một lần</b>.", "No first block repeats at once: only <b>deleting it all</b> is left."], { i: l.i, k: l.k, calc: l.k ? [{ t: `1 + ${dp[l.i + l.k]} = ${l.b}`, c: "g2" }] : undefined, lines: l.k ? [1, 3, 4, 5] : [1, 2] }));
    else push(2, ["Mỗi cặp vị trí một phép so", "One check per pair"], ["Độ dài giống nhau từ (i, j) bằng <b>1 + độ dài từ (i + 1, j + 1)</b> nếu hai chữ đầu trùng.", "The match from (i, j) is <b>1 + the match from (i + 1, j + 1)</b> when the first letters agree."], { lines: [1, 2, 3, 4, 5] });
    const F = small ? { i: 0, cut, end: true } : {}; push(3, [`Kết quả: ${f(ans)}`, `Result: ${e(ans)}`], small ? [`Lần lượt xóa <b>${cut.map(([a, b]) => s.slice(a, b)).join(", ")}</b>.`, `Delete <b>${cut.map(([a, b]) => s.slice(a, b)).join(", ")}</b> in turn.`] : [`Xóa hết chuỗi bằng <b>${f(ans)} lần</b>.`, `The string goes in <b>${T(ans)}</b>.`], { ...F, lines: [6] });
    push(3, ["Chi phí", "Cost"], ["<b>n² ô</b> trong bảng giống nhau, mỗi ô O(1).", "The matching table has <b>n² cells</b> at O(1) each."], F);
    push(3, ["Điều nên nhớ", "What to remember"], ["Cần so nhiều cặp đoạn trong một chuỗi thì tính sẵn <b>độ dài giống nhau của mọi cặp vị trí</b>.", "To compare many stretches of one string, precompute <b>the matching length for every pair of positions</b>."], F);
    return { answer: ans, steps, s, dp, n, small };
  },

  draw(st, g, { s, dp, n, small }) {
    const { W } = g; if (!small) { g.text("big", W / 2, 60, [`chuỗi ${n} chữ`, `${n} ${n === 1 ? "letter" : "letters"}`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const u = Math.min(66, (W - 8) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * u, K = ["g0", "g1", "g3", "g4", "red", "g2"], on = st.i !== undefined && !st.end; [...s].forEach((c, i) => { let col = "g0", fl = "tint"; if (on) { col = i < st.i ? "line" : st.k && i < st.i + st.k ? "g1" : st.k && i < st.i + 2 * st.k ? "g3" : "g0"; fl = i < st.i ? "pane" : "tint"; } if (st.cut) col = K[st.cut.findIndex(([a, b]) => i >= a && i < b) % 6]; g.text("x" + i, X(i), 12, String(i), { size: 14, c: "soft" }); g.box("c" + i, X(i), 48, u - 6, 44, { t: c, size: 21, bold: true, c: col, fill: fl, on: on && i === st.i, r: 6 }); }); if (on && st.k) { const br = (key, a, c) => g.box(key, (X(a) + X(a + st.k - 1)) / 2, 82, (st.k - 1) * u + u - 8, 6, { c, fill: "solid", r: 3 }); br("b1", st.i, "g1"); br("b2", st.i + st.k, "g3"); }
    g.text("t", W / 2, 110, ["dp: nhiều lần nhất từ mỗi vị trí", "dp: most moves from each position"], { size: 14, c: "g2" }); for (let i = 0; i < n; i++) { const z = st.i !== undefined && i >= st.i, me = on && i === st.i, sr = on && st.k && i === st.i + st.k; g.box("d" + i, X(i), 142, u - 8, 36, { t: z ? String(dp[i]) : "", size: 18, bold: true, c: me ? "g2" : sr ? "g3" : z ? "g0" : "line", fill: me || sr || (st.end && !i) ? "tint" : "pane", on: me || sr || (st.end && !i), r: 6 }); } g.text("cap", W / 2, 182, on && st.k ? ["cam: khối xóa, tím: khối giống nó", "orange: deleted, purple: its twin"] : st.cut ? ["mỗi màu là một lần xóa", "each color is one move"] : "", { size: 14 }); g.text("floor", 0, 200, "");
  },
};
