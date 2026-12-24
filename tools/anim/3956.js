const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3956, Maximum Sum of M Non-Overlapping Subarrays I. One layer per stretch allowed; each place either skips a number or ends a stretch, and the best start inside a sliding window comes from the front of a monotonic deque. Viewers play, pause, step or scrub, switch language, change speed and try random numbers. It reads like a layered DP with a sliding window maximum visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 0, 4, 5, -4, 5, -2], 2, 2, 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[-1, 7, -4], 1, 2, 3] },
    neg: { name: ["Toàn số âm", "All negative"], input: [[-3, -4, -1], 2, 1, 2] },
  },
  random() {
    const l = 1 + Math.floor(Math.random() * 2);
    return [Array.from({ length: 5 + Math.floor(Math.random() * 3) }, () => Math.floor(Math.random() * 14) - 5), 1 + Math.floor(Math.random() * 2), l, l + Math.floor(Math.random() * 3)];
  },
  code: [
    ["P = tổng dồn của nums", "P = running totals of nums"],
    "if best_one <= 0: return best_one",
    "prev = [0] * (n + 1)",
    ["for _ in range(m):                 # thêm một lượt đoạn", "for _ in range(m):                 # one more stretch"],
    "    for i in range(1, n + 1):",
    ["        t = i - l vào hàng đợi, đuổi các khóa nhỏ hơn", "        push t = i - l, dropping smaller keys behind"],
    ["        bỏ đầu hàng đợi nếu đã xa hơn r", "        drop the front if it is further than r"],
    ["        # khóa của t là prev[t] - P[t]", "        # the key of t is prev[t] - P[t]"],
    "        cur[i] = max(cur[i - 1], P[i] + key(front))",
    "    prev = cur",
    "return prev[n]",
  ],

  record([nums, m, l, r]) {
    const n = nums.length, steps = [], N = (x) => x < 0 ? "−" + -x : "" + x, es = (x) => (x === 1 ? "" : "s"), P = [0]; for (const x of nums) P.push(P[P.length - 1] + x);
    let one = -Infinity, oneAt = null; for (let i = l; i <= n; i++) for (let t = Math.max(0, i - r); t <= i - l; t++) if (P[i] - P[t] > one) { one = P[i] - P[t]; oneAt = [[t, i - 1]]; }
    const F = [Array(n + 1).fill(0)], back = [null], log = []; if (one > 0) for (let j = 1; j <= m; j++) { const prev = F[j - 1], cur = Array(n + 1).fill(0), b = Array(n + 1).fill(null), key = prev.map((x, t) => x - P[t]), q = []; for (let i = 1; i <= n; i++) { cur[i] = cur[i - 1]; const t = i - l, gone = []; if (t >= 0) { while (q.length && key[q[q.length - 1]] <= key[t]) gone.push(q.pop()); q.push(t); } let old = null; while (q.length && q[0] < i - r) old = q.shift(); const cand = q.length ? key[q[0]] + P[i] : null; if (cand !== null && cand > cur[i]) { cur[i] = cand; b[i] = q[0]; } if (n <= 12 && m <= 6) log.push({ j, i, q: [...q], gone, old, cand, skip: cur[i - 1], key, prev, cur: cur.map((x, z) => z <= i ? x : null), take: b[i] !== null }); } F.push(cur); back.push(b); }
    const answer = one <= 0 ? one : F[m][n], pick = one <= 0 ? oneAt : (() => { const o = []; let i = n, j = m; while (i > 0 && j > 0) { if (back[j][i] === null) { if (F[j][i] === F[j][i - 1]) i--; else j--; } else { o.unshift([back[j][i], i - 1]); i = back[j][i]; j--; } } return o; })();
    if (n <= 9) { let b = -Infinity; const go = (i, left, s, any) => { if (any) b = Math.max(b, s); if (!left) return; for (let t = i; t < n; t++) for (let e = t + l; e <= Math.min(n, t + r); e++) go(e, left - 1, s + P[e] - P[t], true); }; go(0, m, 0, false); if (b !== answer) throw new Error("the layers differ from trying every choice"); }
    const greedy = (() => { const u = Array(n).fill(false), o = []; let s = 0; for (let k = 0; k < Math.min(m, 50); k++) { let b = null; for (let i = 0; i < n; i++) for (let j = i; j < n && j - i < r && !u[j]; j++) if (j - i + 1 >= l && (!b || P[j + 1] - P[i] > b[0])) b = [P[j + 1] - P[i], i, j]; if (!b || o.length && b[0] <= 0) break; s += b[0]; o.push([b[1], b[2]]); for (let i = b[1]; i <= b[2]; i++) u[i] = true; } return { s, o: o.sort((a, b) => a[0] - b[0]) }; })();
    const push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text, ...extra }); }, sums = (o) => o.map(([a, b]) => N(P[b + 1] - P[a])).join(" + ").replace(/\+ −/g, "− "), rule = l === r ? [`dài đúng ${l}`, `exactly ${l} long`] : [`dài ${l} đến ${r}`, `${l} to ${r} long`], worse = greedy.s < answer, chip = [{ c: "g2", t: [`Tổng: <strong>${N(answer)}</strong>`, `Sum: <strong>${N(answer)}</strong>`] }];

    push(0, ["Chọn vài đoạn không chồng nhau", "Pick a few stretches that do not overlap"], [`Chọn từ 1 đến <b>${m}</b> đoạn liền nhau, mỗi đoạn ${rule[0]}, không đoạn nào chồng lên nhau. Tổng của chúng phải lớn nhất.`, `Pick 1 to <b>${m}</b> stretch${m === 1 ? "" : "es"} of neighbours, each ${rule[1]}, none overlapping. Their total should be as large as possible.`], {});
    push(0, [`Tổng lớn nhất: ${N(answer)}`, `Largest total: ${N(answer)}`], [`Cách tốt nhất dùng ${pick.length} đoạn: ${sums(pick)}${pick.length > 1 ? ` = <b>${N(answer)}</b>` : ""}.`, `The best choice uses ${pick.length} stretch${pick.length === 1 ? "" : "es"}: ${sums(pick)}${pick.length > 1 ? ` = <b>${N(answer)}</b>` : ""}.`], { segs: pick });
    push(1, ["Lấy đoạn tốt nhất trước?", "Take the best stretch first?"], worse ? [`Lấy đoạn lớn nhất, rồi đoạn lớn nhất trong phần còn lại: ${sums(greedy.o)} = <b>${N(greedy.s)}</b>, kém <b>${N(answer)}</b>. Đoạn đầu tiên có thể <b>cắt ngang</b> hai đoạn tốt khác.`, `Take the largest stretch, then the largest in what is left: ${sums(greedy.o)} = <b>${N(greedy.s)}</b>, short of <b>${N(answer)}</b>. The first one can <b>cut across</b> two other good ones.`] : ["Lấy đoạn lớn nhất, rồi đoạn lớn nhất trong phần còn lại: ở đây tình cờ đúng. Nhưng nói chung đoạn đầu tiên có thể <b>cắt ngang</b> hai đoạn tốt khác.", "Take the largest stretch, then the largest in what is left: it happens to work here. But in general the first one can <b>cut across</b> two other good ones."], { segs: greedy.o, bad: worse });
    push(1, ["Thử mọi chỗ bắt đầu?", "Try every start?"], ["Với mỗi chỗ kết thúc và mỗi lượt đoạn, thử hết các chỗ bắt đầu: 1.000 × 1.000 × 1.000 = <b>1 tỉ</b> bước. Quá chậm.", "For every end and every stretch allowed, trying all starts takes 1,000 × 1,000 × 1,000 = <b>1 billion</b> steps. Too slow."], {});
    if (one <= 0) push(2, ["Không đoạn nào có tổng dương", "No stretch is positive"], [`Đoạn tốt nhất cũng chỉ được ${N(one)}. Thêm đoạn chỉ thiệt, mà phải chọn ít nhất một, nên lấy đúng đoạn đó: <b>${N(answer)}</b>.`, `Even the best stretch gives only ${N(one)}. More of them only hurts, and we must pick at least one, so take just that: <b>${N(answer)}</b>.`], { segs: oneAt, calc: chip, lines: [1] });
    else {
      push(2, ["Mỗi lượt cho thêm một đoạn", "Each round allows one more"], [`Gọi f là tổng tốt nhất tới từng vạch giữa các số. Lượt đầu chưa được đoạn nào nên toàn 0. Mỗi lượt sau được dùng <b>thêm một đoạn</b>; cần ${m} lượt.`, `Let f be the best total up to each gap between numbers. With no stretch allowed it is all 0. Each round allows <b>one more stretch</b>; we need ${m}.`], { t: { P, prev: F[0], key: null, cur: null, j: 1 }, lines: [0, 2, 3] });
      push(2, ["Tách riêng phần của chỗ bắt đầu", "Separate the part of the start"], ["Đoạn từ vạch t tới vạch i cho f cũ[t] + P[i] − P[t]. Phần P[i] ai cũng như nhau, nên chỉ cần tìm t có <b>khóa f cũ[t] − P[t] lớn nhất</b> trong cửa sổ cho phép.", "A stretch from gap t to gap i gives old f[t] + P[i] − P[t]. P[i] is the same for all, so we only need the t with the <b>largest key, old f[t] − P[t]</b>, inside the allowed window."], { t: { P, prev: F[0], key: F[0].map((x, t) => x - P[t]), cur: null, j: 1 }, lines: [7] });
      for (const e of log) { const w = [Math.max(0, e.i - r), e.i - l], has = e.q.length > 0; push(2, [`Lượt ${e.j}, vạch ${e.i}: ${N(e.cur[e.i])}`, `Round ${e.j}, gap ${e.i}: ${N(e.cur[e.i])}`], !has ? [`Chưa đủ chỗ cho một đoạn dài ${l}, nên giữ nguyên ${N(e.skip)}.`, `Not enough room for a stretch of ${l}, so keep ${N(e.skip)}.`] : [`${e.gone.length ? `Khóa mới ${N(e.key[w[1]])} đuổi ${e.gone.length} khóa không lớn hơn. ` : ""}${e.old !== null ? `Vạch ${e.old} đã quá xa, bỏ. ` : ""}Khóa lớn nhất là ${N(e.key[e.q[0]])} ở vạch ${e.q[0]}: ${N(P[e.i])} ${e.key[e.q[0]] < 0 ? "−" : "+"} ${Math.abs(e.key[e.q[0]])} = <b>${N(e.cand)}</b>. ${e.take ? `Hơn ${N(e.skip)}, nên kết thúc một đoạn ở đây.` : `Không hơn ${N(e.skip)}, nên bỏ qua số này.`}`, `${e.gone.length ? `The new key ${N(e.key[w[1]])} drops ${e.gone.length} that ${e.gone.length === 1 ? "is" : "are"} no larger. ` : ""}${e.old !== null ? `Gap ${e.old} is too far, drop it. ` : ""}The largest key is ${N(e.key[e.q[0]])} at gap ${e.q[0]}: ${N(P[e.i])} ${e.key[e.q[0]] < 0 ? "−" : "+"} ${Math.abs(e.key[e.q[0]])} = <b>${N(e.cand)}</b>. ${e.take ? `That beats ${N(e.skip)}, so a stretch ends here.` : `That does not beat ${N(e.skip)}, so skip this number.`}`], { t: { P, prev: e.prev, key: e.key, cur: e.cur, j: e.j, i: e.i, win: has ? w : null, q: e.q }, segs: e.take ? [[e.q[0], e.i - 1]] : undefined, lines: has ? [4, 5, 6, 8] : [4, 8] }); }
    }
    push(3, [`Tổng lớn nhất: ${N(answer)}`, `Largest total: ${N(answer)}`], [`${one <= 0 ? "Lấy một đoạn duy nhất" : `Đọc ô cuối của lượt ${m}`}: <b>${N(answer)}</b>.`, `${one <= 0 ? "Take a single stretch" : `Read the last cell of round ${m}`}: <b>${N(answer)}</b>.`], { segs: pick, calc: chip, lines: [one <= 0 ? 1 : 10] });
    push(3, ["Chi phí", "Cost"], ["Trong mỗi lượt, mỗi vạch vào và ra hàng đợi một lần: O(n). Cả thảy <b>O(n · m)</b>, 1 triệu bước. Bộ nhớ O(n).", "In each round every gap enters and leaves the deque once: O(n). In all <b>O(n · m)</b>, 1 million steps. Memory is O(n)."], { segs: pick });
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi phải lấy lớn nhất trên một <b>cửa sổ trượt</b>, hãy tách phần chỉ phụ thuộc chỗ bắt đầu thành khóa, rồi giữ khóa trong <b>hàng đợi giảm dần</b>.", "When you need a maximum over a <b>sliding window</b>, separate the part that depends only on the start into a key, and keep the keys in a <b>decreasing deque</b>."], { segs: pick });
    return { nums, n, m, l, r, answer, steps };
  },

  draw(st, g, { nums, n, m, l, r }) {
    const { W } = g, side = W >= 640, lab = side ? 78 : 42, t = st.t, a = Math.min(side ? 68 : 46, (W - lab - 36) / n), x0 = t ? W / 2 - (n * a + lab) / 2 + lab : W / 2 - n * a / 2, G = (i) => x0 + i * a, B = Math.min(38, a - 5), N = (x) => x < 0 ? "−" + -x : "" + x, y = t ? 26 : 100, fs = (v, w, z) => Math.min(z, w * 1.6 / String(v).length), inside = (i) => (st.segs || []).some(([p, q]) => i >= p && i <= q), col = st.bad ? "red" : "g2";
    (st.segs || []).forEach(([p, q], z) => g.box("seg" + z, (G(p) + G(q + 1)) / 2, y, (q - p + 1) * a - 1, 42, { c: col, fill: "tint", r: 9, layer: 0 }));
    nums.forEach((v, i) => g.box("n" + i, G(i) + a / 2, y, B, 30, { t: N(v), size: fs(N(v), B, 16), bold: true, r: 7, c: inside(i) ? col : "g0", fill: "pane", dim: (t?.i ? i >= t.i : st.segs && !inside(i)) && .5 }));
    if (!t) g.text("cap", W / 2, y + 46, [`tối đa ${m} đoạn, mỗi đoạn dài ${l === r ? l : `${l} đến ${r}`}`, `at most ${m}, each ${l === r ? l : `${l} to ${r}`} long`], { size: side ? 14 : 13, c: "soft" });
    else {
      const w = Math.min(a - 4, 40), rows = [["P", ["P", "P"], t.P, 72, "g0"], ["f", ["f cũ", "old f"], t.prev, 108, "g0"], ["k", ["khóa", "key"], t.key, 152, "g3"], ["c", [`f lượt ${t.j}`, `f, no. ${t.j}`].map((s, z) => side ? s : z ? "new f" : "f mới"), t.cur, 200, "g2"]];
      if (t.win) g.box("win", (G(t.win[0]) + G(t.win[1])) / 2, 152, (t.win[1] - t.win[0]) * a + w + 8, 40, { c: "g1", fill: "tint", dash: true, r: 9, layer: 0 });
      rows.forEach(([k, name, vals, yy, c]) => { g.text("l" + k, x0 - w / 2 - 6, yy, name, { a: "end", size: 13, bold: true, c }); for (let i = 0; i <= n; i++) { const v = vals?.[i], none = v === null || v === undefined, q = k === "k" && t.q?.includes(i), front = q && t.q[0] === i, now = k === "c" && t.i === i, src = k === "P" && t.i === i && t.win; g.box(k + i, G(i), yy, w, 26, { t: none ? "" : N(v), size: fs(none ? "" : N(v), w, 14), bold: front || now || src, r: 5, c: none ? "line" : front ? "g1" : q ? "g3" : now ? "g2" : src ? "g1" : k === "k" && t.win ? "line" : c, fill: front || now ? "solid" : q || src ? "tint" : "pane" }); } });
      g.text("cap", W / 2, 232, t.win ? ["khung cam: cửa sổ, tím: còn trong hàng đợi", "orange frame: window, purple: in the deque"] : ["mỗi ô nằm ở một vạch giữa các số", "each cell sits at a gap between numbers"], { size: side ? 14 : 12.5, c: "soft" });
    }
    g.text("floor", 0, 236, "");
  },
};
