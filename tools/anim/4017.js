const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4017, Peaks in Array II. Each segment tree node keeps its count, its first peak and its last peak; when two halves join, every crossing pair is good except those with no peak on either side of the seam. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a segment tree visualizer with point updates.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 3, 2, 4, 1, 2, 5, 3], [[1, 0, 7], [2, 3, 0], [1, 0, 5]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 6, 2, 7, 1], [[1, 1, 3], [2, 3, 0], [1, 0, 4]]] },
    flat: { name: ["Tạo ra một đỉnh", "Making a peak"], input: [[5, 5, 5, 5], [[1, 0, 3], [2, 1, 9], [1, 0, 3]]] },
  },
  random() {
    const n = 5 + Math.floor(Math.random() * 4), v = () => Math.floor(Math.random() * 10), ask = () => { const l = Math.floor(Math.random() * 3); return [1, l, Math.min(n - 1, l + 3 + Math.floor(Math.random() * (n - 3)))]; };
    return [Array.from({ length: n }, v), [ask(), [2, 1 + Math.floor(Math.random() * (n - 2)), v()], ask()]];
  },
  code: [
    ["# mỗi nút: số đoạn tốt, đỉnh đầu, đỉnh cuối", "# each node: good count, first peak, last peak"],
    "def merge(A, B):",
    ["    # xấu: không có đỉnh nào trước hoặc sau chỗ nối", "    # bad: no peak on either side of the seam"],
    ["    bad_i = từ đỉnh cuối của A tới hết A", "    bad_i = from A's last peak to A's end"],
    ["    bad_j = từ đầu B tới đỉnh đầu của B", "    bad_j = from B's start to B's first peak"],
    "    return A.good + B.good + len(A) * len(B) - bad_i * bad_j",
    ["build tree by merging leaves", "build tree by merging leaves"],
    "for t, x, y in queries:",
    ["    if t == 1: answer.append(merge nodes covering [x, y])", "    if t == 1: answer.append(merge nodes covering [x, y])"],
    ["    else: nums[x] = y; refresh leaves x-1, x, x+1", "    else: nums[x] = y; refresh leaves x-1, x, x+1"],
    "return answer",
  ],

  record([input, queries]) {
    const nums = [...input], n = nums.length, steps = [], es = (x) => (x === 1 ? "" : "s"), peak = (a, i) => i > 0 && i < n - 1 && a[i] > a[i - 1] && a[i] > a[i + 1], brute = (a, l, r) => { let c = 0; for (let i = l; i <= r; i++) { let has = false; for (let j = i + 1; j <= r; j++) { if (has) c++; if (peak(a, j)) has = true; } } return c; };
    const merge = (A, B) => { const la = A.hi - A.lo + 1, lb = B.hi - B.lo + 1, bi = A.lp < 0 ? la : A.hi - A.lp + 1, bj = B.fp < 0 ? lb : B.fp - B.lo + 1; return { lo: A.lo, hi: B.hi, good: A.good + B.good + la * lb - bi * bj, fp: A.fp < 0 ? B.fp : A.fp, lp: B.lp < 0 ? A.lp : B.lp, h: Math.max(A.h, B.h) + 1, A, B, la, lb, bi, bj }; }, build = (a, l, r) => { if (l === r) { const p = peak(a, l) ? l : -1; return { lo: l, hi: l, good: 0, fp: p, lp: p, h: 0 }; } const m = (l + r) >> 1; return merge(build(a, l, m), build(a, m + 1, r)); };
    const flat = (t, out = []) => { if (t.h) { flat(t.A, out); flat(t.B, out); out.push(t); } return out; }, cover = (t, l, r) => l <= t.lo && t.hi <= r ? [t] : [...(l <= t.A.hi ? cover(t.A, l, r) : []), ...(r >= t.B.lo ? cover(t.B, l, r) : [])], id = (t) => `${t.lo}-${t.hi}`, peaks = (a) => a.map((_, i) => i).filter((i) => peak(a, i));
    const snap = (root) => ({ nums: [...nums], peaks: peaks(nums), nodes: flat(root).map((t) => ({ lo: t.lo, hi: t.hi, h: t.h, good: t.good, fp: t.fp, lp: t.lp })) }), push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text, ...extra }); };
    let root = build(nums, 0, n - 1); const base = snap(root), q0 = queries.find((q) => q[0] === 1) || [1, 0, n - 1], [, l0, r0] = q0, first = queries.indexOf(q0) <= queries.findIndex((q) => q[0] === 2) || !queries.some((q) => q[0] === 2) ? brute(nums, l0, r0) : null, l1 = first === null ? 0 : l0, r1 = first === null ? n - 1 : r0, real = brute(nums, l1, r1), P = base.peaks, inP = P.filter((k) => k > l1 && k < r1), naive = inP.reduce((s, k) => s + (k - l1) * (r1 - k), 0), done = [];
    const none = { ...base, nodes: [] };

    push(0, ["Đoạn có đỉnh nằm hẳn bên trong", "Ranges with a peak strictly inside"], [`<b>Đỉnh</b> là số lớn hơn cả hai số bên cạnh (tam giác tím). Một đoạn được đếm khi có ít nhất một đỉnh nằm bên trong, <b>không ở hai mép</b>.`, `A <b>peak</b> is larger than both neighbours (purple triangle). A range counts when at least one peak lies inside it, <b>not at its two ends</b>.`], { ...none, done: [] });
    push(0, ["Hai loại lệnh xen kẽ", "Two kinds of commands"], [`Lệnh <b>hỏi</b>: trong khoảng l đến r có bao nhiêu đoạn như vậy? Lệnh <b>đổi</b>: sửa một số. Ví dụ từ ${l1} đến ${r1} lúc đầu có <b>${real}</b> đoạn.`, `An <b>ask</b>: how many such ranges lie between l and r? A <b>set</b>: change one number. For example, from ${l1} to ${r1} there are <b>${real}</b> at the start.`], { ...none, done: [], range: [l1, r1] });
    push(1, ["Cộng theo từng đỉnh?", "Add up peak by peak?"], naive !== real ? [`Đỉnh ở k nằm trong (k − l) × (r − k) đoạn. Cộng ${inP.length} đỉnh được <b>${naive}</b>, nhưng đúng là <b>${real}</b>: đoạn chứa hai đỉnh bị <b>đếm hai lần</b>.`, `A peak at k lies in (k − l) × (r − k) ranges. Adding ${inP.length} peaks gives <b>${naive}</b>, but the truth is <b>${real}</b>: a range with two peaks is <b>counted twice</b>.`] : [`Đỉnh ở k nằm trong (k − l) × (r − k) đoạn. Ở đây có ${inP.length} đỉnh nên tình cờ đúng (${real}). Khi có hai đỉnh, đoạn chứa cả hai sẽ bị <b>đếm hai lần</b>.`, `A peak at k lies in (k − l) × (r − k) ranges. With ${inP.length} peak${es(inP.length)} here it happens to be right (${real}). With two peaks, a range holding both is <b>counted twice</b>.`], { ...none, done: [], range: [l1, r1] });
    push(1, ["Mỗi lần hỏi đếm lại hết?", "Recount on every ask?"], ["100.000 số có khoảng 5 tỉ đoạn, lại hỏi tới 100.000 lần. Quá chậm, mà mảng còn bị sửa liên tục.", "100,000 numbers have about 5 billion ranges, asked up to 100,000 times. Too slow, and the array keeps changing."], { ...none, done: [] });
    const t = root;
    push(2, ["Ghép hai nửa: đếm phần vắt qua", "Join two halves: count what crosses"], [`Đoạn bắt đầu ở nửa trái và kết thúc ở nửa phải: có ${t.la} × ${t.lb} đoạn. Đoạn <b>xấu</b> khi đầu trái nằm từ <b>đỉnh cuối</b> của nửa trái trở đi (cam: ${t.bi}) và đầu phải không vượt quá <b>đỉnh đầu</b> của nửa phải (xanh lá: ${t.bj}). Vậy tốt là ${t.la} × ${t.lb} − ${t.bi} × ${t.bj} = <b>${t.la * t.lb - t.bi * t.bj}</b>.`, `Ranges that start in the left half and end in the right one: ${t.la} × ${t.lb}. One is <b>bad</b> when it starts at or after the left half's <b>last peak</b> (orange: ${t.bi}) and ends at or before the right half's <b>first peak</b> (green: ${t.bj}). So ${t.la} × ${t.lb} − ${t.bi} × ${t.bj} = <b>${t.la * t.lb - t.bi * t.bj}</b> are good.`], { ...none, done: [], seam: [t.A.hi, t.A.hi - t.bi + 1, t.B.lo + t.bj - 1], lines: [1, 2, 3, 4, 5] });
    const all = flat(root);
    for (let h = 1; h <= root.h; h++) { const now = all.filter((x) => x.h === h), x = now[now.length - 1]; push(2, h === root.h ? ["Ghép tới gốc", "Join up to the root"] : [`Dựng cây, tầng ${h}`, `Build the tree, level ${h}`], h === 1 && !now.some((y) => y.good) ? ["Mỗi nút nhớ ba thứ: <b>số đoạn tốt</b> ở giữa, <b>đỉnh đầu</b> bên trái và <b>đỉnh cuối</b> bên phải. Hai số thì chưa có đoạn nào tốt.", "Each node keeps three things: the <b>good count</b> in the middle, its <b>first peak</b> on the left and its <b>last peak</b> on the right. Two numbers hold no good range yet."] : [`Ví dụ nút ${x.lo} đến ${x.hi}: ${x.A.good} + ${x.B.good} + ${x.la} × ${x.lb} − ${x.bi} × ${x.bj} = <b>${x.good}</b>.`, `For example node ${x.lo} to ${x.hi}: ${x.A.good} + ${x.B.good} + ${x.la} × ${x.lb} − ${x.bi} × ${x.bj} = <b>${x.good}</b>.`], { ...base, nodes: base.nodes.filter((y) => y.h <= h), now: now.map(id), done: [], lines: [0, 5, 6] }); }
    const answer = [];
    queries.forEach(([kind, x, y], i) => {
      if (kind === 1) {
        const c = cover(root, x, y), r = c.reduce((a, b) => merge(a, b)); if (r.good !== brute(nums, x, y)) throw new Error("joined nodes differ from counting every range"); answer.push(r.good); done.push(r.good);
        push(2, [`Hỏi ${x} đến ${y}: ${r.good}`, `Ask ${x} to ${y}: ${r.good}`], c.length === 1 ? [`Có sẵn một nút phủ đúng khoảng này, đọc luôn: <b>${r.good}</b>.`, `One node covers exactly this range, so just read it: <b>${r.good}</b>.`] : [`Khoảng này gồm ${c.length} mảnh có sẵn: ${c.map((e) => e.lo === e.hi ? e.lo : `${e.lo}–${e.hi}`).join(", ")}. Ghép từ trái sang, lần cuối là ${r.A.good} + ${r.B.good} + ${r.la} × ${r.lb} − ${r.bi} × ${r.bj} = <b>${r.good}</b>.`, `This range is made of ${c.length} ready pieces: ${c.map((e) => e.lo === e.hi ? e.lo : `${e.lo}–${e.hi}`).join(", ")}. Join left to right; the last join is ${r.A.good} + ${r.B.good} + ${r.la} × ${r.lb} − ${r.bi} × ${r.bj} = <b>${r.good}</b>.`], { ...snap(root), range: [x, y], use: c.map(id), q: i, done: [...done], lines: [7, 8] });
      } else {
        const old = nums[x], before = peaks(nums); nums[x] = y; root = build(nums, 0, n - 1); done.push("ok"); const after = peaks(nums), lost = before.filter((k) => !after.includes(k)), got = after.filter((k) => !before.includes(k)), touch = [x - 1, x, x + 1].filter((k) => k >= 0 && k < n), now = flat(root).filter((e) => touch.some((k) => e.lo <= k && k <= e.hi)).map(id), say = (l) => [lost.length ? [`mất đỉnh ở ${lost.join(", ")}`, `the peak at ${lost.join(", ")} is gone`][l] : "", got.length ? [`thêm đỉnh ở ${got.join(", ")}`, `there is a new peak at ${got.join(", ")}`][l] : ""].filter(Boolean).join(l ? " and " : ", ");
        push(2, [`Đổi vị trí ${x} thành ${y}`, `Set position ${x} to ${y}`], [`Từ ${old} thành ${y}: chỉ ba vị trí ${touch.join(", ")} có thể đổi trạng thái đỉnh. ${lost.length + got.length ? `Kết quả: ${say(0)}.` : "Lần này không đỉnh nào đổi."} Chỉ ghép lại các nút phía trên chúng (cam).`, `From ${old} to ${y}: only positions ${touch.join(", ")} can gain or lose a peak. ${lost.length + got.length ? `Here ${say(1)}.` : "This time no peak changes."} Rejoin only the nodes above them (orange).`], { ...snap(root), at: x, now, q: i, done: [...done], lines: [7, 9] });
      }
    });
    const last = snap(root);
    push(3, [`Các câu trả lời: ${answer.join(", ")}`, `The answers: ${answer.join(", ")}`], ["Mỗi lệnh hỏi cho một số, theo đúng thứ tự đã hỏi.", "Each ask gives one number, in the order they were asked."], { ...last, done: [...done], lines: [10] });
    push(3, ["Chi phí", "Cost"], ["Mỗi lệnh chỉ chạm vài nút trên mỗi tầng của cây: <b>O(log n)</b>. Tổng cộng O((n + q) log n), bộ nhớ O(n).", "Each command touches only a few nodes per level: <b>O(log n)</b>. In total O((n + q) log n), with O(n) memory."], { ...last, done: [...done] });
    push(3, ["Điều nên nhớ", "What to remember"], ["Muốn dùng cây phân đoạn, hãy hỏi: <b>ghép hai nửa cần biết gì?</b> Ở đây chỉ cần đỉnh cuối bên trái và đỉnh đầu bên phải. Đếm cái <b>xấu</b> rồi trừ đi thì không sợ đếm trùng.", "For a segment tree, ask: <b>what do we need to join two halves?</b> Here just the left's last peak and the right's first one. Counting the <b>bad</b> ones and subtracting avoids double counting."], { ...last, done: [...done] });
    return { n, queries, answer, steps, top: Math.max(1, ...input, ...queries.filter((q) => q[0] === 2).map((q) => q[2])), H: root.h };
  },

  draw(st, g, { n, queries, top, H }) {
    const { W } = g, side = W >= 640, a = Math.min(side ? 78 : 56, (W - 6) / n), x0 = W / 2 - n * a / 2, X = (i) => x0 + (i + .5) * a, foot = 104, bw = a - (a > 30 ? 12 : 5), hh = (v) => 22 + v / top * 46, th = 36, ty = foot + 28;
    if (st.range) g.box("range", (X(st.range[0]) + X(st.range[1])) / 2, foot / 2 + 11, (st.range[1] - st.range[0] + 1) * a - 2, foot + 14, { c: "g0", fill: "tint", r: 8, layer: 0 });
    st.nums.forEach((v, i) => {
      const s = st.seam, bi = s && i >= s[1] && i <= s[0], bj = s && i > s[0] && i <= s[2], pk = st.peaks.includes(i), h = hh(v);
      g.box("n" + i, X(i), foot - h / 2, bw, h, { t: v, size: Math.min(17, a * .42), bold: true, r: 5, c: st.at === i ? "red" : bi ? "g1" : bj ? "g2" : pk ? "g3" : "g0", fill: st.at === i ? "solid" : bi || bj || pk ? "tint" : "pane", dim: st.range && (i < st.range[0] || i > st.range[1]) && .4 });
      if (pk) g.text("k" + i, X(i), foot - h - 9, "▲", { size: 13, c: "g3" });
      g.text("i" + i, X(i), foot + 11, i, { size: Math.min(12, a * .35), c: "soft" });
    });
    if (st.seam) { const x = X(st.seam[0]) + a / 2; g.line("seam", x, 14, x, foot + 14, { c: "red", w: 2.5, dash: true }); g.text("cap", W / 2, ty + 14, ["cam và xanh lá: hai đầu của đoạn xấu", "orange and green: ends of a bad range"], { size: side ? 14 : 13, c: "soft" }); }
    st.nodes.forEach((t) => {
      const key = `${t.lo}-${t.hi}`, x = (X(t.lo) + X(t.hi)) / 2, w = (t.hi - t.lo + 1) * a - 6, y = ty + (t.h - .5) * th - 4, use = st.use?.includes(key), now = st.now?.includes(key), c = use ? "g2" : now ? "g1" : "line";
      g.box("t" + key, x, y, w, th - 6, { t: t.good, size: 16, bold: true, r: 6, c, fill: use || now ? "tint" : "pane", on: use });
      if (t.fp >= 0) { g.text("f" + key, x - w / 2 + 6, y, `▲${t.fp}`, { a: "start", size: 11, c: "g3" }); g.text("l" + key, x + w / 2 - 6, y, `▲${t.lp}`, { a: "end", size: 11, c: "g3" }); }
    });
    if (st.use) st.use.forEach((u) => { const [l, r] = u.split("-").map(Number); if (l === r) g.line("u" + l, X(l) - bw / 2, foot + 21, X(l) + bw / 2, foot + 21, { c: "g2", w: 4 }); });
    const y = ty + H * th + 22, m = queries.length, b = Math.min(side ? 150 : 104, (W - 4) / m);
    queries.forEach(([k, x, v], i) => { const d = st.done[i], ok = d !== undefined, name = k === 1 ? [`hỏi ${x}–${v}`, `ask ${x}–${v}`] : [`đổi ${x}: ${v}`, `set ${x}: ${v}`]; g.box("q" + i, W / 2 + (i - (m - 1) / 2) * b, y, b - 6, 32, { t: ok && k === 1 ? [`${name[0]} = ${d}`, `${name[1]} = ${d}`] : ok ? [`${name[0]} ✓`, `${name[1]} ✓`] : name, size: Math.min(14, b * .125), bold: ok, r: 7, c: ok ? "g2" : "g0", fill: ok ? "solid" : "pane" }); });
    g.text("floor", 0, y + 18, "");
  },
};
