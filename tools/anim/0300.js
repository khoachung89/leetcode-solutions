const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 300, Longest Increasing Subsequence. For every length remember only the smallest number such a run can end with. Those endings stay sorted, so each new number finds its place by binary search, like cards dealt onto piles. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 4 to 9 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 2, 8, 6, 3, 6, 9, 4]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[10, 9, 2, 5, 3, 7, 101, 18]] },
    ex1: { name: ["Chỉ giảm", "Only falling"], input: [[8, 6, 5, 3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 9), () => r(1, 20))];
  },
  code: [
    ["đuôi = danh sách rỗng          (luôn tăng dần)", "tails = empty list          (always increasing)"],
    ["với mỗi số x,     từ trái sang phải:", "for each number x,     left to right:"],
    ["    k = đuôi đầu tiên ≥ x          (tìm nhị phân)", "    k = the first tail ≥ x          (binary search)"],
    ["    không có đuôi nào như vậy:     thêm x vào cuối", "    no such tail:     append x"],
    ["    nếu có:     đuôi[k] = x", "    otherwise:     tails[k] = x"],
    ["trả về số đuôi", "return the number of tails"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, T = [], pr = new Array(n).fill(-1), pl = [], S = []; for (let i = 0; i < n; i++) { let lo = 0, hi = T.length; while (lo < hi) { const m = (lo + hi) >> 1; if (A[T[m]] < A[i]) lo = m + 1; else hi = m; } const old = lo < T.length ? T[lo] : -1; pr[i] = lo ? T[lo - 1] : -1; T[lo] = i; pl.push(lo); S.push({ i, k: lo, old, T: [...T] }); } const answer = T.length, L = []; for (let v = T.at(-1); v >= 0; v = pr[v]) L.unshift(v); const gr = [0]; for (let i = 1; i < n; i++) if (A[i] > A[gr.at(-1)]) gr.push(i); const hs = new Array(answer).fill(0); pl.forEach((k) => hs[k]++); const mh = Math.max(...hs), sm = n <= 10 && A.every((v) => String(v).length < 4) && mh <= 9, ls = (I, f) => I.slice(0, 12).map((i) => f(A[i])).join(", ") + (I.length > 12 ? ", …" : ""), real = T.every((v, i) => !i || v > T[i - 1]);
    push(0, ["Dãy con tăng dài nhất", "The longest increasing subsequence"], ["Xóa bớt vài số, giữ nguyên thứ tự, sao cho phần còn lại <b>tăng dần</b> và <b>dài nhất</b>. Các số không cần đứng liền nhau.", "Delete some numbers, keep the order, so that the rest <b>increases</b> and is <b>as long as possible</b>. The numbers need not be adjacent."], { k: 0 });
    push(0, [`Dài nhất là ${num(answer)}`, `The longest has ${numE(answer)}`], [`Ví dụ: ${ls(L, num)}.`, `For example: ${ls(L, numE)}.`], { k: 0, L });
    push(1, ["Lấy số đầu, rồi cứ gặp số lớn hơn là lấy?", "Take the first, then every larger one?"], gr.length < answer ? [`Được ${ls(gr, num)}: chỉ <b>${num(gr.length)}</b> số. Lấy số lớn quá sớm thì <b>chặn mất</b> các số sau.`, `That gives ${ls(gr, numE)}: only <b>${numE(gr.length)}</b>. Taking a large number too early <b>blocks</b> what follows.`] : ["Ở đây tình cờ được, nhưng lấy số lớn quá sớm thường <b>chặn mất</b> các số sau.", "It happens to work here, but taking a large number too early often <b>blocks</b> what follows."], { k: 0, L: gr, bad: gr.length < answer });
    push(2, ["Mỗi độ dài chỉ cần nhớ đuôi nhỏ nhất", "For each length, keep the smallest ending"], ["Hai dãy dài bằng nhau thì dãy <b>kết thúc bằng số nhỏ hơn</b> dễ nối tiếp hơn. Chia các số vào <b>chồng</b>: chồng thứ k giữ đuôi của các dãy dài k.", "Of two runs of equal length, the one <b>ending lower</b> is easier to extend. Deal the numbers onto <b>piles</b>: pile k holds the endings of runs of length k."], { k: 0, pi: 1, lines: [0] });
    if (sm) S.forEach((s) => { const x = A[s.i], ts = s.T.map((i) => A[i]); push(2, s.old < 0 ? [`${num(x)}: lớn hơn mọi đuôi, mở chồng ${s.k + 1}`, `${numE(x)}: above every ending, open pile ${s.k + 1}`] : A[s.old] === x ? [`${num(x)}: đặt lên ${num(x)} ở chồng ${s.k + 1}`, `${numE(x)}: goes onto the ${numE(x)} of pile ${s.k + 1}`] : [`${num(x)}: đặt lên ${num(A[s.old])} ở chồng ${s.k + 1}`, `${numE(x)}: goes onto the ${numE(A[s.old])} of pile ${s.k + 1}`], s.old < 0 ? [s.k ? `Nối được sau ${num(ts[s.k - 1])}, nên có dãy dài <b>${s.k + 1}</b>.` : "Dãy dài 1 đầu tiên.", s.k ? `It extends the run ending in ${numE(ts[s.k - 1])}: a run of length <b>${s.k + 1}</b>.` : "The first run of length 1."] : A[s.old] === x ? ["Phải tăng hẳn nên số bằng nhau không nối dài thêm.", "It must strictly increase, so an equal number adds no length."] : [`Dãy dài ${s.k + 1} giờ có thể kết thúc ở <b>${num(x)}</b> thay vì ${num(A[s.old])}. Số chồng không đổi.`, `A run of length ${s.k + 1} can now end in <b>${numE(x)}</b> instead of ${numE(A[s.old])}. The number of piles stays.`], { k: s.i + 1, at: s.i, pi: 1, lines: s.old < 0 ? [1, 2, 3] : [1, 2, 4] }); }); else push(2, ["Chia hết các số vào chồng", "Deal all the numbers"], [`${num(n)} số, ${num(answer)} chồng.`, `${numE(n)} numbers, ${numE(answer)} pile${es(answer)}.`], { k: 0, lines: [1, 2, 3, 4] });
    push(2, [`Có ${num(answer)} chồng`, `There ${answer === 1 ? "is" : "are"} ${numE(answer)} pile${es(answer)}`], real ? [`Số chồng là độ dài lớn nhất. Các đuôi ${ls(T, num)} lần này cũng là một dãy con thật, nhưng <b>không phải lúc nào cũng vậy</b>.`, `The number of piles is the greatest length. The endings ${ls(T, numE)} happen to be a real subsequence this time, but <b>that is not always so</b>.`] : [`Số chồng là độ dài lớn nhất. Chú ý: các đuôi ${ls(T, num)} <b>không phải</b> một dãy con thật, chỉ có <b>số lượng</b> là đúng.`, `The number of piles is the greatest length. Beware: the endings ${ls(T, numE)} are <b>not</b> a real subsequence; only their <b>count</b> is right.`], { k: n, pi: 1, L, lines: [5] });
    end([`Dài nhất: <b>${num(answer)}</b>.`, `The longest: <b>${numE(answer)}</b>.`], ["Mỗi số tìm chồng bằng tìm nhị phân: <b>O(n log n)</b>.", "Each number finds its pile by binary search: <b>O(n log n)</b>."], ["Nhiều lựa chọn cùng độ dài thì chỉ giữ cái <b>dễ nối tiếp nhất</b>.", "Among choices of equal length keep only the one that is <b>easiest to extend</b>."], { k: n, pi: 1, L });
    return { answer, steps, A, pl, n, np: answer, mh, sm, as: num(answer), answer };
  },

  draw(st, g, { A, pl, n, np, mh, sm, as }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều số để vẽ)", "(too many numbers to draw)"]); else { const L = new Set(st.L || []), mi = (v) => String(v).replace("-", "−"), R = cells("a", A.map(mi), (v, i) => (st.at === i ? "g1#" : L.has(i) ? (st.bad ? "red" : "g2") : st.pi && i >= st.k ? "line" : "soft"), { idx: false, max: 44, h: 34 }); y += 8; if (st.pi) { const bw = Math.min(58, (W - 10) / np), X = (k) => W / 2 + (k - (np - 1) / 2) * bw, y0 = y + 26, c = Array(np).fill(0), ht = Array(np).fill(0); for (let i = 0; i < st.k; i++) ht[pl[i]]++; for (let k = 0; k < np; k++) if (ht[k]) g.text("h" + k, X(k), y + 6, String(k + 1), { size: 13, c: "soft", bold: true }); for (let i = 0; i < st.k; i++) { const k = pl[i], q = c[k]++, top = q === ht[k] - 1, s = mi(A[i]); g.box("p" + i, X(k), y0 + 6 + q * 27, bw - 8, 26, { t: s, size: Math.max(11, Math.min(16, ((bw - 12) / s.length) * 1.6)), bold: top, r: 5, c: st.at === i ? "g1" : L.has(i) ? "g2" : top ? "g0" : "soft", fill: st.at === i ? "solid" : top || L.has(i) ? "tint" : "pane", on: top }); } } y += 26 + mh * 27 + 2; note("lg", st.pi && st.k ? ["viền đậm: đuôi nhỏ nhất của mỗi chồng", "thick edge: the smallest ending of each pile"] : [" ", " "], { size: 12.5 }); }
    if (st.done) ans([as, as.replace(/\./g, ",")]);
    g.text("floor", 0, y, "");
  },
};
