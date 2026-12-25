const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1200, Minimum Absolute Difference. After sorting, the closest pairs are always neighbours. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a sorting and adjacent gap visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 2, 1, 3]] },
    neg: { name: ["Có số âm", "With negatives"], input: [[3, 8, -10, 23, 19, -4, -14, 27]] },
    one: { name: ["Chỉ một cặp", "A single pair"], input: [[1, 3, 6, 10, 15]] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n), s = new Set(), n = 5 + f(3); while (s.size < n) s.add(f(30) - 8); return [[...s]]; },
  code: [
    "a = sorted(arr)",
    "best = min(a[i + 1] - a[i] for each i)",
    "for i in range(len(a) - 1):",
    "    if a[i + 1] - a[i] == best:",
    "        result.append([a[i], a[i + 1]])",
    "return result",
  ],

  record([arr]) {
    const n = arr.length, steps = [], a = [...arr].sort((x, y) => x - y), show = (v) => String(v).replace("-", "−");
    // Reference answer: look at every pair.
    let low = Infinity, all = [];
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (arr[j] > arr[i]) { const d = arr[j] - arr[i]; if (d < low) { low = d; all = []; } if (d === low) all.push([arr[i], arr[j]]); }
    all.sort((x, y) => x[0] - y[0]);
    let best = Infinity;
    const calc = () => [{ c: "g1", t: [`nhỏ nhất <strong>${best === Infinity ? "∞" : best}</strong>`, `smallest <strong>${best === Infinity ? "∞" : best}</strong>`] }], list = (r) => r.slice(0, 6).map(([x, y]) => `[${show(x)}, ${show(y)}]`).join(", ") + (r.length > 6 ? ", …" : ""), win = a.map((_, i) => i).filter((i) => i < n - 1 && a[i + 1] - a[i] === low);
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, sorted: true, gaps: 0, win: [], ...extra });

    push(0, ["Những cặp gần nhau nhất", "The closest pairs"], ["Tìm <b>mọi cặp</b> có hiệu nhỏ nhất. Trong cặp số nhỏ đứng trước, và các cặp xếp tăng dần.", "Find <b>every pair</b> with the smallest difference, smaller number first, pairs in rising order."], { sorted: false });
    push(0, [`Hiệu nhỏ nhất là ${low}`, `The smallest difference is ${low}`], [`<b>${list(all)}</b>`, `<b>${list(all)}</b>`], { gaps: n - 1, win });
    push(1, ["Thử mọi cặp?", "Try every pair?"], [`${n * (n - 1) / 2} cặp ở đây. Với 100.000 số thì <b>5 tỉ cặp</b>.`, `${n * (n - 1) / 2} pair${n === 2 ? "" : "s"} here. With 100,000 numbers, <b>5 billion</b>.`], { sorted: false });
    push(1, ["Gần nhau nhất thì đứng cạnh nhau", "The closest ones are neighbours"], ["Sau khi sắp xếp, nếu giữa hai số còn số khác thì số đó <b>gần hơn</b>. Vậy chỉ cần xét <b>các cặp liền kề</b>.", "Once sorted, any number between two others is <b>closer</b> to both. So only <b>neighbouring pairs</b> matter."], { sorted: false });

    push(2, ["Sắp xếp tăng dần", "Sort in rising order"], [`Còn ${n - 1} cặp liền kề.`, `That leaves ${n - 1} neighbouring pair${n === 2 ? "" : "s"}.`], { calc: calc(), lines: [0] });
    for (let i = 0; i + 1 < n; i++) { const d = a[i + 1] - a[i], less = d < best; best = Math.min(best, d); push(2, [`${show(a[i + 1])} − ${a[i] < 0 ? `(${show(a[i])})` : a[i]} = ${d}`, `${show(a[i + 1])} − ${a[i] < 0 ? `(${show(a[i])})` : a[i]} = ${d}`], less ? ["Nhỏ nhất từ đầu tới giờ.", "The smallest so far."] : d === best ? ["Bằng số nhỏ nhất.", "Equal to the smallest."] : ["Lớn hơn, bỏ qua.", "Larger, so ignore it."], { gaps: i + 1, now: i, calc: calc(), lines: [1] }); }
    const answer = a.flatMap((v, i) => i + 1 < n && a[i + 1] - v === best ? [[v, a[i + 1]]] : []), end = { gaps: n - 1, win };
    push(2, [`Gom các cặp có hiệu ${best}`, `Collect the pairs with gap ${best}`], [`<b>${list(answer)}</b>. Đi từ trái sang nên đã tăng dần.`, `<b>${list(answer)}</b>. Going left to right, they come out in order.`], { ...end, calc: calc(), lines: [2, 3, 4] });
    if (JSON.stringify(answer) !== JSON.stringify(all)) throw new Error("recorded run differs from every pair");

    push(3, ["Xong", "Done"], [`Trả về ${answer.length} cặp.`, `Return ${answer.length} pair${answer.length === 1 ? "" : "s"}.`], { ...end, lines: [5] });
    push(3, ["Chi phí", "Cost"], ["Sắp xếp là phần tốn nhất: <b>O(n log n)</b>. Phần quét chỉ O(n).", "Sorting dominates: <b>O(n log n)</b>. The scan is only O(n)."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Hỏi về <b>hiệu nhỏ nhất</b> thì sắp xếp rồi nhìn hàng xóm. Bài 530 làm vậy trên cây tìm kiếm.", "For <b>the smallest difference</b>, sort and look at neighbours. 530 does it on a search tree."], end);
    return { arr, a, show, answer, steps };
  },

  draw(st, g, { arr, a, show }) {
    const { W } = g, n = arr.length, p = Math.min(76, (W - 12) / Math.max(n, 4)), s = p - Math.min(14, p * .24), y = 82, X = (i) => W / 2 + (i - (n - 1) / 2) * p;
    arr.forEach((v, k) => { const i = st.sorted ? a.indexOf(v) : k, w = st.win.includes(i) || st.win.includes(i - 1), now = st.now !== undefined && (i === st.now || i === st.now + 1), t = show(v); g.box("v" + k, X(i), y, s, s, { t, size: Math.min(24, s * .5, (s - 4) / t.length * 1.7), c: w ? "g2" : now ? "g1" : "g0", fill: w || now ? "tint" : "pane", on: now }); });
    for (let i = 0; i < st.gaps; i++) { const w = st.win.includes(i), now = st.now === i, d = String(a[i + 1] - a[i]), c = w ? "g2" : now ? "g1" : "soft"; g.line("a" + i, X(i) + 4, y - s / 2 - 8, X(i + 1) - 4, y - s / 2 - 8, { bend: 14, c, w: w || now ? 4 : 2 }); g.text("d" + i, X(i + .5), y - s / 2 - 37, d, { size: Math.min(19, (p - 4) / d.length * 1.7), bold: true, c }); }
    g.text("floor", 0, y + s / 2 + 14, "");
  },
};
