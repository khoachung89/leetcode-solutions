const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1397, Find All Good Strings. Strings grow letter by letter while a small table counts them by how close they are to the two bounds and to the banned word. Viewers play, pause, step or scrub, switch language, change speed and try random cases. It reads like a digit DP and KMP automaton visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [4, "aaba", "caab", "aab"] },
    short: { name: ["Chuỗi 2 chữ", "Two letters"], input: [2, "aa", "da", "b"] },
    lost: { name: ["Cấm hết", "All banned"], input: [3, "abb", "abz", "ab"] },
  },
  random() { const R = (n, k) => Array.from({ length: n }, () => String.fromCharCode(97 + Math.floor(Math.random() * k))).join(""), n = 2 + Math.floor(Math.random() * 2), a = [R(n, 4), R(n, 5)].sort(); return [n, a[0], a[1], R(2 + Math.floor(Math.random() * 2), 2)]; },
  code: [
    ["nxt[j][c]  # đang khớp j chữ của evil, đọc thêm c", "nxt[j][c]  # j letters of evil matched, then read c"],
    ["dp[0][sát s1][sát s2] = 1", "dp[0][on s1][on s2] = 1"],
    "for i in range(n):",
    ["    for (j, lo, hi), ways in dp:", "    for (j, lo, hi), ways in dp:"],
    ["        for c in từ (s1[i] nếu lo) tới (s2[i] nếu hi):", "        for c from (s1[i] if lo) to (s2[i] if hi):"],
    ["            if nxt[j][c] == m: continue   # dính từ cấm", "            if nxt[j][c] == m: continue   # banned word"],
    "            new[nxt[j][c]][lo and c==s1[i]][hi and c==s2[i]] += ways",
    "return sum(dp) % (10**9 + 7)",
  ],

  record([n, s1, s2, evil]) {
    const M = 1000000007, m = evil.length, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), num = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, "\u00a0"), pi = [0]; for (let i = 1, k = 0; i < m; i++) { while (k && evil[i] !== evil[k]) k = pi[k - 1]; if (evil[i] === evil[k]) k++; pi[i] = k; }
    const nxt = (j, ch) => { while (j && evil[j] !== ch) j = pi[j - 1]; return evil[j] === ch ? j + 1 : 0; }, N = Array.from({ length: m }, (_, j) => Array.from({ length: 26 }, (_, c) => nxt(j, String.fromCharCode(97 + c))));
    let dp = Array.from({ length: m }, () => [0, 0, 0, 0]); dp[0][3] = 1; const log = [dp]; const bans = [];
    for (let i = 0; i < n; i++) { const nw = Array.from({ length: m }, () => [0, 0, 0, 0]), a = s1.charCodeAt(i) - 97, b = s2.charCodeAt(i) - 97; let ban = 0; for (let j = 0; j < m; j++) for (let f = 0; f < 4; f++) { const w = dp[j][f]; if (!w) continue; const tl = f & 2, th = f & 1; for (let c = tl ? a : 0; c <= (th ? b : 25); c++) { const q = N[j][c]; if (q === m) { ban = (ban + w) % M; continue; } const nf = (tl && c === a ? 2 : 0) | (th && c === b ? 1 : 0); nw[q][nf] = (nw[q][nf] + w) % M; } } dp = nw; if (n <= 6) { log.push(dp); bans.push(ban); } }
    const ans = dp.flat().reduce((a, b) => (a + b) % M, 0), rank = (s) => [...s].reduce((a, c) => a * 26 + c.charCodeAt(0) - 97, 0); let all = 0;
    if (n <= 4) { all = rank(s2) - rank(s1) + 1; if (all <= 80000) { let z = 0; for (let v = rank(s1); v <= rank(s2); v++) { let t = "", x = v; for (let i = 0; i < n; i++) { t = String.fromCharCode(97 + (x % 26)) + t; x = Math.floor(x / 26); } if (!t.includes(evil)) z++; } if (z !== ans) throw new Error(`listing every string gives ${z}, not ${ans}`); } }
    const small = n <= 6 && m <= 4, q = (s) => `<b>${s}</b>`;

    push(0, ["Đếm chuỗi tốt", "Count the good strings"], small ? [`Đếm các chuỗi ${n} chữ nằm từ ${q(s1)} tới ${q(s2)} theo thứ tự từ điển mà <b>không chứa</b> từ cấm ${q(evil)}.`, `Count the ${n}-letter strings from ${q(s1)} to ${q(s2)} in dictionary order that <b>do not contain</b> the banned word ${q(evil)}.`] : [`Đếm các chuỗi ${n} chữ nằm giữa hai chuỗi cho trước mà <b>không chứa</b> từ cấm.`, `Count the ${n}-letter strings between two given ones that <b>do not contain</b> the banned word.`], {});
    push(1, ["Liệt kê hết?", "List them all?"], all ? [`Ở đây có <b>${num(all)} chuỗi</b> để thử. Mỗi chữ thêm vào làm số chuỗi tăng tới 26 lần, mà đề cho tới 500 chữ: <b>không thể</b>.`, `Here there ${all === 1 ? "is <b>1 string</b>" : `are <b>${num(all)} strings</b>`} to try. Each extra letter can mean 26 times more, and there may be 500 letters: <b>impossible</b>.`] : ["Mỗi chữ thêm vào làm số chuỗi tăng tới 26 lần: <b>không thể</b> liệt kê.", "Each extra letter can mean 26 times more strings: <b>impossible</b> to list."], {});
    push(2, ["Chỉ nhớ hai điều", "Remember two things only"], ["Viết từng chữ một. Hai chuỗi dở dang <b>giống nhau về tương lai</b> nếu cùng mức sát hai đầu và cùng khớp bấy nhiêu chữ của từ cấm, nên gộp lại đếm chung.", "Write one letter at a time. Two unfinished strings <b>have the same future</b> if they hug the bounds alike and match as much of the banned word, so count them together."], small ? { i: -1, tab: log[0], lines: [1] } : { lines: [1] });
    let fb; for (let j = 1; j < m && !fb; j++) for (let c = 0; c < 26 && !fb; c++) { const v = N[j][c]; if (v && v <= j) fb = [evil.slice(0, j), String.fromCharCode(97 + c), evil.slice(0, v)]; }
    if (small) push(2, ["Lệch thì không mất trắng", "A mismatch keeps something"], fb ? [`Đang khớp ${q(fb[0])} mà gặp chữ ${q(fb[1])}: từ cấm không tiếp được, nhưng đuôi chuỗi vẫn khớp ${q(fb[2])}. Bảng chuyển này <b>tính sẵn bằng KMP</b>.`, `With ${q(fb[0])} matched, the letter ${q(fb[1])} does not continue the banned word, but the tail still matches ${q(fb[2])}. These moves are <b>prepared with KMP</b>.`] : ["Mỗi chữ mới hoặc khớp thêm một chữ của từ cấm, hoặc đưa về một đoạn khớp ngắn hơn. Bảng chuyển này <b>tính sẵn bằng KMP</b>.", "Each new letter either matches one more letter of the banned word or falls back to a shorter match. These moves are <b>prepared with KMP</b>."], { i: -1, tab: log[0], calc: fb ? [{ t: `${fb[0]} + ${fb[1]} → ${fb[2]}`, c: "g1" }] : [], lines: [0] });
    if (small) for (let i = 0; i < n; i++) { const alive = log[i + 1].flat().reduce((a, b) => a + b, 0), b = bans[i]; push(2, [`Chữ thứ ${i + 1}`, `Letter ${i + 1}`], [`Từ mỗi ô, thử mọi chữ được phép rồi chuyển sang ô mới. Còn <b>${num(alive)} chuỗi</b>${b ? `, và <b>${num(b)}</b> chuỗi vừa dính từ cấm nên bỏ` : ", chưa chuỗi nào dính từ cấm"}.`, `From each cell, try every allowed letter and move on. <b>${num(alive)} ${alive === 1 ? "string" : "strings"}</b> ${alive === 1 ? "is" : "are"} left${b ? `, and <b>${num(b)}</b> just hit the banned word and ${b === 1 ? "is" : "are"} dropped` : "; none has hit the banned word"}.`], { i, tab: log[i + 1], ban: b, lines: [2, 3, 4, 5, 6] }); }
    else push(2, ["Làm lần lượt từng chữ", "Go letter by letter"], ["Mỗi chữ mới chỉ cộng dồn giữa các ô của bảng nhỏ này.", "Each new letter only moves counts between the cells of this small table."], { lines: [2, 3, 4, 5, 6] });
    const E = small ? { i: n, tab: log[n], win: true } : {};
    push(3, [`Kết quả: ${num(ans)}`, `Result: ${num(ans)}`], [`Cộng mọi ô còn lại: <b>${num(ans)}</b> chuỗi tốt.`, `Add up every cell: <b>${num(ans)}</b> good ${ans === 1 ? "string" : "strings"}.`], { ...E, lines: [7] });
    push(3, ["Chi phí", "Cost"], [`Bảng chỉ có 4 × ${m} ô, mỗi ô thử 26 chữ, lặp ${n} lần: <b>rất nhỏ</b> so với liệt kê.`, `The table has only 4 × ${m} cells, each trying 26 letters, ${n} ${n === 1 ? "time" : "times"} over: <b>tiny</b> next to listing.`], E);
    push(3, ["Điều nên nhớ", "What to remember"], ["Đếm chuỗi <b>trong khoảng</b> và <b>tránh một từ</b>? Ghép hai trạng thái: sát hai đầu hay chưa, và đã khớp bao nhiêu chữ của từ đó.", "Counting strings <b>in a range</b> that <b>avoid a word</b>? Combine two states: hugging the bounds or not, and how much of the word is matched."], E);
    return { answer: ans, steps, n, s1, s2, evil, m, small, num };
  },

  draw(st, g, { n, s1, s2, evil, m, small, num }) {
    const { W } = g, side = W > 640; if (!small) { g.text("big", W / 2, 60, [`${n} chữ, từ cấm dài ${m}`, `${n} letters, banned word of ${m}`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const u = 36, tw = Math.min(W - 8, 620), L = W / 2 - tw / 2, lab = side ? 130 : 66, c = (tw - lab) / 4, top = side ? 170 : 176, xs = L + (side ? 60 : 44), ye = 41;
    [[s1, 22, ["từ", "from"], "a"], [s2, 62, ["tới", "to"], "b"]].forEach(([s, y, w, k]) => { g.text("l" + k, xs - 10, y, w, { size: 14, a: "end" }); [...s].forEach((ch, i) => { const on = i === st.i, dn = st.i !== undefined && i < st.i; g.box(k + i, xs + (i + 0.5) * u, y, u - 4, 32, { t: ch, size: 17, bold: true, c: on ? "g1" : dn ? "g0" : "soft", fill: on || dn ? "tint" : "pane", on, r: 6 }); }); });
    const ex = L + tw - 6 - (m * u) / 2 - (side ? 40 : 0); g.text("le", ex, ye - 28, ["từ cấm", "banned"], { size: 14, c: "red" }); [...evil].forEach((ch, i) => g.box("e" + i, ex + (i - (m - 1) / 2) * u, ye + 2, u - 4, 32, { t: ch, size: 17, bold: true, c: "red", fill: "tint", r: 6 }));
    if (!st.tab) { g.text("floor", 0, top + m * 40 + 40, ""); return; }
    const heads = [[3, ["sát cả hai", "on both"]], [2, ["sát đầu", "on lower"]], [1, ["sát cuối", "on upper"]], [0, ["tự do", "free"]]], X = (k) => L + lab + (k + 0.5) * c; heads.forEach(([, w], k) => g.text("h" + k, X(k), top - 32, w, { size: 14, c: "ink" })); g.text("hl", L + lab - 8, top - 32, ["đã khớp", "matched"], { size: 14, a: "end" });
    for (let j = 0; j < m; j++) { g.text("r" + j, L + lab - 8, top + j * 40, j ? evil.slice(0, j) : "–", { size: 16, bold: true, a: "end", c: j ? "red" : "soft" }); heads.forEach(([f], k) => { const v = st.tab[j][f]; g.box(`c${j}-${k}`, X(k), top + j * 40, c - 6, 34, { t: v ? num(v) : "0", size: 15, bold: !!v, c: v ? (st.win ? "g2" : "g0") : "soft", fill: v ? "tint" : "pane", dim: !v, r: 6 }); }); }
    if (st.ban !== undefined) g.text("ban", W / 2, top + m * 40 + 8, [`dính từ cấm: ${num(st.ban)}`, `hit the banned word: ${num(st.ban)}`], { size: 15, c: st.ban ? "red" : "soft" }); g.text("floor", 0, top + m * 40 + 40, "");
  },
};
