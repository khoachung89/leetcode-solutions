const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1399, Count Largest Group. Drop every number into the bucket of its digit sum, then count the fullest buckets. Viewers play, pause, step or scrub, switch language, change speed and try random n. It reads like a digit sum bucket visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [13] },
    more: { name: ["n = 24", "n = 24"], input: [24] },
    ten: { name: ["n = 10", "n = 10"], input: [10] },
  },
  random() { return [1 + Math.floor(Math.random() * 45)]; },
  code: [
    "size = [0] * 37",
    "for x in range(1, n + 1):",
    "    s = sum of the digits of x",
    "    size[s] += 1",
    "largest = max(size)",
    "return size.count(largest)",
  ],

  record([n]) {
    const steps = [], group = {}, ds = (x) => [...String(x)].reduce((a, c) => a + Number(c), 0);
    // Reference answer: digit sums grow from x // 10, then the sizes are sorted.
    const memo = [0], sizes = Array(37).fill(0);
    for (let x = 1; x <= n; x++) { memo[x] = memo[Math.floor(x / 10)] + x % 10; sizes[memo[x]]++; }
    const srt = [...sizes].sort((a, b) => b - a), plain = srt.filter((v) => v === srt[0]).length;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, g: Object.fromEntries(Object.entries(group).map(([k, v]) => [k, [...v]])), ...extra });

    push(0, [`Chia 1 đến ${n} thành nhóm`, `Split 1 to ${n} into groups`], ["Các số có <b>cùng tổng chữ số</b> thì chung nhóm. Có mấy nhóm <b>đông nhất</b>?", "Numbers with <b>the same digit sum</b> share a group. How many groups are <b>the largest</b>?"]);
    const all = {}; for (let x = 1; x <= n; x++) (all[ds(x)] ??= []).push(x);
    push(0, [`Ở đây là ${plain}`, `Here the answer is ${plain}`], [`Nhóm đông nhất có <b>${srt[0]}</b> số.`, `The largest size is <b>${srt[0]}</b>.`], { g: all, big: srt[0] });
    push(1, ["Trả lời kích thước lớn nhất?", "Answer with the largest size?"], [`Nhầm câu hỏi: đề hỏi <b>có mấy nhóm</b> đạt kích thước đó, không phải ${srt[0]}.`, `That misreads it: the question is <b>how many groups</b> have that size, not ${srt[0]} itself.`]);
    push(1, ["Mỗi tổng là một thùng", "One bucket for each sum"], ["n ≤ 10.000 nên tổng chữ số nhiều nhất là 9 × 4 = <b>36</b>. Chỉ cần 37 ô đếm.", "With n ≤ 10,000 a digit sum is at most 9 × 4 = <b>36</b>. So 37 counters are enough."]);

    push(2, ["Các thùng còn trống", "The buckets are empty"], ["Cho từng số vào.", "Drop the numbers in."], { lines: [0] });
    const jump = n > 60 ? n : 10;
    for (let a = 0; a <= n; a += jump) { const lo = Math.max(1, a), hi = Math.min(n, a + jump - 1 + (jump === n ? 1 : 0)); for (let x = lo; x <= hi; x++) (group[ds(x)] ??= []).push(x); push(2, lo === hi ? [`Cho ${lo} vào`, `Drop in ${lo}`] : [`Cho ${lo} đến ${hi} vào`, `Drop in ${lo} to ${hi}`], [`Ví dụ ${hi}: ${[...String(hi)].join(" + ")}${hi > 9 ? ` = <b>${ds(hi)}</b>` : ""}.`, `For example ${hi}: ${[...String(hi)].join(" + ")}${hi > 9 ? ` = <b>${ds(hi)}</b>` : ""}.`], { lo, hi, lines: [1, 2, 3] }); if (jump === n) break; }
    const big = Math.max(...Object.values(group).map((v) => v.length)), answer = Object.values(group).filter((v) => v.length === big).length;
    push(2, [`Đông nhất: ${big} số`, `Largest size: ${big}`], [`Có <b>${answer}</b> thùng đạt mức này.`, `<b>${answer}</b> bucket${answer === 1 ? " reaches" : "s reach"} it.`], { big, lines: [4, 5] });
    if (answer !== plain) throw new Error("recorded run differs from the second count");

    push(3, ["Xong", "Done"], [`Trả về <b>${answer}</b>.`, `Return <b>${answer}</b>.`], { big, lines: [5] });
    push(3, ["Chi phí", "Cost"], ["Mỗi số tốn vài bước để cộng chữ số: <b>O(n log n)</b>. Bộ nhớ 37 ô.", "Each number needs a few steps for its digits: <b>O(n log n)</b>. Memory is 37 counters."], { big });
    push(3, ["Điều nên nhớ", "What to remember"], ["Khóa nhóm có <b>miền giá trị nhỏ</b> thì dùng mảng đếm. Tổng chữ số còn tính nhanh từ số đã bỏ chữ số cuối.", "When the group key has <b>a small range</b>, use an array of counters. A digit sum also follows from the number without its last digit."], { big });
    return { n, all, top: srt[0], answer, steps };
  },

  draw(st, g, { n, all, top }) {
    const { W } = g, keys = Object.keys(all).map(Number), m = keys.length, p = Math.min(56, (W - 10) / Math.max(m, 6)), h = Math.min(32, p * .82, 170 / top), base = 14 + top * h, X = (k) => W / 2 + (k - (m - 1) / 2) * p, w = p - 5, z = Math.min(18, h * .56, (w - 3) / 2 * 1.6);
    keys.forEach((key, k) => { const list = st.g[key] ?? [], win = st.big !== undefined && list.length === st.big; if (n <= 60) list.forEach((x, j) => g.box("x" + x, X(k), base - (j + .5) * h, w, h - 3, { t: String(x), size: z, r: 5, c: win ? "g2" : "g0", fill: "tint", on: st.lo !== undefined && x >= st.lo && x <= st.hi, dim: st.big !== undefined && !win && .45 })); else if (list.length) g.box("b" + k, X(k), base - list.length * h / 2, w, Math.max(2, list.length * h), { t: "", r: 2, c: win ? "g2" : "g0", fill: "tint" }); if (n <= 60) g.text("k" + k, X(k), base + 16, String(key), { size: Math.min(17, p * .5), bold: true, c: win ? "g2" : "soft" }); });
    g.line("f", X(0) - p / 2, base + 2, X(m - 1) + p / 2, base + 2, { c: "line", w: 2 });
    g.text("lb", W / 2, base + 38, ["tổng chữ số", "digit sum"], { size: 15, c: "soft" });
    g.text("floor", 0, base + 50, "");
  },
};
