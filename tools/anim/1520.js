const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1520, Maximum Number of Non-Overlapping Substrings. Each letter gets its smallest valid piece, then the pieces that end first are kept. Viewers play, pause, step or scrub, switch language, change speed and try random words. It reads like an interval scheduling visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["ababddedfc"] },
    lc: { name: ["adefaddaccc", "adefaddaccc"], input: ["adefaddaccc"] },
    two: { name: ["Hai nửa", "Two halves"], input: ["ababcdcd"] },
  },
  random() { const n = 10, a = "abcdef", w = []; while (w.length < n) { const c = a[Math.min(5, Math.floor(w.length / 2.4) + Math.floor(Math.random() * 3) - (Math.random() < 0.3 ? 1 : 0) < 0 ? 0 : Math.min(5, Math.max(0, Math.floor(w.length / 2.4) + Math.floor(Math.random() * 3) - (Math.random() < 0.3 ? 1 : 0))))]; w.push(c); } return [w.join("")]; },
  code: [
    ["first[c], last[c] = vị trí đầu và cuối của c", "first[c], last[c] = first and last place of c"],
    ["for mỗi chữ cái c:", "for each letter c:"],
    ["    lo, hi = first[c], last[c]", "    lo, hi = first[c], last[c]"],
    ["    for i in lo .. hi:   # hi có thể lớn thêm", "    for i in lo .. hi:   # hi may grow"],
    ["        if first[s[i]] < lo: bỏ c", "        if first[s[i]] < lo: give up on c"],
    "        hi = max(hi, last[s[i]])",
    ["xếp các đoạn theo hi", "sort the pieces by hi"],
    ["lấy đoạn nếu lo > cuối đoạn vừa lấy", "take a piece if lo > end of the last taken"],
  ],

  record([w]) {
    const n = w.length, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), L = [...new Set(w)], F = {}, E = {}; [...w].forEach((c, i) => { if (!(c in F)) F[c] = i; E[c] = i; }); const small = n <= 11 && L.length <= 6;
    const iv = L.map((c) => { const lo = F[c]; let hi = E[c], bad = null; const grow = []; for (let i = lo; i <= hi; i++) { const d = w[i]; if (F[d] < lo) { bad = d; break; } if (E[d] > hi) { hi = E[d]; grow.push(d); } } return { c, lo, hi, s: E[c], bad, grow }; }), ok = iv.filter((v) => !v.bad).sort((a, b) => a.hi - b.hi), pick = []; let end = -1; const g = ok.map((v) => { const t = v.lo > end, e = end; if (t) { pick.push(v); end = v.hi; } return { v, t, e }; }), ans = pick.map((v) => w.slice(v.lo, v.hi + 1));
    if (n <= 11) { const good = []; for (let i = 0; i < n; i++) for (let j = i; j < n; j++) if ([...w.slice(i, j + 1)].every((c) => F[c] >= i && E[c] <= j)) good.push([i, j]); let b = [0, 0]; const go = (at, k, len) => { if (k > b[0] || (k === b[0] && len < b[1])) b = [k, len]; for (const [i, j] of good) if (i >= at) go(j + 1, k + 1, len + j - i + 1); }; go(0, 0, 0); if (b[0] !== ans.length || b[1] !== ans.join("").length) throw new Error(`trying every choice gives ${b}, not ${ans}`); }
    const and = (l, x) => (l.length < 2 ? l.join("") : `${l.slice(0, -1).join(", ")} ${x} ${l.at(-1)}`), cut = (z) => (z.length > 12 ? `${z.slice(0, 10)}…` : z);

    push(0, ["Lấy nhiều đoạn nhất", "Take as many pieces as possible"], ["Cắt ra nhiều đoạn <b>không chồng nhau</b> nhất. Luật: đoạn nào có một chữ cái thì phải có <b>mọi lần xuất hiện</b> của chữ cái đó. Bằng nhau thì chọn tổng độ dài ngắn nhất.", "Cut out as many <b>separate pieces</b> as possible. Rule: a piece holding a letter must hold <b>every copy</b> of it. On a tie, choose the smallest total length."], {});
    const b0 = iv.find((v) => v.bad || v.grow.length); push(1, ["Từ chữ đầu tới chữ cuối?", "From first copy to last copy?"], b0 ? [`Đoạn của <b>${b0.c}</b> từ lần đầu tới lần cuối có lẫn chữ <b>${b0.bad || b0.grow[0]}</b>, mà chữ này còn nằm <b>cả bên ngoài</b>. Đoạn đó chưa hợp lệ.`, `The stretch of <b>${b0.c}</b> from first to last copy also holds <b>${b0.bad || b0.grow[0]}</b>, which has <b>copies outside</b>. It breaks the rule.`] : ["Lần này đoạn nào cũng hợp lệ ngay, nhưng thường có <b>chữ khác lẫn vào</b> và còn nằm cả bên ngoài.", "Here every stretch is fine, but often <b>another letter gets mixed in</b> and also lies outside."], small && b0 ? { bar: [{ ...b0, hi: b0.s, bad: true, grow: [] }], mark: b0.bad || b0.grow[0] } : {});
    push(2, ["Mỗi chữ cái một đoạn ngắn nhất", "One shortest piece per letter"], ["Bắt đầu ở lần đầu của chữ c, rồi <b>nới sang phải</b> cho đủ mọi chữ lẫn vào. Có chữ nằm phía trước thì <b>bỏ</b>.", "Start at the first copy of c and <b>stretch right</b> until every letter inside is complete. If one also lies before the start, <b>give up</b>."], { lines: [0, 1] });
    if (small) { iv.forEach((v, i) => push(2, v.bad ? [`Chữ ${v.c}: bỏ`, `Letter ${v.c}: dropped`] : [`Chữ ${v.c}: ${w.slice(v.lo, v.hi + 1)}`, `Letter ${v.c}: ${w.slice(v.lo, v.hi + 1)}`], v.bad ? [`Trong đoạn có <b>${v.bad}</b>, mà ${v.bad} còn nằm <b>phía trước</b>. Không đoạn nào bắt đầu ở đây được.`, `The piece holds <b>${v.bad}</b>, and ${v.bad} also lies <b>before the start</b>. No piece can start here.`] : v.grow.length ? [`Có <b>${and(v.grow, "và")}</b> lẫn vào nên <b>nới sang phải</b> cho đủ.`, `<b>${and(v.grow, "and")}</b> ${v.grow.length > 1 ? "are" : "is"} mixed in, so <b>stretch right</b> to complete ${v.grow.length > 1 ? "them" : "it"}.`] : v.lo === v.hi ? ["Chỉ có một lần, đoạn dài <b>một chữ</b>.", "It appears once: a piece of <b>one letter</b>."] : ["Từ lần đầu tới lần cuối là <b>đủ rồi</b>, không cần nới.", "First copy to last copy is <b>already complete</b>."], { bar: iv.slice(0, i + 1), cur: v.c, mark: v.bad, lines: v.bad ? [2, 3, 4] : [2, 3, 5] }));
      g.forEach(({ v, t }, i) => push(2, [`Kết thúc ở ${v.hi + 1}: ${t ? "lấy" : "bỏ"} ${w.slice(v.lo, v.hi + 1)}`, `Ends at ${v.hi + 1}: ${t ? "take" : "skip"} ${w.slice(v.lo, v.hi + 1)}`], t ? [`${i ? "" : "Xét đoạn <b>kết thúc sớm nhất</b> trước. "}Nó không chồng đoạn nào đã lấy.`, `${i ? "" : "Go through pieces <b>by where they end</b>. "}It overlaps nothing taken so far.`] : ["Nó <b>chứa</b> một đoạn đã lấy. Đoạn nhỏ bên trong luôn đáng lấy hơn.", "It <b>contains</b> a piece already taken. The smaller one inside is always the better choice."], { bar: ok, cur: v.c, got: g.slice(0, i + 1).filter((z) => z.t).map((z) => z.v.c), no: g.slice(0, i + 1).filter((z) => !z.t).map((z) => z.v.c), lines: [6, 7] })); }
    else push(2, ["Rồi lấy đoạn kết thúc sớm nhất", "Then keep those ending first"], ["Hai đoạn hợp lệ hoặc rời nhau hoặc lồng nhau, nên lấy theo chỗ kết thúc là tốt nhất.", "Two valid pieces are apart or nested, so taking them by their ends is best."], { lines: [6, 7] });
    const Z = small ? { bar: ok, got: pick.map((v) => v.c), no: ok.filter((v) => !pick.includes(v)).map((v) => v.c) } : {};
    push(3, [`Kết quả: ${ans.length} đoạn`, `Result: ${ans.length} ${ans.length === 1 ? "piece" : "pieces"}`], [`Các đoạn: <b>${ans.map(cut).join(", ")}</b>.`, `The pieces: <b>${ans.map(cut).join(", ")}</b>.`], { ...Z, lines: [7] });
    push(3, ["Chi phí", "Cost"], ["Nhiều nhất 26 chữ cái, mỗi chữ quét chuỗi một lần: <b>26 × n</b> bước.", "At most 26 letters, each scanning the string once: <b>26 × n</b> steps."], Z);
    push(3, ["Điều nên nhớ", "What to remember"], ["Chọn nhiều đoạn rời nhau nhất? <b>Lấy đoạn kết thúc sớm nhất</b>. Trước đó, thu mỗi khởi đầu về <b>đoạn hợp lệ ngắn nhất</b>.", "Most separate pieces? <b>Take the one that ends first</b>. Before that, reduce each start to its <b>shortest valid piece</b>."], Z);
    return { answer: ans, steps, w, n, small };
  },

  draw(st, g, { w, n, small }) {
    const { W } = g, side = W > 640; if (!small) { g.text("big", W / 2, 60, [`${n} chữ`, `${n} letters`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const u = Math.min(side ? 52 : 40, (W - 10) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * u, cur = st.bar?.find((v) => v.c === st.cur), own = (i) => st.bar?.find((v) => st.got?.includes(v.c) && i >= v.lo && i <= v.hi);
    for (let i = 0; i < n; i++) { const m = st.mark === w[i], t = own(i), k = cur && w[i] === cur.c, c = m ? "red" : t ? "g2" : k ? "g1" : "soft"; g.box("c" + i, X(i), 24, u - 5, 36, { t: w[i], size: 19, bold: true, c, fill: c === "soft" ? "pane" : "tint", on: m, r: 6 }); g.text("i" + i, X(i), 53, String(i + 1), { size: 13 }); }
    (st.bar || []).forEach((v, q) => { const me = v.c === st.cur, t = st.got?.includes(v.c), no = st.no?.includes(v.c), c = v.bad ? "red" : t ? "g2" : no ? "soft" : me ? "g1" : "g0"; g.box("b" + v.c, (X(v.lo) + X(v.hi)) / 2, 82 + q * 28, (v.hi - v.lo) * u + u - 7, 23, { t: v.c, size: 15, bold: true, c, fill: v.bad ? "pane" : no ? "pane" : "tint", dash: !!v.bad || no, on: me, dim: no && !me, r: 6 }); });
    g.text("floor", 0, 250, "");
  },
};
