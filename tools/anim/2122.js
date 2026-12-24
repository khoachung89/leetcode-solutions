const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2122, Recover the Original Array. The smallest number must pair with some other number, so each possible gap is tried by pairing from the smallest up. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a greedy pairing visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[7, 1, 10, 3, 9, 4]] },
    lc: { name: ["Thử một lần được ngay", "First try works"], input: [[2, 10, 6, 4, 8, 12]] },
    same: { name: ["Số trùng nhau", "Repeated numbers"], input: [[1, 1, 3, 3]] },
  },
  expected: (c) => (c.output.$check ? undefined : c.output),
  raw: (x) => x,
  random() { const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), k = R(1, 4), a = Array.from({ length: R(3, 4) }, () => k + R(1, 14)); return [a.flatMap((x) => [x - k, x + k]).sort(() => Math.random() - 0.5)]; },
  code: [
    ["xếp dãy a tăng dần", "sort a in ascending order"],
    ["với mỗi i ≥ 1:  d = a[i] − a[0]", "for each i ≥ 1:  d = a[i] − a[0]"],
    ["    d bằng 0 hoặc lẻ hoặc đã thử: bỏ qua", "    d is 0, odd or already tried: skip"],
    ["    số nhỏ nhất chưa ghép x phải đi với x + d", "    the smallest unpaired x must go with x + d"],
    ["    không có x + d: d này sai", "    no x + d: this d is wrong"],
    ["    ghép hết: gốc = x + d/2 của mỗi cặp", "    all paired: original = x + d/2 of each pair"],
  ],

  record([N]) {
    const a = [...N].sort((x, y) => x - y), n = a.length, small = n <= 8 && a[n - 1] < 1000, tried = new Set(), log = []; let ans = [], D = 0, good = null; for (let i = 1; i < n; i++) { const d = a[i] - a[0]; if (d === 0 || d % 2 || tried.has(d)) { if (small && d % 2) log.push({ i, d, odd: true, P: [] }); continue; } tried.add(d); const used = Array(n).fill(false), arr = [], P = []; let j = 0, bad = -1; for (let lo = 0; lo < n; lo++) { if (used[lo]) continue; j = Math.max(j, lo + 1); while (j < n && (used[j] || a[j] - a[lo] < d)) j++; if (j === n || a[j] - a[lo] !== d) { bad = lo; break; } used[j] = true; arr.push(a[lo] + d / 2); if (small) P.push([lo, j]); j++; } if (small) log.push({ i, d, P, bad }); if (bad < 0) { ans = arr; D = d; good = P; break; } }
    { const w = ans.flatMap((x) => [x - D / 2, x + D / 2]).sort((x, y) => x - y); if (!D || w.length !== n || w.some((x, i) => x !== a[i])) throw new Error("shifting the answer both ways does not rebuild the input"); }
    const steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), S = small ? { P: [] } : {}, f = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, "\u00a0"), e = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, ","), odd = small ? log.filter((l) => l.odd) : [], sh = log.filter((l) => !l.odd);
    push(0, ["Tìm lại dãy gốc", "Find the original array"], ["Từ dãy gốc và một số k > 0, người ta viết ra <b>mọi số trừ k</b> và <b>mọi số cộng k</b>, rồi trộn lẫn. Hãy tìm lại một dãy gốc hợp lý.", "From the original array and some k > 0, someone wrote <b>every number minus k</b> and <b>every number plus k</b>, then shuffled them. Recover an original that fits."], S);
    push(1, ["Thử mọi k?", "Try every k?"], ["k có thể tới nửa tỉ, và <b>không biết</b> số nào thuộc nhóm trừ, số nào thuộc nhóm cộng.", "k can be half a billion, and you <b>cannot tell</b> which numbers were lowered and which were raised."], S);
    push(2, ["Nhìn vào số nhỏ nhất", "Look at the smallest number"], [`Số nhỏ nhất, <b>${f(a[0])}</b>, chắc chắn là số đã trừ k. Bạn của nó hơn nó đúng 2k, nên <b>chỉ có ${n - 1} khả năng</b> cho 2k.`, `The smallest, <b>${e(a[0])}</b>, must have been lowered. Its partner is exactly 2k larger, so there ${n === 2 ? "is <b>only 1 candidate</b>" : `are <b>only ${n - 1} candidates</b>`} for 2k.`], { ...S, lines: [0, 1], first: true });
    if (small) { sh.forEach((l) => { const sk = odd.filter((o) => o.i < l.i && !sh.some((q) => q.i < l.i && q.i > o.i)), ds = [...new Set(sk.map((o) => o.d))]; push(2, [`Thử 2k = ${l.d}`, `Try 2k = ${l.d}`], [(ds.length ? `Hiệu ${ds.join(", ")} lẻ nên bỏ qua. ` : "") + (l.bad >= 0 ? `Số ${a[l.bad]} cần bạn là ${a[l.bad] + l.d}, mà <b>không còn</b>. Loại.` : `Luôn ghép số nhỏ nhất còn lại: <b>ghép được hết</b>.`), (ds.length ? `Skip ${ds.join(", ")}: odd. ` : "") + (l.bad >= 0 ? `${a[l.bad]} needs the partner ${a[l.bad] + l.d}, and <b>there is none</b>. Rejected.` : `Always pair the smallest one left: <b>everything pairs up</b>.`)], { P: l.P, bad: l.bad, d: l.d, ok: l.bad < 0, calc: [{ t: `${a[l.i]} − ${a[0]} = ${l.d}`, c: l.bad < 0 ? "g2" : "red" }], lines: l.bad >= 0 ? [...(ds.length ? [2] : []), 3, 4] : [...(ds.length ? [2] : []), 3, 5] }); }); }
    else push(2, ["Thử từng hiệu", "Try each gap"], ["Với mỗi 2k, số nhỏ nhất còn lại <b>chỉ có một bạn</b> khả dĩ. Thiếu bạn là loại ngay.", "For a given 2k, the smallest number left has <b>only one possible partner</b>. A missing partner rejects it."], { lines: [1, 2, 3, 4] });
    const F = small ? { P: good, ok: true, d: D, end: true } : {}; push(3, ["Kết quả", "Result"], small ? [`k = ${D / 2}, dãy gốc là <b>${ans.join(", ")}</b>: chính giữa mỗi cặp.`, `k = ${D / 2} and the original is <b>${ans.join(", ")}</b>: the middle of each pair.`] : [`k = ${f(D / 2)}, dãy gốc có <b>${ans.length} số</b>.`, `k = ${e(D / 2)}, and the original has <b>${ans.length} ${ans.length === 1 ? "number" : "numbers"}</b>.`], { ...F, lines: [5] });
    push(3, ["Chi phí", "Cost"], ["Nhiều nhất n hiệu, mỗi hiệu <b>một lượt ghép</b>: n², với n không quá 2000.", "At most n gaps, <b>one pairing pass</b> each: n squared, with n at most 2000."], F);
    push(3, ["Điều nên nhớ", "What to remember"], ["Quá nhiều khả năng? Nhìn vào <b>phần tử nhỏ nhất</b>: nó thường chỉ có <b>rất ít lựa chọn</b>.", "Too many possibilities? Look at <b>the smallest element</b>: it usually has <b>very few choices</b>."], F);
    return { answer: ans, steps, a, n, small };
  },

  draw(st, g, { a, n, small }) {
    const { W } = g; if (!small) { g.text("big", W / 2, 60, [`${n} số`, `${n} numbers`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const u = Math.min(74, (W - 6) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * u, y = 92, C = ["g0", "g1", "g3", "g4"], of = {}; st.P.forEach(([l, h], i) => { of[l] = of[h] = i; const b = 14 + (h - l) * 5; g.line("p" + i, X(l), y - 21, X(h), y - 21, { bend: Math.min(b, 34), c: C[i], w: 3, layer: 0 }); if (st.ok) { g.line("d" + i, X(h), y + 21, X(i * 2 + 0.5) , y + 74, { c: C[i], w: 1.5, dash: true, layer: 0 }); g.line("c" + i, X(l), y + 21, X(i * 2 + 0.5), y + 74, { c: C[i], w: 1.5, dash: true, layer: 0 }); g.box("o" + i, X(i * 2 + 0.5), y + 92, u * 1.3, 38, { t: String(a[l] + st.d / 2), size: 19, bold: true, c: st.end ? "g2" : C[i], fill: "tint", r: 6, layer: 1 }); } }); a.forEach((v, i) => { const p = of[i], bad = i === st.bad; g.box("a" + i, X(i), y, u - 8, 40, { t: String(v), size: 19, bold: true, c: bad ? "red" : p != null ? C[p] : "g0", fill: bad || p != null ? "tint" : "pane", on: bad || (st.first && !i), r: 6, layer: 1 }); });
    g.text("cap", W / 2, y + 136, st.ok ? ["hàng dưới: số ở chính giữa mỗi cặp", "bottom row: the middle of each pair"] : st.d ? ["mỗi vòng cung nối một cặp", "each arc joins a pair"] : ["dãy đã xếp tăng dần", "the numbers, sorted"], { size: 14 }); g.text("floor", 0, y + 150, "");
  },
};
