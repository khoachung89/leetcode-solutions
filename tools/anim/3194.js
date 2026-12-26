const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3194, Minimum Average of Smallest and Largest Elements. The round number k removes the k-th smallest and the k-th largest, so sort once and pair the two ends moving inwards. The smallest pair sum, halved, is the answer. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 4 to 8 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[7, 8, 3, 4, 15, 13, 4, 1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 9, 8, 3, 10, 5]] },
    ex1: { name: ["Chỉ một cặp", "Only one pair"], input: [[1, 2]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(2 * r(2, 4), () => r(1, 20))];
  },
  code: [
    "a = sorted(nums)",
    "n = len(a)",
    "best = min(a[i] + a[n - 1 - i] for i in range(n // 2))",
    "return best / 2",
  ],

  record([A]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, id = A.map((_, i) => i), od = [...id].sort((x, y) => A[x] - A[y] || x - y), a = od.map((i) => A[i]), h = n / 2, V = (x) => String(x / 2).replace(".", ","), E = (x) => String(x / 2);
    const L = [...A]; let plain = Infinity; while (L.length) { const lo = Math.min(...L); L.splice(L.indexOf(lo), 1); const hi = Math.max(...L); L.splice(L.indexOf(hi), 1); plain = Math.min(plain, (lo + hi) / 2); }
    const P = Array.from({ length: h }, (_, i) => a[i] + a[n - 1 - i]), best = Math.min(...P), at = P.indexOf(best), answer = best / 2; if (answer !== plain) throw new Error("differs from the simulation");
    push(0, ["Mỗi vòng lấy ra số nhỏ nhất và lớn nhất", "Each round takes out the smallest and the largest"], ["Ghi lại <b>trung bình</b> của hai số đó, làm tới khi hết mảng. Trung bình nhỏ nhất từng ghi là bao nhiêu?", "Write down their <b>average</b> and go on until nothing is left. What is the smallest average written?"], { od: id, i: -1, k: 0 });
    push(0, [`Trung bình nhỏ nhất: ${V(best)}`, `The smallest average: ${E(best)}`], [`Từ cặp ${a[at]} và ${a[n - 1 - at]}, lấy ra ở <b>vòng ${at + 1}</b>.`, `It comes from ${a[at]} and ${a[n - 1 - at]}, taken in <b>round ${at + 1}</b>.`], { od: id, i: -1, k: 0, win: at });
    push(1, ["Tìm rồi xóa, vòng nào cũng dò lại", "Search, delete, search again"], [`Vòng đầu dò ${n} số, vòng sau dò ít hơn 2: tổng cộng <b>${h * (h + 1)}</b> lượt nhìn, tức O(n²).${best < P[0] ? ` Mà không dừng sớm được: vòng đầu mới cho ${V(P[0])}.` : ""}`, `Round one looks at ${n} numbers, each later round at 2 fewer: <b>${h * (h + 1)}</b> looks in all, O(n²).${best < P[0] ? ` And stopping early is wrong: round one gives ${E(P[0])}.` : ""}`], { od: id, i: -1, k: 0, first: 1 });
    push(1, ["Sắp xếp thì thấy ngay các cặp", "Sorted, the pairs are plain to see"], ["Số nhỏ nhất ở đầu trái, lớn nhất ở đầu phải. Lấy ra xong, hai đầu mới lại là <b>hai số kế bên trong</b>.", "The smallest is at the left end, the largest at the right. After removing them, the next ones are <b>just inside</b>."], { od, i: -1, k: 0 });
    push(2, ["Sắp xếp một lần", "Sort once"], ["Từ giờ không phải tìm hay xóa gì nữa.", "From here on nothing has to be searched or deleted."], { od, i: -1, k: 0, lines: [0, 1] });
    let b = Infinity; for (let i = 0; i < h; i++) { const up = P[i] < b, was = b; if (up) b = P[i]; push(2, [`Vòng ${i + 1}: ${a[i]} + ${a[n - 1 - i]} = ${P[i]}`, `Round ${i + 1}: ${a[i]} + ${a[n - 1 - i]} = ${P[i]}`], [`Trung bình ${V(P[i])}. ${!i ? "Giữ làm mốc." : up ? "<b>Nhỏ hơn</b> mốc cũ." : `Không nhỏ hơn ${V(was)}.`}`, `The average is ${E(P[i])}. ${!i ? "Keep it for now." : up ? "<b>Smaller</b> than the best so far." : `Not smaller than ${E(was)}.`}`], { od, i, k: i + 1, b: P.indexOf(b), lines: [2] }); }
    end([`${a[at]} và ${a[n - 1 - at]} có trung bình <b>${V(best)}</b>, nhỏ nhất.`, `${a[at]} and ${a[n - 1 - at]} average <b>${E(best)}</b>, the smallest.`], [`Sắp xếp <b>O(n log n)</b>, ghép cặp O(n). So <b>tổng</b> rồi chỉ chia 2 một lần ở cuối.`, `Sorting is <b>O(n log n)</b>, pairing O(n). Compare the <b>sums</b> and halve once at the end.`], ["Cứ lấy ra nhỏ nhất và lớn nhất nhiều lần? <b>Sắp xếp</b> rồi cho hai con trỏ đi từ hai đầu vào giữa.", "Taking out the smallest and largest again and again? <b>Sort</b>, then walk two pointers inwards."], { od, i: -1, k: h, b: at, win: at, lines: [3] });
    return { answer, steps, A, n, a, P, best, sod: od };
  },

  draw(st, g, { A, n, a, P, best, sod }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const p = Math.min(50, (W - 12) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * p, H = 110, mx = Math.max(...A), base = H + 22, sorted = st.od === sod || st.od.every((v, i) => v === sod[i]);
    st.od.forEach((e, i) => { const q = sod.indexOf(e), k = Math.min(q, n - 1 - q), h = Math.max(4, A[e] / mx * H), now = st.i === k || (st.first && k === 0), win = st.win === k, gone = st.k > k && !now && !win; g.box("a" + e, X(i), base - h / 2, p - Math.min(10, p * .2), h, { t: "", r: 4, ...look(win ? "g2#" : now ? "g1#" : gone ? "g0-" : "g0") }); g.text("v" + e, X(i), base + 14, A[e], { size: Math.min(17, p * .5), bold: true, dim: gone }); });
    y = base + 30;
    if (st.i >= 0) { g.line("lk", X(st.i), y + 2, X(n - 1 - st.i), y + 2, { c: "g1", w: 3 }); }
    y += 12;
    const V = (x) => [String(x / 2).replace(".", ","), String(x / 2)], M = Math.min(n / 2, st.k), show = Array.from({ length: M }, (_, i) => i);
    if (n <= 12) { if (M) { note("nl", ["trung bình đã ghi", "averages written down"], { size: 13.5 }); cells("c", show.map((i) => V(P[i])), (v, i) => (i === st.b ? "g2#" : i === st.i ? "g1" : "line"), { idx: false, max: 64, h: 34, size: 17 }); } }
    if (st.done) ans(V(best));
    g.text("floor", 0, y, "");
  },
};
