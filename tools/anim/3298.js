const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3298, Count Substrings That Can Be Rearranged to Contain a String II. For every start, the shortest window that covers all needed letters makes every later end valid too; both ends only move right. Viewers play, pause, step or scrub, switch language, change speed and try random strings. It reads like a sliding window counting visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["abacabba", "aab"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["abcabc", "abc"] },
    none: { name: ["Không bao giờ đủ", "Never enough"], input: ["abcabc", "aaabc"] },
  },
  random() { const n = 6 + Math.floor(Math.random() * 4), m = 2 + Math.floor(Math.random() * 2), w = (z) => Array.from({ length: z }, () => "aabbc"[Math.floor(Math.random() * 5)]).join(""); return [w(n), w(m)]; },
  code: [
    ["cần = số lần mỗi chữ trong word2;  thiếu = len(word2)", "need = count of each letter in word2;  missing = len(word2)"],
    "for left in 0..n-1:",
    ["    while right < n và thiếu > 0:", "    while right < n and missing > 0:"],
    ["        lấy word1[right] vào cửa sổ;  right += 1", "        take word1[right] into the window;  right += 1"],
    ["    if thiếu > 0: break", "    if missing > 0: break"],
    ["    ans += n - right + 1        # mọi đầu cuối xa hơn", "    ans += n - right + 1        # every farther end"],
    ["    bỏ word1[left] khỏi cửa sổ", "    drop word1[left] from the window"],
  ],

  record([a, b]) {
    const n = a.length, m = b.length, steps = [], num = (z) => String(z).replace(/\B(?=(\d{3})+(?!\d))/g, "."), numE = (z) => String(z).replace(/\B(?=(\d{3})+(?!\d))/g, ","), es = (z) => (z === 1 ? "" : "s"), push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text, ...extra }); };
    const cnt = (w) => { const c = {}; for (const z of w) c[z] = (c[z] || 0) + 1; return c; }, run = (need0, log) => { const nd = { ...need0 }; let miss = Object.values(nd).reduce((p, q) => p + q, 0), r = 0, t = 0; for (let l = 0; l < n; l++) { const r0 = r; while (r < n && miss > 0) { const c = a[r++]; if (nd[c] > 0) miss--; nd[c] = (nd[c] || 0) - 1; } if (log) log.push({ l, r0, r, ok: !miss, add: miss ? 0 : n - r + 1, tot: t + (miss ? 0 : n - r + 1) }); if (miss) break; t += n - r + 1; const c = a[l]; nd[c]++; if (nd[c] > 0) miss++; } return t; };
    const N = cnt(b), K = Object.keys(N).sort(), pic = n <= 10 && K.length <= 5, log = [], answer = run(N, pic ? log : null), lazy = run(Object.fromEntries(K.map((c) => [c, 1])), null), bad = lazy !== answer; if (n <= 40) { let c = 0; for (let i = 0; i < n; i++) for (let j = i + 1; j <= n; j++) { const q = cnt(a.slice(i, j)); if (K.every((z) => (q[z] || 0) >= N[z])) c++; } if (c !== answer) throw new Error("the window differs from checking every substring"); }
    const sh = (q) => (q.length > 14 ? q.slice(0, 12) + "…" : q), nv = K.slice(0, 6).map((c) => `${N[c]} chữ ${c}`).join(", "), ne = K.slice(0, 6).map((c) => `${N[c]} ${c}`).join(", "), f = log[0];

    push(0, ["Xếp lại để có word2 ở đầu", "Rearrange to start with word2"], [`Đếm các đoạn liền trong <b>${sh(a)}</b> mà xáo chữ lên thì có thể <b>bắt đầu bằng ${sh(b)}</b>. Tức là đoạn đó phải có <b>ít nhất ${nv}</b>.`, `Count the substrings of <b>${sh(a)}</b> whose letters can be shuffled to <b>start with ${sh(b)}</b>. That means having <b>at least ${ne}</b>.`], { nd: true });
    push(0, ["Có mấy đoạn?", "How many substrings?"], [`Trong ${num(n * (n + 1) / 2)} đoạn có <b>${num(answer)}</b> đoạn đạt.`, `Of ${numE(n * (n + 1) / 2)} substring${es(n * (n + 1) / 2)}, <b>${numE(answer)}</b> qualif${answer === 1 ? "ies" : "y"}.`], { ans: answer });
    push(1, ["Chỉ cần có mặt đủ chữ?", "Is having each letter enough?"], bad ? [`Chỉ xem có mặt các chữ ${K.join(", ")} hay không thì đếm ra <b>${num(lazy)}</b>. Nhưng còn phải <b>đủ số lượng</b>, nên đúng là <b>${num(answer)}</b>.`, `Only checking that ${K.join(", ")} ${K.length === 1 ? "is" : "are"} present counts <b>${numE(lazy)}</b>. But we also need <b>enough of each</b>, so the truth is <b>${numE(answer)}</b>.`] : ["Ở đây tình cờ không khác. Nói chung, chữ lặp trong word2 thì đoạn cũng phải có <b>đủ số lượng</b>.", "It makes no difference here. In general, repeated letters in word2 mean we need <b>enough of each</b>."], { nd: true });
    push(1, ["Thử mọi đoạn?", "Try every substring?"], ["Chuỗi 1 triệu chữ có <b>500 tỉ</b> đoạn.", "A string of 1 million letters has <b>500 billion</b> substrings."], {});
    push(2, ["Đủ rồi thì dài hơn vẫn đủ", "Once enough, longer is enough"], ["Giữ nguyên đầu trái. Khi đoạn <b>vừa đủ chữ</b>, kéo dài thêm bao nhiêu cũng vẫn đủ. Nên chỉ cần tìm <b>đoạn ngắn nhất</b>, rồi đếm luôn mọi đầu phải xa hơn.", "Fix the left end. When the window <b>just has enough</b>, making it longer keeps it enough. So find <b>the shortest window</b> and count every farther right end at once."], { nd: true, ...(f && f.ok ? { w: [f.l, f.r], ok: true } : {}), lines: [2, 5] });
    push(2, ["Đầu phải không bao giờ lùi", "The right end never goes back"], ["Dời đầu trái sang phải thì đoạn <b>chỉ mất chữ</b>, nên đầu phải chỉ có thể đứng yên hoặc đi tiếp. Mỗi đầu đi qua chuỗi <b>một lần</b>.", "Moving the left end right only <b>loses letters</b>, so the right end stays or moves on. Each end crosses the string <b>once</b>."], { nd: true, ...(f && f.ok ? { w: [f.l, f.r], ok: true } : {}), lines: [1, 6] });
    if (pic) log.forEach((q) => { const w = a.slice(q.l, q.r), gr = q.r > q.r0; push(2, q.ok ? [`Đầu trái ở ${q.l}`, `Left end at ${q.l}`] : [`Đầu trái ở ${q.l}: hết chuỗi`, `Left end at ${q.l}: out of letters`], q.ok ? [`${gr ? `Kéo đầu phải tới ${q.r - 1}` : "Không cần kéo thêm"}: <b>${w}</b> là đủ. Đầu phải có thể là ${q.r - 1}${q.r < n ? ` tới ${n - 1}` : ""}: thêm <b>${q.add}</b> đoạn, tổng ${q.tot}.`, `${gr ? `Extend the right end to ${q.r - 1}` : "No need to extend"}: <b>${w}</b> is enough. The right end can be ${q.r - 1}${q.r < n ? ` to ${n - 1}` : ""}: <b>${q.add}</b> more, ${q.tot} in all.`] : [`Kéo hết chuỗi mà vẫn thiếu chữ. Đầu trái xa hơn càng thiếu, nên <b>dừng</b>.`, `Even the rest of the string is not enough. Farther left ends have less, so <b>stop</b>.`], { nd: true, w: [q.l, q.r], ok: q.ok, cnt: true, ans: q.tot, lines: q.ok ? (gr ? [1, 2, 3, 5, 6] : [1, 5, 6]) : [1, 2, 3, 4] }); }); else push(2, ["Trượt hai đầu", "Slide both ends"], [`Đi qua ${num(n)} chữ một lượt.`, `One pass over ${numE(n)} letter${es(n)}.`], { lines: [1, 2, 3, 4, 5, 6] });
    const end = { ans: answer, final: true, nd: true }; push(3, ["Đáp án", "Answer"], [`<b>${num(answer)}</b> đoạn.`, `<b>${numE(answer)}</b> substring${es(answer)}.`], end);
    push(3, ["Chi phí", "Cost"], ["Mỗi chữ vào một lần, ra một lần: <b>O(n)</b>, chỉ nhớ 26 số đếm.", "Each letter enters once and leaves once: <b>O(n)</b>, storing only 26 counters."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi <b>dài hơn thì vẫn đạt</b>, với mỗi đầu trái tìm đoạn đạt ngắn nhất, rồi <b>cộng cả loạt</b> đầu phải còn lại.", "When <b>longer stays valid</b>, find the shortest valid window for each left end, then <b>add all remaining right ends at once</b>."], end);
    return { a, b, n, N, K, pic, answer, steps };
  },

  draw(st, g, { a, b, n, N, K, pic }) {
    const { W } = g, side = W >= 640; if (!pic) { g.text("big", W / 2, 60, [`${n} chữ và ${b.length} chữ`, `${n} and ${b.length} letters`], { size: 16, c: "soft" }); g.text("floor", 0, 120, ""); return; }
    const small = { size: side ? 14 : 12.5, c: "soft" }, w = Math.min(50, (W - 8) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * w, pal = ["g0", "g1", "g3", "g4", "red"], col = (c) => (K.includes(c) ? pal[K.indexOf(c)] : "soft"), y1 = 45, F = 262, q = st.w, inW = (i) => q && i >= q[0] && i < q[1];
    [...a].forEach((c, i) => { g.box("a" + i, X(i), y1, w - 5, 36, { t: c, size: 18, bold: true, r: 7, c: !q || inW(i) ? col(c) : "line", ink: !q || inW(i) ? undefined : "soft", fill: inW(i) ? "solid" : !q ? "tint" : "pane", layer: 1 }); g.text("i" + i, X(i), y1 - 32, i, { size: 12, c: q && (i === q[0] || i === q[1] - 1) ? "ink" : "soft" }); });
    if (q && q[1] > q[0]) g.box("win", (X(q[0]) + X(q[1] - 1)) / 2, y1, (q[1] - q[0]) * w + 1, 46, { t: "", r: 10, c: st.ok ? "g2" : "red", fill: "none", layer: 0 });
    if (q && st.ok) { for (let i = q[1] - 1; i < n; i++) g.box("e" + i, X(i), y1 + 36, w - 12, 9, { t: "", r: 4, c: "g2", fill: "solid" }); g.text("et", Math.max(80, Math.min(W - 80, (X(q[1] - 1) + X(n - 1)) / 2)), y1 + 55, ["đầu phải nào cũng được", "any of these right ends"], { ...small, c: "g2" }); }
    if (st.nd) { const k = K.length, cw = Math.min(92, (W - 10) / k), y = 150; g.text("nt", W / 2, y - 32, st.cnt ? ["đang có / cần", "have / need"] : ["cần ít nhất", "need at least"], small); K.forEach((c, j) => { const x = W / 2 + (j - (k - 1) / 2) * cw, h = st.cnt ? [...a.slice(q[0], q[1])].filter((z) => z === c).length : null, ok = h !== null && h >= N[c]; g.text("nl" + j, x - 24, y, c, { size: 18, bold: true, c: col(c) }); g.box("nb" + j, x + 12, y, 48, 29, { t: h === null ? N[c] : `${h} / ${N[c]}`, size: 16, bold: true, r: 7, c: h === null ? col(c) : ok ? "g2" : "red", fill: "tint" }); }); }
    if (st.ans !== undefined) { const y = 216; g.text("al", W / 2 - 4, y, ["số đoạn", "substrings"], { a: "end", ...small }); g.box("av", W / 2 + 32, y, 56, 32, { t: st.ans, size: 18, bold: true, r: 8, c: "g2", fill: st.final ? "solid" : "tint" }); }
    g.text("floor", 0, F, "");
  },
};
