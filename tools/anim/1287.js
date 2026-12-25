const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1287, Element Appearing More Than 25% In Sorted Array. A run longer than a quarter must match itself a quarter further on. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a sorted array window visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 2, 6, 6, 6, 6, 7, 10]] },
    first: { name: ["Ngay đầu mảng", "Right at the start"], input: [[0, 0, 0, 1, 2, 3, 4, 5, 6, 7]] },
    last: { name: ["Ở cuối mảng", "At the end"], input: [[1, 2, 3, 4, 5, 6, 7, 8, 9, 9, 9, 9]] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n), n = 6 + f(6), k = Math.floor(n / 4) + 1 + f(2), v = 3 + f(6), a = Array(k).fill(v), s = [...Array(16).keys()].filter((x) => x !== v).sort(() => Math.random() - .5); return [[...a, ...s.slice(0, n - k)].sort((x, y) => x - y)]; },
  code: [
    "step = len(arr) // 4",
    "for i in range(len(arr) - step):",
    "    if arr[i] == arr[i + step]:",
    "        return arr[i]",
  ],

  record([a]) {
    const n = a.length, step = Math.floor(n / 4), steps = [], cnt = {};
    // Reference answer: count everything.
    a.forEach((v) => { cnt[v] = (cnt[v] ?? 0) + 1; });
    const plain = a.find((v) => cnt[v] * 4 > n), run = a.map((_, i) => i).filter((i) => a[i] === plain), q = String(n / 4);
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });

    push(0, ["Số nào chiếm hơn 25% mảng?", "Which value fills over 25% of the array?"], ["Mảng đã <b>sắp tăng dần</b> và chắc chắn có đúng một số như vậy.", "The array is <b>sorted</b> and exactly one such value exists."]);
    push(0, [`Ở đây là ${plain}`, `Here it is ${plain}`], [`${run.length} trong ${n} ô, nhiều hơn ${q.replace(".", ",")}.`, `${run.length} of ${n} cells, more than ${q}.`], { win: true });
    push(1, ["Đếm từng số?", "Count every value?"], ["Đúng, <b>O(n)</b>, nhưng cần bảng đếm, và <b>bỏ phí</b> việc mảng đã sắp xếp.", "Right, <b>O(n)</b>, but it needs a table and <b>ignores</b> that the array is sorted."]);
    push(1, ["Nhìn xa đúng một phần tư", "Look exactly a quarter ahead"], [`Các số bằng nhau đứng <b>liền nhau</b>. Đoạn dài hơn n/4 thì ô đầu của nó và ô cách đó <b>n // 4 = ${step}</b> phải giống nhau.`, `Equal values stand <b>together</b>. If a run is longer than n/4, its first cell equals the one <b>n // 4 = ${step}</b> further on.`]);

    push(2, [`Bước nhảy = ${n} // 4 = ${step}`, `Step = ${n} // 4 = ${step}`], step ? ["So mỗi ô với ô cách nó một bước nhảy.", "Compare each cell with the one a step away."] : ["Mảng quá ngắn: mỗi ô so với chính nó.", "The array is tiny: a cell is compared with itself."], { lines: [0] });
    let answer, i = 0;
    for (; answer === undefined; i++) { const ok = a[i] === a[i + step]; if (ok) answer = a[i]; push(2, ok ? [`${a[i]} = ${a[i + step]}: tìm thấy`, `${a[i]} = ${a[i + step]}: found`] : [`${a[i]} khác ${a[i + step]}`, `${a[i]} is not ${a[i + step]}`], ok ? [`Mọi ô ở giữa cũng là ${a[i]}, vậy có ít nhất <b>${step + 1}</b> ô.`, `Every cell between is ${a[i]} too, so there are at least <b>${step + 1}</b>.`] : [`Đoạn số ${a[i]} từ đây không đủ dài.`, `The run of ${a[i]} from here is too short.`], { i, ok, lines: ok ? [1, 2, 3] : [1, 2] }); }
    if (answer !== plain) throw new Error("recorded run differs from counting");

    push(3, ["Xong", "Done"], [`Trả về <b>${answer}</b>.`, `Return <b>${answer}</b>.`], { win: true, lines: [3] });
    push(3, ["Chi phí", "Cost"], ["Thời gian <b>O(n)</b>, bộ nhớ <b>O(1)</b>. Tìm nhị phân ở ba mốc 1/4, 1/2, 3/4 thì còn O(log n).", "<b>O(n)</b> time, <b>O(1)</b> memory. Binary search at the marks 1/4, 1/2 and 3/4 brings it to O(log n)."], { win: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Mảng đã sắp xếp: muốn biết đoạn có dài ít nhất k + 1 không, chỉ cần so <b>a[i] với a[i + k]</b>.", "In a sorted array, to test for a run of at least k + 1, just compare <b>a[i] with a[i + k]</b>."], { win: true });
    return { a, n, step, run, answer, steps };
  },

  draw(st, g, { a, n, step, run }) {
    const { W } = g, p = Math.min(58, (W - 12) / Math.max(n, 5)), s = p - Math.min(8, p * .16), y = 78, X = (i) => W / 2 + (i - (n - 1) / 2) * p;
    a.forEach((v, i) => { const t = String(v), e = i === st.i || i === st.i + step, mid = st.ok && i > st.i && i < st.i + step, w = st.win && run.includes(i), c = w || mid || (e && st.ok) ? "g2" : e ? "g1" : "g0"; g.box("a" + i, X(i), y, s, s, { t, size: Math.min(24, s * .5, (s - 4) / t.length * 1.7), c, fill: e || w || mid ? "tint" : "pane", on: e, dim: st.i !== undefined && i < st.i && .4 }); g.text("n" + i, X(i), y + s / 2 + 14, String(i), { size: Math.min(13, p * .42), c: "soft" }); });
    if (st.i !== undefined && step) { const c = st.ok ? "g2" : "g1"; g.line("j", X(st.i), y - s / 2 - 8, X(st.i + step), y - s / 2 - 8, { bend: 16, arrow: true, c, w: 3 }); g.text("jt", X(st.i + step / 2), y - s / 2 - 40, `+${step}`, { size: 18, bold: true, c }); }
    g.text("floor", 0, y + s / 2 + 28, "");
  },
};
