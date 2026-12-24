const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1531, String Compression II. For every start and every number of deletions left, the letters are gathered into one run or dropped. Viewers play, pause, step or scrub, switch language, change speed and try random words. It reads like a run-length dynamic programming visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["abcabbbb", 2] },
    lc: { name: ["aabbaa, xóa 2", "aabbaa, delete 2"], input: ["aabbaa", 2] },
    long: { name: ["Chín chữ a", "Nine a's"], input: ["aaaabaaaaa", 1] },
  },
  random() { let s = "a"; while (s.length < 8) s += Math.random() < 0.5 ? s.at(-1) : "abc"[Math.floor(Math.random() * 3)]; return [s, 1 + Math.floor(Math.random() * 3)]; },
  code: [
    ["dp[n][r] = 0      # hết chữ", "dp[n][r] = 0      # no letters left"],
    ["for i từ cuối về đầu, for r in 0 .. k:", "for i from the end, for r in 0 .. k:"],
    ["    dp[i][r] = dp[i+1][r-1]        # xóa chữ i", "    dp[i][r] = dp[i+1][r-1]        # delete letter i"],
    ["    for j in i .. n-1:             # nhóm bắt đầu ở i", "    for j in i .. n-1:             # a run starting at i"],
    ["        same = số chữ giống s[i], del = số chữ khác", "        same = letters equal to s[i], del = the others"],
    ["        if del > r: dừng", "        if del > r: stop"],
    "        dp[i][r] = min(len(same) + dp[j+1][r-del])",
    "return dp[0][k]",
  ],

  record([s, k]) {
    const n = s.length, rl = (c) => (c === 1 ? 1 : c < 10 ? 2 : c < 100 ? 3 : 4), dp = Array.from({ length: n + 1 }, () => Array(k + 1).fill(Infinity)), how = Array.from({ length: n + 1 }, () => Array(k + 1).fill(null)); dp[n].fill(0); for (let i = n - 1; i >= 0; i--) for (let r = 0; r <= k; r++) { let b = r ? dp[i + 1][r - 1] : Infinity, w = r ? { del: true } : null, sm = 0, d = 0; for (let j = i; j < n; j++) { if (s[j] === s[i]) sm++; else if (++d > r) break; const v = rl(sm) + dp[j + 1][r - d]; if (s[j] === s[i] && (v < b || (v === b && w?.del))) { b = v; w = { j, sm, d }; } } dp[i][r] = b; how[i][r] = w; } const ans = dp[0][k];
    const enc = (t) => t.replace(/(.)\1*/g, (m) => m[0] + (m.length > 1 ? m.length : "")); if (n <= 12) { let z = Infinity; for (let m = 0; m < 1 << n; m++) { let c = 0; for (let q = m; q; q &= q - 1) c++; if (c > k) continue; z = Math.min(z, enc([...s].filter((_, i) => !((m >> i) & 1)).join("")).length); } if (z !== ans) throw new Error(`trying every deletion gives ${z}, not ${ans}`); }
    const steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), small = n <= 10 && k <= 3, wy = (i, r) => { const gone = [], runs = []; while (i < n) { const w = how[i][r]; if (w.del) { gone.push(i); i++; r--; } else { const m = []; for (let z = i; z <= w.j; z++) (s[z] === s[i] ? m : gone).push(z); runs.push(m); i = w.j + 1; r -= w.d; } } return { gone, runs }; }, full = wy(0, k), kept = [...s].filter((_, i) => !full.gone.includes(i)).join(""), rd = (x) => `${x} ${x === 1 ? "deletion" : "deletions"}`, lt = (x) => `${x} ${x === 1 ? "letter" : "letters"}`, cut = (z) => (z.length > 12 ? `${z.slice(0, 10)}…` : z || "∅");

    push(0, ["Nén chuỗi ngắn nhất", "The shortest compressed string"], [`Các chữ giống nhau liền nhau viết gọn thành chữ và số, ví dụ aaa thành a3, còn b giữ nguyên. Được xóa <b>nhiều nhất ${k} chữ</b>. Chuỗi nén <b>ngắn nhất</b> dài bao nhiêu?`, `Equal neighbours are written as letter and count: aaa becomes a3, a lone b stays b. You may delete <b>at most ${lt(k)}</b>. How <b>short</b> can the result be?`], {});
    push(1, ["Xóa nhóm ngắn nhất trước?", "Delete the shortest runs first?"], [`Không xóa gì: <b>${cut(enc(s))}</b>, dài ${enc(s).length}. Xóa một chữ có khi còn làm <b>hai nhóm nhập lại</b>, nên nhìn riêng từng nhóm là chưa đủ.`, `With nothing deleted: <b>${cut(enc(s))}</b>, length ${enc(s).length}. Deleting a letter can also make <b>two runs merge</b>, so judging each run alone is not enough.`], {});
    push(2, ["Xét từ chữ i, còn r lần xóa", "From letter i, with r deletions left"], ["Chữ i hoặc <b>bị xóa</b>, hoặc <b>mở đầu một nhóm</b>: gom các chữ giống nó tới j và xóa mọi chữ khác ở giữa.", "Letter i is either <b>deleted</b>, or it <b>starts a run</b>: gather its equals up to j and delete everything else in between."], small ? { row: n, lines: [0, 1] } : { lines: [0, 1] });
    if (small) for (let i = n - 1; i >= 0; i--) { const r = i ? Math.min(k, n - i - 1) : k, w = how[i][r]; if (w.del) push(2, [`Chữ ${i + 1} (${s[i]}): xóa`, `Letter ${i + 1} (${s[i]}): delete`], [`Còn ${r} lần xóa: <b>xóa ${s[i]}</b> là tốt nhất, phần sau dài ${dp[i][r]}.`, `With ${rd(r)} left, <b>deleting ${s[i]}</b> is best; the rest has length ${dp[i][r]}.`], { row: i, r, gone: [i], src: [i + 1, r - 1], lines: [1, 2] }); else { const v = dp[w.j + 1][r - w.d]; push(2, [`Chữ ${i + 1} (${s[i]}): nhóm ${s[i]}${w.sm > 1 ? w.sm : ""}`, `Letter ${i + 1} (${s[i]}): run ${s[i]}${w.sm > 1 ? w.sm : ""}`], [`${r ? `Còn ${r} lần xóa: ` : "Không còn lần xóa: "}${w.d ? `<b>xóa ${w.d} chữ xen giữa</b> để gom ${w.sm} chữ ${s[i]}` : w.sm > 1 ? `gom <b>${w.sm} chữ ${s[i]}</b> liền nhau` : `để <b>${s[i]} đứng một mình</b>`}. ${s[i]}${w.sm > 1 ? w.sm : ""} dài ${rl(w.sm)}, phần sau dài ${v}.`, `${r ? `With ${rd(r)} left: ` : "No deletions left: "}${w.d ? `<b>delete ${w.d} in between</b> to gather ${w.sm} ${s[i]}'s` : w.sm > 1 ? `gather <b>${w.sm} ${s[i]}'s</b> in a row` : `leave <b>${s[i]} on its own</b>`}. ${s[i]}${w.sm > 1 ? w.sm : ""} has length ${rl(w.sm)}, the rest ${v}.`], { row: i, r, run: Array.from({ length: w.j - i + 1 }, (_, z) => i + z).filter((z) => s[z] === s[i]), gone: Array.from({ length: w.j - i + 1 }, (_, z) => i + z).filter((z) => s[z] !== s[i]), src: [w.j + 1, r - w.d], calc: [{ t: `${rl(w.sm)} + ${v} = ${dp[i][r]}`, c: "g2" }], lines: [3, 4, 5, 6] }); } }
    else push(2, ["Điền từ cuối về đầu", "Fill from the end"], ["Với mỗi chữ và mỗi số lần xóa còn lại, thử mọi chỗ kết thúc nhóm.", "For each letter and each number of deletions left, try every end of the run."], { lines: [1, 2, 3, 4, 5, 6] });
    const E = small ? { row: 0, r: k, fin: full } : {};
    push(3, [`Kết quả: ${ans}`, `Result: ${ans}`], kept ? [`Giữ lại ${cut(kept)}, nén thành <b>${cut(enc(kept))}</b>: dài <b>${ans}</b>.`, `Keep ${cut(kept)}, written as <b>${cut(enc(kept))}</b>: length <b>${ans}</b>.`] : ["Xóa được <b>hết mọi chữ</b>, nên độ dài là 0.", "<b>Every letter</b> can be deleted, so the length is 0."], { ...E, lines: [7] });
    push(3, ["Chi phí", "Cost"], ["Có n × k ô, mỗi ô thử mọi chỗ kết thúc: <b>n² × k</b>, nhiều nhất một triệu bước.", "There are n × k cells, each trying every end: <b>n² × k</b>, at most a million steps."], E);
    push(3, ["Điều nên nhớ", "What to remember"], ["Đừng nhớ nhóm đang dở. Hãy quyết định <b>trọn một nhóm mỗi lần</b>: nó bắt đầu ở đâu, kết thúc ở đâu, xóa mất mấy chữ.", "Do not carry a half-built run. Decide <b>one whole run at a time</b>: where it starts, where it ends, how many it deletes."], E);
    return { answer: ans, steps, s, n, k, dp, small };
  },

  draw(st, g, { s, n, k, dp, small }) {
    const { W } = g, side = W > 640; if (!small) { g.text("big", W / 2, 60, [`${n} chữ, k = ${k}`, `${n} ${n === 1 ? "letter" : "letters"}, k = ${k}`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const lab = side ? 90 : 56, u = Math.min(side ? 54 : 40, (W - lab - 4) / (n + 1)), L = (W - lab - u * (n + 1)) / 2 + lab, X = (i) => L + (i + 0.5) * u, cs = ["g1", "g0", "g3", "g4"], f = st.fin;
    for (let i = 0; i < n; i++) { const q = f ? f.runs.findIndex((m) => m.includes(i)) : -1, gone = (f ? f.gone : st.gone || []).includes(i), run = st.run?.includes(i), c = gone ? "red" : run ? "g1" : q >= 0 ? cs[q % 4] : "soft"; g.box("s" + i, X(i), 28, u - 5, 36, { t: s[i], size: 19, bold: true, c, fill: c === "soft" ? "pane" : "tint", on: run && i === st.row, dash: gone, r: 6 }); if (gone) g.line("x" + i, X(i) - u / 2 + 6, 42, X(i) + u / 2 - 6, 14, { c: "red", w: 2, layer: 2 }); }
    if (st.row !== undefined) { g.text("tl", W / 2, 72, ["dài ngắn nhất cho phần từ chữ i tới cuối", "shortest length from letter i to the end"], { size: 14 }); for (let r = 0; r <= k; r++) { const y = 104 + r * 36; g.text("r" + r, L - 8, y, [`xóa ${r}`, `del ${r}`], { size: 14, a: "end" }); for (let i = 0; i <= n; i++) { const kn = i >= st.row, hot = st.row === i && st.r === r, sr = st.src && st.src[0] === i && st.src[1] === r; g.box(`c${r}-${i}`, X(i), y, u - 5, 30, { t: kn ? String(dp[i][r]) : "", size: 16, bold: hot || sr, c: hot ? "g2" : sr ? "g0" : "soft", fill: hot || sr ? "tint" : "pane", on: hot, r: 5 }); } } }
    g.text("floor", 0, 104 + k * 36 + 24, "");
  },
};
