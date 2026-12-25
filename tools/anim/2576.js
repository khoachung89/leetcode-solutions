const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2576, Find the Maximum Number of Marked Indices. At most half of the numbers can play the small side. So after sorting, small ones come from the lower half and large ones from the upper half; walk both halves and join a pair whenever twice the small fits. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[6, 2, 8, 4, 3, 7, 5]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 5, 2, 4]] },
    ex1: { name: ["Không ghép được cặp nào", "No pair at all"], input: [[7, 6, 8]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 10), () => r(1, 14))];
  },
  code: [
    ["sắp A tăng dần,     i = 0          (số nhỏ đang chờ)", "sort A,     i = 0          (small number waiting)"],
    ["với j chạy trên nửa lớn của mảng:", "for j over the larger half:"],
    ["    i còn trong nửa nhỏ và 2 × A[i] ≤ A[j]:   ghép,     i += 1", "    i is in the smaller half and 2 × A[i] ≤ A[j]:   pair them,     i += 1"],
    ["trả về 2 × i", "return 2 × i"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const S = [...A].sort((a, b) => a - b), n = S.length, hf = n >> 1, sm = n <= 10 && S[n - 1] < 1000, T = [], P = []; let i = 0; for (let j = n - hf; j < n; j++) { const a = i, ok = i < hf && 2 * S[i] <= S[j]; if (ok) { P.push([i, j]); i++; } if (sm) T.push({ j, a, ok, m: P.length, end: a >= hf }); } const answer = 2 * i; const us = Array(n).fill(false), GP = []; if (sm) for (let a = 0; a < n; a++) if (!us[a]) { let b = a + 1; while (b < n && (us[b] || S[b] < 2 * S[a])) b++; if (b < n) { us[a] = us[b] = true; GP.push([a, b]); } }
    push(0, ["Ghép số nhỏ với số lớn gấp đôi", "Pair a number with one twice as big"], ["Chọn hai số chưa đánh dấu mà <b>2 × số nhỏ ≤ số lớn</b>, rồi đánh dấu cả hai. Đánh dấu nhiều nhất.", "Pick two unmarked numbers with <b>2 × small ≤ large</b> and mark both. Mark as many as possible."], { raw: true });
    push(0, [`Nhiều nhất ${num(answer)} số`, `At most ${numE(answer)} number${es(answer)}`], ["Mỗi cung nối là một cặp.", "Each arc is a pair."], { Q: sm ? P : [], fin: true });
    push(1, ["Ghép với số vừa đủ lớn gần nhất?", "Use the nearest one that fits?"], GP.length * 2 < answer ? [`Được <b>${GP.length * 2}</b>, kém ${answer}: số ở giữa bị dùng làm số lớn <b>quá sớm</b>.`, `That marks <b>${GP.length * 2}</b>, less than ${answer}: middle numbers get used as large ones <b>too soon</b>.`] : ["Ở đây không thua, nhưng thường nó dùng số ở giữa làm số lớn <b>quá sớm</b>.", "No loss here, but it tends to use middle numbers as large ones <b>too soon</b>."], { Q: GP, bad: true });
    push(2, ["Nửa nhỏ và nửa lớn", "A small half and a large half"], ["Có nhiều nhất <b>n / 2</b> cặp. Đổi số nhỏ lấy số nhỏ hơn, số lớn lấy số lớn hơn thì cặp <b>vẫn đúng</b>.", "There are at most <b>n / 2</b> pairs. Swapping in smaller small ones and larger large ones <b>keeps pairs valid</b>."], { hf: true, Q: [], lines: [0] });
    T.forEach((t) => push(2, t.ok ? [`2 × ${S[t.a]} ≤ ${S[t.j]}: ghép được`, `2 × ${S[t.a]} ≤ ${S[t.j]}: a pair`] : t.end ? ["Nửa nhỏ đã ghép hết", "The small half is used up"] : [`2 × ${S[t.a]} > ${S[t.j]}: bỏ ${S[t.j]}`, `2 × ${S[t.a]} > ${S[t.j]}: skip ${S[t.j]}`], t.ok ? [`Có ${t.m} cặp. Sang số nhỏ kế tiếp.`, `${t.m} pair${es(t.m)} now. On to the next small one.`] : t.end ? ["Không còn ai cần ghép.", "Nobody is left to pair."] : [`${S[t.j]} cũng quá nhỏ cho <b>mọi số phía sau</b> ${S[t.a]}.`, `${S[t.j]} is also too small for <b>everything after</b> ${S[t.a]}.`], { hf: true, Q: P.slice(0, t.m), j: t.j, i: t.end ? null : t.a, ok: t.ok, lines: t.ok ? [1, 2] : [1] })); if (!T.length) push(2, sm ? ["Chỉ có một số", "Only one number"] : ["Hai con trỏ trên hai nửa", "Two pointers on the halves"], sm ? ["Không có ai để ghép.", "Nobody to pair with."] : ["Mỗi số lớn xét một lần.", "Each large number is looked at once."], { lines: [1, 2] });
    end([`Đánh dấu được <b>${num(answer)}</b> số.`, `<b>${numE(answer)}</b> number${es(answer)} marked.`], ["Sắp xếp rồi một lượt: <b>O(n log n)</b>.", "Sort, then one pass: <b>O(n log n)</b>."], ["Ghép cặp nhỏ với lớn? Cho k số nhỏ nhất đấu với <b>k số lớn nhất</b>.", "Pairing small with large? Match the k smallest with <b>the k largest</b>."], { Q: sm ? P : [], fin: true, lines: [3] });
    return { answer, steps, A, S, n, H0: hf, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, S, n, H0, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá lớn để vẽ)", "(array too large to draw)"]); else { y += 38; const top = y, Q = st.Q || [], inQ = new Set(Q.flat()), C = cells("a", st.raw ? A : S, (_, i) => (st.raw ? "" : i === st.i || i === st.j ? (st.ok ? "g2!" : "red!") : inQ.has(i) ? (st.bad ? "red" : "g2") : st.fin || st.bad ? "-" : i < H0 ? "g0" : i >= n - H0 ? "g3" : ""), { max: 44, idx: false }); Q.forEach(([a, b]) => g.line(`q${a}_${b}`, C.X(a), top - 2, C.X(b), top - 2, { c: st.bad ? "red" : "g2", w: a === st.i ? 3.6 : 2.4, bend: Math.min(34, 9 + 6 * (b - a)) })); if (st.i != null && !st.ok) g.line("no", C.X(st.i), top - 2, C.X(st.j), top - 2, { c: "red", w: 2, dash: true, bend: Math.min(34, 9 + 6 * (st.j - st.i)) }); note("n", st.raw ? ["mảng ban đầu", "the given array"] : st.hf ? ["xanh: nửa nhỏ, tím: nửa lớn", "blue: small half, purple: large half"] : ["đã sắp tăng dần", "sorted"], { size: 12.5 }); }
    if (st.done) ans([`${out} số`, `${outE} marked`]);
    g.text("floor", 0, y, "");
  },
};
