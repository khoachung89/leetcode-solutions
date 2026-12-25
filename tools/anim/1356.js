const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1356, Sort Integers by The Number of 1 Bits. Count the ones of each number, then sort by the pair of count and value. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a bit counting and custom key sorting visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[7, 0, 5, 2, 8, 3, 1]] },
    pow: { name: ["Lũy thừa của 2", "Powers of 2"], input: [[16, 8, 4, 2, 1]] },
    primes: { name: ["Số nguyên tố", "Primes"], input: [[2, 3, 5, 7, 11, 13]] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n); return [Array.from({ length: 5 + f(3) }, () => f(32))]; },
  code: [
    "def ones(x):",
    "    count = 0",
    "    while x: x &= x - 1;  count += 1",
    "    return count",
    "return sorted(arr, key=lambda x: (ones(x), x))",
  ],

  record([A]) {
    const n = A.length, steps = [], cnt = [], pop = (x) => [...x.toString(2)].filter((c) => c === "1").length;
    // Reference answer: repeatedly take the smallest pair (ones, value).
    const rest = [...A], plain = [];
    while (rest.length) { let b = 0; rest.forEach((v, i) => { if (pop(v) < pop(rest[b]) || (pop(v) === pop(rest[b]) && v < rest[b])) b = i; }); plain.push(rest.splice(b, 1)[0]); }
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, cnt: [...cnt], ...extra }), ones = (x) => { const seen = []; let c = 0; while (x) { x &= x - 1; c++; seen.push(x); } return [c, seen]; };
    const all = A.map((v) => ones(v)[0]), order = A.map((_, i) => i).sort((a, b) => all[a] - all[b] || A[a] - A[b] || a - b), show = plain.length > 12 ? plain.slice(0, 8).join(", ") + ", …" : plain.join(", ");

    push(0, ["Sắp theo số bit 1", "Sort by the number of 1 bits"], ["Số nào có <b>ít bit 1 hơn</b> thì đứng trước. Bằng nhau thì <b>số nhỏ hơn</b> đứng trước.", "Numbers with <b>fewer 1 bits</b> come first. On a tie, <b>the smaller number</b> comes first."]);
    push(0, ["Kết quả mong muốn", "What we want"], [`<b>[${show}]</b>`, `<b>[${show}]</b>`], { cnt: all, order });
    push(1, ["Sắp hai lần riêng biệt?", "Sort twice, separately?"], ["Được nếu đúng thứ tự và cách sắp ổn định, nhưng rất <b>dễ làm ngược</b>.", "It works with a stable sort in the right order, but it is <b>easy to get backwards</b>."]);
    push(1, ["Một khóa gồm hai phần", "One key with two parts"], ["Khóa <b>(số bit 1, giá trị)</b>: so phần đầu trước, bằng nhau mới so phần sau. Đếm bit bằng <b>x &amp; (x − 1)</b>, mỗi lần xóa đúng một bit 1.", "The key <b>(ones, value)</b> compares the first part, then the second on a tie. Count with <b>x &amp; (x − 1)</b>, which clears exactly one 1 each time."]);

    A.forEach((v, i) => { const [c, seen] = ones(v); cnt.push(c); push(2, [`${v} có ${c} bit 1`, `${v} has ${c} one${c === 1 ? "" : "s"}`], c ? [`Xóa dần từng bit: ${[v, ...seen].join(" → ")}.`, `Clearing one at a time: ${[v, ...seen].join(" → ")}.`] : ["Số 0 không có bit 1 nào.", "Zero has no ones at all."], { i, lines: [0, 1, 2, 3] }); });
    push(2, ["Sắp theo khóa (số bit 1, giá trị)", "Sort by the key (ones, value)"], [order.slice(0, 6).map((i) => `(${cnt[i]}, ${A[i]})`).join(" ") + (n > 6 ? " …" : ""), order.slice(0, 6).map((i) => `(${cnt[i]}, ${A[i]})`).join(" ") + (n > 6 ? " …" : "")], { order, lines: [4] });
    const answer = order.map((i) => A[i]);
    if (answer.join() !== plain.join() || cnt.join() !== A.map(pop).join()) throw new Error("recorded run differs from picking the smallest pair");

    push(3, ["Xong", "Done"], [`Trả về <b>[${show}]</b>.`, `Return <b>[${show}]</b>.`], { order, lines: [4] });
    push(3, ["Chi phí", "Cost"], ["Sắp xếp là phần tốn nhất: <b>O(n log n)</b>. Mỗi số nhiều nhất 14 bit.", "Sorting dominates: <b>O(n log n)</b>. Each number has at most 14 bits."], { order });
    push(3, ["Điều nên nhớ", "What to remember"], ["“Bằng nhau thì xét tiếp…” là dấu hiệu dùng <b>khóa nhiều phần</b>. Bài 191 là phần đếm bit.", "“On a tie, compare…” calls for <b>a key with several parts</b>. 191 is the bit counting on its own."], { order });
    return { A, n, answer, steps };
  },

  draw(st, g, { A, n }) {
    const { W } = g, L = Math.max(4, Math.max(...A).toString(2).length), p = Math.min(38, (W - 130) / L), s = p - 5, h = Math.min(40, p + 5), x0 = W / 2 - (L - 1) / 2 * p + 8, y0 = 12 + s / 2;
    A.forEach((v, i) => { const y = y0 + (st.order ? st.order.indexOf(i) : i) * h, now = st.i === i, known = i < st.cnt.length, dim = st.i !== undefined && !now && .5; g.text("v" + i, x0 - p / 2 - 26, y, String(v), { size: 20, bold: true, c: now ? "g1" : "ink" }); [...v.toString(2).padStart(L, "0")].forEach((c, j) => g.box(`b${i}_${j}`, x0 + j * p, y, s, s, { t: c, size: s * .52, c: c === "1" ? "g2" : "line", fill: c === "1" ? "tint" : "pane", on: now && c === "1", dim })); if (known) g.box("c" + i, x0 + (L - 1) * p + p / 2 + 28, y, 34, Math.min(30, h - 6), { t: String(st.cnt[i]), size: 17, r: 14, c: "g1", fill: "tint", on: now }); });
    g.text("floor", 0, y0 + (n - 1) * h + s / 2 + 12, "");
  },
};
