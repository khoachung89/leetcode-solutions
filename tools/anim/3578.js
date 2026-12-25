const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3578, Count Partitions With Max-Min Difference at Most K. Look at the last block. Its possible starts form one stretch that only slides right, so the number of ways is a sum over a run of earlier answers, which prefix sums give at once. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[9, 4, 1, 3, 7, 5], 4] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 3, 4], 0] },
    ex1: { name: ["Mỗi số một đoạn", "Every number alone"], input: [[1, 10, 1, 10, 1], 8] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 8), () => r(1, 9)), r(0, 6)];
  },
  code: [
    ["dp[0] = 1,   trái = 0      (dp[i]: số cách cắt i số đầu)", "dp[0] = 1,   left = 0      (dp[i]: ways to cut the first i numbers)"],
    ["với i = 0 … n − 1:", "for i = 0 … n − 1:"],
    ["    khi (lớn nhất − nhỏ nhất của nums[trái … i]) > k:   trái += 1", "    while (max − min of nums[left … i]) > k:   left += 1"],
    ["    dp[i + 1] = dp[trái] + dp[trái + 1] + … + dp[i]      (lấy từ tổng tiền tố)", "    dp[i + 1] = dp[left] + dp[left + 1] + … + dp[i]      (from prefix sums)"],
    ["return dp[n]   (mod 10⁹ + 7)", "return dp[n]   (mod 10⁹ + 7)"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, MD = 1000000007, D = [1], S = [0, 1], X = [], N = [], T = []; let l = 0; for (let i = 0; i < n; i++) { const l0 = l; while (X.length && A[X.at(-1)] <= A[i]) X.pop(); X.push(i); while (N.length && A[N.at(-1)] >= A[i]) N.pop(); N.push(i); while (A[X[0]] - A[N[0]] > k) { l++; if (X[0] < l) X.shift(); if (N[0] < l) N.shift(); } const d = (S[i + 1] - S[l] + MD) % MD; D.push(d); S.push((S[i + 1] + d) % MD); if (T.length < 16) T.push({ i, l, l0, hi: A[X[0]], lo: A[N[0]], d }); } const answer = D[n], cut = []; for (let a = 0; a < n && n <= 12;) { let b = a, mx = A[a], mn = A[a]; while (b + 1 < n && Math.max(mx, A[b + 1]) - Math.min(mn, A[b + 1]) <= k) { b++; mx = Math.max(mx, A[b]); mn = Math.min(mn, A[b]); } cut.push([a, b]); a = b + 1; }
    push(0, ["Cắt mảng thành các đoạn \"phẳng\"", "Cut the array into \"flat\" blocks"], [`Trong mỗi đoạn, số lớn nhất trừ số nhỏ nhất <b>không quá ${num(k)}</b>.`, `In each block, largest minus smallest is <b>at most ${numE(k)}</b>.`], { cut });
    push(0, [`Có ${num(answer)} cách cắt`, `There ${answer === 1 ? "is" : "are"} ${numE(answer)} way${es(answer)}`], ["Đây là một trong các cách đó.", "This is one of them."], { cut });
    push(1, ["Thử mọi cách đặt vết cắt?", "Try every set of cuts?"], [`Có <b>2 mũ ${n - 1}</b> cách ở đây, và tăng gấp đôi với mỗi số thêm vào.`, `There are <b>2 to the ${n - 1}</b> here, doubling with every extra number.`], {});
    push(1, ["Xét mọi điểm đầu của đoạn cuối?", "Scan every start of the last block?"], ["Đúng, nhưng tốn <b>n²</b>. Các điểm đầu tốt nằm liền nhau nên có thể cộng một lần.", "Correct but <b>n²</b>. The good starts are consecutive, so they can be added in one go."], {});
    push(2, ["Hỏi về đoạn cuối", "Ask about the last block"], ["Đoạn cuối bắt đầu ở j thì phần trước có <b>dp[j]</b> cách. Cộng qua mọi j tốt.", "If the last block starts at j, the part before has <b>dp[j]</b> ways. Add over all good j."], { t: 0, lines: [0] });
    T.forEach((t) => { const ps = D.slice(t.l, t.i + 1), mv = t.l > t.l0; push(2, [`Thêm số ${num(A[t.i])}: ${num(t.d)} cách`, `Add ${numE(A[t.i])}: ${numE(t.d)} way${es(t.d)}`], [`${mv ? `Đoạn quá chênh, trái dời tới ${t.l}. ` : ""}dp[${t.i + 1}] = ${ps.length < 7 ? ps.map((v) => num(v)).join(" + ") + (ps.length > 1 ? ` = <b>${num(t.d)}</b>` : "") : `tổng ${ps.length} ô = <b>${num(t.d)}</b>`}.`, `${mv ? `Too uneven, left moves to ${t.l}. ` : ""}dp[${t.i + 1}] = ${ps.length < 7 ? ps.map((v) => numE(v)).join(" + ") + (ps.length > 1 ? ` = <b>${numE(t.d)}</b>` : "") : `sum of ${ps.length} cells = <b>${numE(t.d)}</b>`}.`], { t: t.i + 1, i: t.i, l: t.l, hi: t.hi, lo: t.lo, lines: mv ? [1, 2, 3] : [1, 3] }); });
    end([`Có <b>${num(answer)}</b> cách.`, `<b>${numE(answer)}</b> way${es(answer)}.`], ["Cửa sổ trượt cộng tổng tiền tố: <b>O(n)</b>.", "A sliding window plus prefix sums: <b>O(n)</b>."], ["Cộng dp trên <b>một khoảng liền</b>? Dùng tổng tiền tố.", "Summing dp over <b>a consecutive range</b>? Use prefix sums."], { t: n, lines: [4] });
    return { answer, steps, A, k, n, D };
  },

  draw(st, g, { A, k, n, D, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (n > 12) note("b", ["(mảng quá dài để vẽ)", "(too long to draw)"]); else { const c = Math.min(48, (W - 6) / (n + 1)), X = (i) => W / 2 + (i - n / 2) * c, on = st.i != null, big = Math.max(...A) > 999, co = ["g0", "g1", "g2", "g3", "g4"], y1 = y + 22; A.forEach((v, i) => { const q = st.cut ? st.cut.findIndex(([a, b]) => i >= a && i <= b) : -1; g.box("a" + i, (X(i) + X(i + 1)) / 2, y1, c - 5, 38, { t: v, size: big ? 9 : 18, bold: true, r: 6, ...look(q >= 0 ? co[q % 5] : !on ? "" : i > st.i ? "-" : i >= st.l ? "g1" + (i === st.i ? "!" : "") : "") }); }); y = y1 + 26;
    if (on) g.line("wl", X(st.l) + 4, y - 2, X(st.i + 1) - 4, y - 2, { c: "g1", w: 4 }); if (st.t != null) { y += 8; const yy = y + 14, md = Math.max(...D); for (let i = 0; i <= n; i++) g.box("d" + i, X(i), yy, c - 5, 30, { t: i <= st.t ? D[i] : "", size: md > 9999 ? 9 : 16, bold: true, r: 5, ...look(i > st.t ? "" : i === st.t && on ? "g2!" : on && i >= st.l && i <= st.i ? "g0!" : "g0") }); y = yy + 20; note("dn", ["dp tại mỗi vết cắt; viền đậm: cộng lại", "dp at each border; thick edge: added up"], { size: 13 }); }
    if (on) chips("z", [[`chênh: ${st.hi} − ${st.lo} = ${st.hi - st.lo}`, `spread: ${st.hi} − ${st.lo} = ${st.hi - st.lo}`], [`k = ${k}`, `k = ${k}`]], (_, i) => (i ? "" : "g1"), { size: 14 }); }
    if (st.done) ans([`${answer} cách`, `${answer} way${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
