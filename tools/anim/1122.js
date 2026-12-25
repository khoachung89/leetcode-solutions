const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1122, Relative Sort Array. Count the values, pour them out in the order of arr2, then add the leftovers in rising order. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a counting sort visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 3, 1, 3, 2, 4, 6, 7, 2, 5], [2, 1, 4, 3]] },
    pairs: { name: ["Từng cặp", "In pairs"], input: [[7, 7, 1, 1, 5, 5], [5, 7]] },
    big: { name: ["Số lớn hơn", "Larger numbers"], input: [[28, 6, 22, 8, 44, 17], [22, 28, 8, 6]] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n), a = Array.from({ length: 7 + f(3) }, () => 1 + f(9)), k = [...new Set(a)].sort(() => Math.random() - .5); return [a, k.slice(0, 1 + f(k.length))]; },
  code: [
    "count = how often each value is in arr1",
    "result = []",
    "for x in arr2:",
    "    result.extend([x] * count[x])",
    "    count[x] = 0",
    "for x in range(1001):",
    "    result.extend([x] * count[x])",
    "return result",
  ],

  record([A, B]) {
    const n = A.length, steps = [], out = [];
    // Reference answer: sort with a two-part key.
    const key = (v) => B.includes(v) ? [0, B.indexOf(v)] : [1, v], plain = [...A].sort((x, y) => key(x)[0] - key(y)[0] || key(x)[1] - key(y)[1]), rest = [...new Set(A.filter((v) => !B.includes(v)))].sort((x, y) => x - y);
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, out: [...out], ...extra }), ids = (v) => A.map((_, i) => i).filter((i) => A[i] === v), times = (k) => k === 1 ? "once" : k === 2 ? "twice" : `${k} times`;

    push(0, ["Sắp arr1 theo thứ tự của arr2", "Sort arr1 the way arr2 says"], ["Các số có trong arr2 đứng trước, <b>theo đúng thứ tự ở arr2</b>. Các số còn lại đứng sau, <b>tăng dần</b>.", "Values found in arr2 come first, <b>in arr2's order</b>. The others follow, <b>from small to large</b>."]);
    push(0, ["Kết quả mong muốn", "What we want"], [`<b>[${plain.join(", ")}]</b>`, `<b>[${plain.join(", ")}]</b>`], { out: [...B, ...rest].flatMap(ids) });
    push(1, ["Sắp xếp với khóa riêng?", "Sort with a custom key?"], ["Đúng: tra vị trí trong arr2 làm khóa. Tốn <b>O(n log n)</b>.", "Right: use the place in arr2 as the key. It costs <b>O(n log n)</b>."]);
    push(1, ["Số chỉ từ 0 đến 1000: đếm thôi", "Values lie in 0…1000: just count"], ["Biết mỗi số có mấy lần thì chỉ cần <b>đổ ra theo thứ tự mong muốn</b>.", "Knowing how often each occurs, <b>pour them out in the order you want</b>."]);

    push(2, ["Đếm từng số trong arr1", "Count each value of arr1"], [`<b>${[...new Set(A)].sort((x, y) => x - y).map((v) => `${v} × ${ids(v).length}`).join(", ")}</b>.`, `<b>${[...new Set(A)].sort((x, y) => x - y).map((v) => `${v} × ${ids(v).length}`).join(", ")}</b>.`], { lines: [0, 1] });
    B.forEach((v, k) => { const g = ids(v); out.push(...g); push(2, [`arr2 gọi số ${v}`, `arr2 asks for ${v}`], [`Có ${g.length} lần: đổ ra hết.`, `It occurs ${times(g.length)}: pour them all out.`], { b: k, now: g, lines: [2, 3, 4] }); });
    if (!rest.length) push(2, ["Không còn số nào thừa", "Nothing is left over"], ["Mọi số đều có trong arr2.", "Every value was in arr2."], { lines: [5, 6] });
    rest.forEach((v) => { const g = ids(v); out.push(...g); push(2, [`Số thừa nhỏ nhất: ${v}`, `Smallest leftover: ${v}`], [`Không có trong arr2, nên xếp <b>tăng dần</b> ở cuối.`, "It is not in arr2, so it goes at the end, <b>in rising order</b>."], { now: g, extra: true, lines: [5, 6] }); });
    const answer = out.map((i) => A[i]);
    if (answer.join() !== plain.join()) throw new Error("recorded run differs from sorting by key");

    push(3, ["Xong", "Done"], [`Trả về <b>[${answer.join(", ")}]</b>.`, `Return <b>[${answer.join(", ")}]</b>.`], { lines: [7] });
    push(3, ["Chi phí", "Cost"], ["Thời gian <b>O(n + m + 1001)</b>, bộ nhớ là bảng 1001 ô đếm.", "Time <b>O(n + m + 1001)</b>; memory is a table of 1001 counters."]);
    push(3, ["Điều nên nhớ", "What to remember"], ["Sắp xếp đếm cho phép đổ ra theo <b>bất kỳ thứ tự nào</b>, không chỉ tăng dần. Bài 791 làm vậy với chữ cái.", "Counting sort can pour out in <b>any order you like</b>, not just rising. 791 does it with letters."]);
    return { A, B, answer, steps };
  },

  draw(st, g, { A, B }) {
    const { W } = g, n = A.length, p = Math.min(56, (W - 12) / Math.max(n, B.length, 5)), s = p - Math.min(8, p * .16), X = (i, m) => W / 2 + (i - (m - 1) / 2) * p, C = ["g0", "g1", "g2", "g3", "g4"], tone = (v) => B.includes(v) ? C[B.indexOf(v) % 5] : "soft", fit = (t) => Math.min(22, s * .52, (s - 4) / t.length * 1.7), y1 = 32 + s / 2, y2 = y1 + s + 34, y3 = y2 + s + 34, lab = (k, y, w) => g.text(k, W / 2, y - s / 2 - 14, w, { size: 14, c: "soft" });
    lab("l2", y1, "arr2"); lab("l1", y2, "arr1"); lab("l3", y3, ["kết quả", "result"]);
    B.forEach((v, k) => g.box("b" + k, X(k, B.length), y1, s, s, { t: String(v), size: fit(String(v)), c: tone(v), fill: st.b === k ? "tint" : "pane", on: st.b === k }));
    A.forEach((v, i) => { const k = st.out.indexOf(i), moved = k >= 0, now = st.now?.includes(i); if (moved) g.box("g" + i, X(i, n), y2, s, s, { t: "", c: "line", dash: true, fill: "none", layer: 0 }); g.box("a" + i, moved ? X(k, n) : X(i, n), moved ? y3 : y2, s, s, { t: String(v), size: fit(String(v)), c: tone(v), fill: moved ? "tint" : "pane", on: now }); });
    g.text("floor", 0, y3 + s / 2 + 10, "");
  },
};
