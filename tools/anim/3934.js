const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3934, Smallest Unique Subarray. A piece that appears only once stays unique when it grows, so the length is found by halving, and each length is tested by sliding a window and tallying fingerprints. Viewers play, pause, step or scrub, switch language, change speed and try random rows. It reads like a binary search and rolling hash visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 3, 1, 1, 1, 2, 3, 1, 1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 3, 3]] },
    waves: { name: ["Lặp đều", "Repeating"], input: [[1, 2, 1, 2, 1, 2]] },
  },
  random() {
    const a = Array.from({ length: 4 + Math.floor(Math.random() * 3) }, () => 1 + Math.floor(Math.random() * 3));
    return [[...a, ...a.slice(0, 2 + Math.floor(Math.random() * 3))]];
  },
  code: [
    ["def has_unique(L):              # có đoạn dài L duy nhất?", "def has_unique(L):              # any unique piece of length L?"],
    ["    for each window of length L:", "    for each window of length L:"],
    ["        key = dấu vân tay của cửa sổ, O(1)", "        key = fingerprint of the window, O(1)"],
    "        count[key] += 1",
    "    return 1 in count.values()",
    "lo, hi = 1, n",
    "while lo < hi:",
    "    mid = (lo + hi) // 2",
    "    if has_unique(mid): hi = mid",
    "    else: lo = mid + 1",
    "return lo",
  ],

  record([nums]) {
    const n = nums.length, steps = [], pic = n <= 14, words = (i, L) => nums.slice(i, i + L).join(" "), push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 70) steps.push({ part, title, text, ...extra }); };
    const tally = (L) => { const m = new Map(); if (n <= 200) for (let i = 0; i + L <= n; i++) { const k = words(i, L); m.set(k, (m.get(k) || 0) + 1); } else { const id = this.ids(nums, L); id.forEach((k) => m.set(k, (m.get(k) || 0) + 1)); } return m; }, uniq = (L) => [...tally(L).values()].includes(1), tried = [], log = []; let lo = 1, hi = n; while (lo < hi) { const mid = lo + hi >> 1, ok = uniq(mid); log.push({ lo, hi, mid, ok }); tried.push(mid); if (ok) hi = mid; else lo = mid + 1; }
    const answer = lo; if (n <= 60) { let L = 1; while (!uniq(L)) L++; if (L !== answer) throw new Error("the halving differs from trying every length"); }
    const at = (L) => { if (n > 200) return 0; const m = tally(L); for (let i = 0; i + L <= n; i++) if (m.get(words(i, L)) === 1) return i; }, spot = at(answer), piece = answer <= 12 ? `[${nums.slice(spot, spot + answer).join(", ")}]` : `dài ${answer}`, pe = answer <= 12 ? piece : `of length ${answer}`; let pre = 1; if (n <= 200) while (tally(pre).get(words(0, pre)) > 1) pre++;
    const all = { win: [[spot, answer, "g2"]] }, group = (L, upto) => { const m = new Map(); for (let i = 0; i <= upto; i++) { const k = words(i, L); m.set(k, (m.get(k) || 0) + 1); } return [...m]; };

    push(0, ["Đoạn chỉ xuất hiện một lần", "A piece that appears only once"], ["Trong dãy này, một số đoạn liền nhau xuất hiện nhiều lần, một số chỉ xuất hiện <b>đúng một lần</b>.", "In this row some runs of neighbours appear several times, and some appear <b>exactly once</b>."]);
    push(0, ["Tìm độ dài ngắn nhất", "Find the shortest length"], [`Đoạn <b>${piece}</b> chỉ có một chỗ. Không đoạn nào ngắn hơn làm được, nên đáp án là <b>${answer}</b>.`, `The piece <b>${pe}</b> has a single place. No shorter piece does, so the answer is <b>${answer}</b>.`], all);
    push(1, ["Chỉ xét đoạn đầu dãy?", "Only grow the first piece?"], pre !== answer ? [`Kéo dài từ đầu dãy tới khi thành duy nhất: phải dài <b>${pre}</b>. Nhưng ở chỗ khác có đoạn duy nhất chỉ dài <b>${answer}</b>.`, `Grow from the start until it is unique: that takes length <b>${pre}</b>. But elsewhere a unique piece is only <b>${answer}</b> long.`] : [`Kéo dài từ đầu dãy tới khi thành duy nhất: dài <b>${pre}</b>. Ở đây tình cờ đúng, nhưng đoạn ngắn nhất có thể nằm ở chỗ khác.`, `Grow from the start until it is unique: length <b>${pre}</b>. Here that happens to be right, but the shortest piece may lie elsewhere.`], { win: [[0, pre, pre !== answer ? "red" : "g2"]] });
    push(1, ["So mọi đoạn với nhau?", "Compare every pair of pieces?"], ["100.000 số có <b>5 tỉ</b> đoạn liền nhau. Chỉ liệt kê thôi đã quá lâu.", "100,000 numbers have <b>5 billion</b> runs. Just listing them takes too long."]);
    push(2, ["Dài thêm thì vẫn duy nhất", "Longer stays unique"], ["Nếu một đoạn chỉ có một chỗ, nối thêm một số thì vẫn chỉ có <b>một chỗ</b>. Vì vậy: từ một độ dài nào đó trở lên luôn có, ngắn hơn thì không. Ta <b>chia đôi</b> để tìm mốc đó.", "If a piece has a single place, adding a number still leaves <b>a single place</b>. So from some length on the answer is yes, below it no. We find that point by <b>halving</b>."], { lo: 1, hi: n, lines: [5, 6, 7] });
    push(2, ["Mỗi đoạn một dấu vân tay", "A fingerprint for each piece"], ["Trượt cửa sổ, đổi mỗi đoạn thành một con số tính từ con số trước: <b>bỏ số đầu, thêm số cuối</b>. Đoạn giống nhau cho cùng số, nên đếm bằng bảng là đủ.", "Slide a window and turn each piece into one number, computed from the previous one: <b>drop the first, add the last</b>. Equal pieces give equal numbers, so a tally is enough."], { lo: 1, hi: n, lines: [1, 2, 3] });
    if (pic) for (const e of log) {
      const base = { lo: e.lo, hi: e.hi, mid: e.mid }; for (let i = 0; i + e.mid <= n; i++) { const gs = group(e.mid, i), k = words(i, e.mid), c = gs.find((x) => x[0] === k)[1]; if (steps.length < 55) push(2, [`Dài ${e.mid}: cửa sổ ${i + 1}`, `Length ${e.mid}: window ${i + 1}`], [`${i ? "" : `Giữa ${e.lo} và ${e.hi} là ${e.mid}, thử độ dài này. `}Đoạn [${nums.slice(i, i + e.mid).join(", ")}] ${c === 1 ? "chưa gặp, ghi 1" : `đã gặp, giờ là <b>${c}</b> lần`}.`, `${i ? "" : `Halfway between ${e.lo} and ${e.hi} is ${e.mid}, so try it. `}Piece [${nums.slice(i, i + e.mid).join(", ")}] ${c === 1 ? "is new, write 1" : `was seen, now <b>${c}</b> times`}.`], { ...base, L: e.mid, gs, cur: k, win: [[i, e.mid, "g1"]], lines: i ? [1, 2, 3] : [6, 7, 1] }); }
      const gs = group(e.mid, n - e.mid), s = at(e.mid); push(2, e.ok ? [`Dài ${e.mid}: có đoạn duy nhất`, `Length ${e.mid}: yes`] : [`Dài ${e.mid}: không có`, `Length ${e.mid}: no`], e.ok ? [`Đoạn [${nums.slice(s, s + e.mid).join(", ")}] chỉ có 1 lần. Vậy đáp án <b>không quá ${e.mid}</b>.`, `Piece [${nums.slice(s, s + e.mid).join(", ")}] appears once. So the answer is <b>at most ${e.mid}</b>.`] : [`Đoạn nào cũng lặp lại. Vậy đáp án <b>ít nhất ${e.mid + 1}</b>.`, `Every piece repeats. So the answer is <b>at least ${e.mid + 1}</b>.`], { lo: e.ok ? e.lo : e.mid + 1, hi: e.ok ? e.mid : e.hi, mid: e.mid, L: e.mid, gs, verdict: true, win: e.ok ? [[s, e.mid, "g2"]] : [], lines: [4, e.ok ? 8 : 9] });
    }
    push(3, [`Đáp án: ${answer}`, `Answer: ${answer}`], [`Hai đầu gặp nhau ở <b>${answer}</b>: đoạn ${piece} chỉ xuất hiện một lần.`, `The two ends meet at <b>${answer}</b>: the piece ${pe} appears only once.`], { ...all, lo: answer, hi: answer, lines: [10] });
    push(3, ["Chi phí", "Cost"], ["Khoảng 17 lần thử độ dài, mỗi lần trượt qua cả dãy: <b>O(n log n)</b>. Bộ nhớ O(n). Dùng <b>hai</b> dấu vân tay để hầu như không bao giờ trùng nhầm.", "About 17 lengths tried, each one slide over the row: <b>O(n log n)</b>. Memory is O(n). Use <b>two</b> fingerprints so false matches almost never happen."], { ...all, lo: answer, hi: answer });
    push(3, ["Điều nên nhớ", "What to remember"], ["Câu trả lời <b>không… không, có… có</b> thì chia đôi được. Cần so nhiều đoạn cùng độ dài thì dùng <b>băm lăn</b>.", "When the answers run <b>no… no, yes… yes</b>, halving works. To compare many pieces of one length, use a <b>rolling hash</b>."], { ...all, lo: answer, hi: answer });
    return { nums, n, pic, tried: pic ? [...new Set(tried)].map((L) => group(L, n - L).map((x) => x[0])) : [], answer, steps };
  },

  // exact class of each window, by doubling: used only for long rows
  ids(nums, L) {
    const n = nums.length, pair = (a, m, d) => { const seen = new Map(), out = []; for (let i = 0; i < m; i++) { const k = a[i] * 1e6 + a[i + d]; if (!seen.has(k)) seen.set(k, seen.size); out.push(seen.get(k)); } return out; }; let a = [...nums], len = 1; while (len * 2 <= L) { a = pair(a, n - 2 * len + 1, len); len *= 2; } return len < L ? pair(a, n - L + 1, L - len) : a;
  },

  draw(st, g, { nums, n, pic, tried }) {
    const { W } = g, side = W >= 640; if (!pic) { g.text("big", W / 2, 60, [`dãy ${n} số`, `a row of ${n} numbers`], { size: 16, c: "soft" }); g.text("floor", 0, 120, ""); return; }
    const a = Math.min(side ? 58 : 44, (W - 6) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * a, fs = (t, w, m) => Math.min(m, w * 1.65 / String(t).length), y = 26;
    (st.win || []).forEach(([i, L, c]) => g.box("win", (X(i) + X(i + L - 1)) / 2, y, L * a, 44, { c, fill: "tint", r: 9, layer: 0, on: c !== "g1" }));
    nums.forEach((v, i) => { const w = (st.win || []).find(([s, L]) => i >= s && i < s + L); g.box("n" + i, X(i), y, a - 7, 32, { t: v, size: fs(v, a - 8, 17), bold: true, r: 6, c: w ? w[2] : "g0", fill: "pane" }); });
    const yl = 92; g.text("ll", W / 2, yl - 24, ["độ dài: xám đã loại, viền đậm đang thử", "length: grey is ruled out, bold frame on trial"], { size: side ? 14 : 12.5, c: "soft" });
    for (let L = 1; L <= n; L++) { const live = st.lo === undefined || L >= st.lo && L <= st.hi, one = live && st.lo === st.hi && st.lo !== undefined; g.box("L" + L, X(L - 1), yl, a - 9, 26, { t: L, size: Math.min(14, a * .42), bold: live, r: 13, c: one ? "g2" : live ? "g3" : "line", fill: one ? "solid" : live ? "tint" : "pane", on: st.mid === L, dim: !live && .7 }); }
    const len = (k) => Math.min(W - 6, String(k).length * (side ? 8 : 7.2) + 44), lay = (ks) => { const w = Math.max(...ks.map(len)), cols = Math.max(1, Math.min(side ? 6 : 4, Math.floor((W - 2) / (w + 6)))); return { w, cols, rows: Math.ceil(ks.length / cols) }; }, most = Math.max(0, ...tried.map((k) => lay(k).rows));
    if (st.gs) { const full = tried.find((k) => k[0] === st.gs[0][0] && k[0].split(" ").length === st.L), { w, cols } = lay(full); st.gs.forEach(([k, c], z) => { const row = Math.floor(z / cols), inRow = Math.min(cols, full.length - row * cols), one = st.verdict && c === 1, cur = st.cur === k; g.box(`k${st.L}-${z}`, W / 2 + (z % cols - (inRow - 1) / 2) * (w + 6), 132 + row * 34, w, 27, { t: `[${k}] ×${c}`, size: Math.min(side ? 15 : 14, (w - 8) * 1.75 / (k.length + 5)), bold: true, r: 7, c: one ? "g2" : cur ? "g1" : "g0", fill: one || cur ? "solid" : c > 1 ? "tint" : "pane" }); }); }
    g.text("floor", 0, 118 + most * 34 + 4, "");
  },
};
