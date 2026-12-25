const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1673, Find the Most Competitive Subsequence. Early positions matter most. When a smaller number arrives, drop the larger ones at the end of the pick, as long as enough numbers remain to fill all k places. Viewers play, pause, step or scrub, switch language, change speed and try random arrays and k.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 9, 1, 8, 7, 2], 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 5, 2, 6], 2] },
    ex1: { name: ["Không được bỏ số nào", "Nothing may be dropped"], input: [[5, 4, 2, 1], 4] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 9); return [arr(n, () => r(0, 9)), r(1, n)];
  },
  code: [
    ["giữ = [ ]", "kept = [ ]"],
    ["với i = 0, 1, …     (x = số[i]):", "for i = 0, 1, …     (x = nums[i]):"],
    ["    trong khi số cuối của giữ > x     và bỏ nó đi vẫn đủ k số:", "    while the last kept > x     and k is still reachable without it:"],
    ["        bỏ số cuối", "        drop the last"],
    ["    nếu giữ chưa đủ k:     thêm x", "    if fewer than k kept:     add x"],
    ["trả về giữ", "return kept"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, S = [], T = []; A.forEach((x, i) => { const out = []; let stuck = false; while (S.length && A[S[S.length - 1]] > x) { if (S.length - 1 + n - i >= k) out.push(S.pop()); else { stuck = true; break; } } const add = S.length < k; if (add) S.push(i); if (n <= 10) T.push({ i, x, out, stuck, add, S: S.slice() }); }); const answer = S.map((i) => A[i]), sm = n <= 10 && Math.max(...A) <= 999, sh = k <= 10 ? answer.join(", ") : "…", kk = A.map((v, i) => [v, i]).sort((p, q) => p[0] - q[0] || p[1] - q[1]).slice(0, k).map((p) => p[1]).sort((p, q) => p - q), kv = kk.map((i) => A[i]), bad = kv.join() !== answer.join();
    push(0, [`Giữ lại ${num(k)} số, đúng thứ tự`, `Keep ${numE(k)} number${es(k)}, in order`], ["Dãy giữ lại phải <b>nhỏ nhất</b> khi so từ trái sang: chỗ khác nhau <b>đầu tiên</b> quyết định.", "The kept list must be the <b>smallest</b> when compared left to right: the <b>first</b> difference decides."], { S: [] });
    push(0, k <= 6 ? [`Tốt nhất: ${sh}`, `The best: ${sh}`] : ["Dãy tốt nhất", "The best list"], [`Giữ ${num(k)} trong ${num(n)} số.`, `Keep ${numE(k)} of ${numE(n)} number${es(n)}.`], { S });
    push(1, [`Lấy ${num(k)} số nhỏ nhất?`, `Take the ${numE(k)} smallest?`], bad && k <= 10 ? [`Được <b>${kv.join(", ")}</b>, lớn hơn ${sh}: ngay chỗ khác nhau đầu tiên đã thua.`, `That gives <b>${kv.join(", ")}</b>, larger than ${sh}: it already loses at the first difference.`] : ["Ở đây thì trùng, nhưng nói chung <b>vị trí đứng trước</b> mới là quan trọng nhất.", "It matches here, but in general the <b>earlier position</b> matters most."], { S: kk, bad: bad });
    push(2, ["Số nhỏ tới thì đuổi số lớn", "A small arrival pushes out larger ones"], ["Gặp x nhỏ hơn số cuối đang giữ: <b>bỏ số cuối</b>, cho x lên đứng trước. Chỉ cần còn đủ số để lấp k chỗ.", "When x is smaller than the last kept, <b>drop that one</b> so x moves forward. Just keep enough numbers to fill k places."], { S: [], lines: [0] });
    if (sm) T.forEach((t) => push(2, t.out.length ? [`${t.x} đuổi ${t.out.map((j) => A[j]).join(", ")}`, `${t.x} pushes out ${t.out.map((j) => A[j]).join(", ")}`] : t.add ? [`Thêm ${t.x}`, `Add ${t.x}`] : [`Bỏ qua ${t.x}`, `Skip ${t.x}`], t.stuck && t.add ? [`Muốn bỏ số lớn hơn nhưng sau đó <b>không còn đủ</b> số để lấp ${k} chỗ. Đành thêm ${t.x}.`, `A larger one is there, but dropping it would leave <b>too few</b> for ${k} places. So just add ${t.x}.`] : t.out.length ? [`Còn ${n - t.i} số kể từ đây, vẫn đủ lấp ${k} chỗ.`, `${n - t.i} number${es(n - t.i)} left from here, still enough for ${k} place${es(k)}.`] : t.add ? ["Số cuối đang giữ không lớn hơn nó.", "The last kept is not larger."] : [`Đã đủ ${k} số và nó không nhỏ hơn số cuối.`, `Already ${k} kept, and it is not smaller than the last.`], { S: t.S, i: t.i, out: t.out, lines: t.out.length ? [1, 2, 3, 4] : [1, 4] })); else push(2, ["Một lượt từ trái sang", "One pass from the left"], ["Mỗi số vào và ra nhiều nhất một lần.", "Each number enters and leaves at most once."], { S, lines: [1, 2, 3, 4] });
    end([k <= 10 ? `Dãy nhỏ nhất: <b>${sh}</b>.` : `Đã chọn xong ${num(k)} số.`, k <= 10 ? `The smallest list: <b>${sh}</b>.` : `All ${numE(k)} numbers chosen.`], ["Mỗi số vào ra một lần: <b>O(n)</b>.", "Each number in and out once: <b>O(n)</b>."], ["Cần dãy nhỏ nhất khi <b>được phép bỏ bớt</b>? Dùng ngăn xếp tăng dần, và nhớ kiểm tra còn đủ số.", "Need the smallest list <b>while dropping some</b>? Use an increasing stack, and check enough remain."], { S, lines: [5] });
    return { answer, steps, A: sm ? A : [], k, n, sm, sh, answer };
  },

  draw(st, g, { A, k, n, sm, sh }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá lớn để vẽ)", "(array too large to draw)"]); else { const u = Math.min(46, (W - 14) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * u, Q = (q) => W / 2 + (q - (k - 1) / 2) * u, y0 = y + 26, y1 = y0 + 86, s = st.bad ? "red" : "g2"; A.forEach((v, i) => { const kept = st.S.includes(i), ot = st.out && st.out.includes(i); g.box("a" + i, X(i), y0, u - 5, 36, { t: String(v), size: 18, bold: true, r: 7, c: st.i === i ? "g1" : ot ? "red" : kept ? s : "line", fill: st.i === i || ot || kept ? "tint" : "pane", on: st.i === i, dim: st.i != null && i < st.i && !kept && !ot }); if (ot) g.text("x" + i, X(i), y0 + 30, "✗", { size: 15, bold: true, c: "red" }); }); g.text("lb", W / 2, y1 - 32, ["đang giữ", "kept"], { size: 14 }); for (let q = 0; q < k; q++) g.box("s" + q, Q(q), y1, u - 5, 36, { t: "", r: 7, c: "line", fill: "pane", dash: true, layer: 0 }); st.S.forEach((i, q) => g.box("k" + i, Q(q), y1, u - 5, 36, { t: String(A[i]), size: 18, bold: true, r: 7, c: s, fill: "tint", on: st.i === i })); y = y1 + 26; }
    if (st.done) ans(sh === "…" ? "✓" : sh);
    g.text("floor", 0, y, "");
  },
};
