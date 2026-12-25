const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1403, Minimum Subsequence in Non-Increasing Order. Take the largest numbers first until they outweigh the rest. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a greedy sorting visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 3, 10, 9, 8]] },
    tie: { name: ["Có số bằng nhau", "With equal numbers"], input: [[4, 4, 7, 6, 7]] },
    same: { name: ["Bằng nhau hết", "All equal"], input: [[1, 1, 1, 1]] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n); return [Array.from({ length: 4 + f(4) }, () => 1 + f(12))]; },
  code: [
    "total, taken, result = sum(nums), 0, []",
    "for x in sorted(nums, reverse=True):",
    "    result.append(x)",
    "    taken += x",
    "    if taken > total - taken: break",
    "return result",
  ],

  record([A]) {
    const n = A.length, steps = [], total = A.reduce((a, b) => a + b, 0), order = A.map((_, i) => i).sort((a, b) => A[b] - A[a] || a - b);
    // Reference answer: among all choices take the fewest numbers, then the largest sum.
    let plain;
    for (let m = 1; m < 1 << n; m++) { const l = A.filter((_, i) => m >> i & 1), s = l.reduce((a, b) => a + b, 0); if (2 * s > total && (!plain || l.length < plain.l.length || (l.length === plain.l.length && s > plain.s))) plain = { l, s }; }
    const want = plain.l.sort((a, b) => b - a), k = want.length, got = [];
    let taken = 0;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, got: [...got], taken, ...extra }), end = { sorted: true, got: order.slice(0, k), taken: plain.s };

    push(0, ["Lấy ít số nhất mà vẫn nặng hơn", "Take the fewest numbers that outweigh the rest"], ["Tổng các số lấy ra phải <b>lớn hơn hẳn</b> tổng phần còn lại. Nếu có nhiều cách cùng số lượng, chọn <b>tổng lớn nhất</b>.", "The sum taken must be <b>strictly more</b> than what is left. Among equally short choices pick <b>the largest sum</b>."]);
    push(0, ["Kết quả mong muốn", "What we want"], [`<b>[${want.join(", ")}]</b>: ${plain.s} &gt; ${total - plain.s}.`, `<b>[${want.join(", ")}]</b>: ${plain.s} &gt; ${total - plain.s}.`], end);
    push(1, ["Thử mọi cách chọn?", "Try every choice?"], [`Với ${n} số đã có 2${n < 10 ? "⁰¹²³⁴⁵⁶⁷⁸⁹"[n] : "^" + n} = <b>${1 << n} cách</b>.`, `With ${n} number${n === 1 ? "" : "s"} there are already 2${n < 10 ? "⁰¹²³⁴⁵⁶⁷⁸⁹"[n] : "^" + n} = <b>${1 << n} choices</b>.`]);
    push(1, ["Lấy số lớn trước", "Take the largest first"], ["Với cùng số lượng, <b>các số lớn nhất</b> luôn cho tổng lớn nhất. Vậy sắp giảm dần rồi lấy dần.", "For any count, <b>the largest numbers</b> give the largest sum. So sort downwards and keep taking."]);

    push(2, ["Sắp giảm dần", "Sort downwards"], [`Tổng cả mảng là <b>${total}</b>.`, `The whole array sums to <b>${total}</b>.`], { sorted: true, lines: [0, 1] });
    for (const i of order) { got.push(i); taken += A[i]; const ok = taken > total - taken; push(2, [`Lấy ${A[i]}: ${taken} và ${total - taken}`, `Take ${A[i]}: ${taken} against ${total - taken}`], ok ? [`${taken} &gt; ${total - taken}: <b>đủ rồi</b>, dừng.`, `${taken} &gt; ${total - taken}: <b>enough</b>, stop.`] : [taken === total - taken ? "Bằng nhau chưa đủ, phải lớn hơn hẳn." : `${taken} &lt; ${total - taken}: chưa đủ.`, taken === total - taken ? "Equal is not enough; it must be more." : `${taken} &lt; ${total - taken}: not enough yet.`], { sorted: true, now: i, lines: [1, 2, 3, 4] }); if (ok) break; }
    const answer = got.map((i) => A[i]);
    if (answer.join() !== want.join()) throw new Error("recorded run differs from trying every choice");

    push(3, ["Xong", "Done"], [`Trả về <b>[${answer.join(", ")}]</b>.`, `Return <b>[${answer.join(", ")}]</b>.`], { sorted: true, lines: [5] });
    push(3, ["Chi phí", "Cost"], ["Sắp xếp là phần tốn nhất: <b>O(n log n)</b>.", "Sorting dominates: <b>O(n log n)</b>."], { sorted: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["“Ít phần tử nhất để đạt một tổng” là dấu hiệu <b>tham lam từ số lớn</b>. Sắp giảm dần cũng cho luôn thứ tự đề đòi.", "“Fewest items to reach a sum” suggests <b>greedy from the largest</b>. Sorting downwards also gives the order asked for."], { sorted: true });
    return { A, order, total, answer, steps };
  },

  draw(st, g, { A, order, total }) {
    const { W } = g, n = A.length, p = Math.min(62, (W - 12) / Math.max(n, 5)), s = p - Math.min(8, p * .16), y = 14 + s / 2, X = (i) => W / 2 + (i - (n - 1) / 2) * p, room = Math.min(W - 24, 420), x0 = (W - room) / 2;
    A.forEach((v, i) => { const t = String(v), on = st.got.includes(i); g.box("a" + i, X(st.sorted ? order.indexOf(i) : i), y, s, s, { t, size: Math.min(24, s * .48, (s - 4) / t.length * 1.7), c: on ? "g2" : "g1", fill: on ? "tint" : "pane", on: st.now === i }); });
    [["t", st.taken, "g2", ["đã lấy", "taken"]], ["r", total - st.taken, "g1", ["còn lại", "left"]]].forEach(([k, v, c, name], j) => { const yy = y + s / 2 + 44 + j * 58, w = Math.max(3, room * v / total); g.text(k + "n", W / 2, yy - 16, [`${name[0]} ${v}`, `${name[1]} ${v}`], { size: 16, bold: true, c }); g.box(k + "b", x0 + w / 2, yy + 6, w, 16, { t: "", r: 5, c, fill: "tint" }); });
    g.line("half", W / 2, y + s / 2 + 42, W / 2, y + s / 2 + 58, { c: "soft", w: 2, dash: true, layer: 2 });
    g.text("floor", 0, y + s / 2 + 124, "");
  },
};
