const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1137, N-th Tribonacci Number. Three variables slide along the sequence, each new term being their sum. Viewers play, pause, step or scrub, switch language, change speed and try random n. It reads like a dynamic programming visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [7] },
    four: { name: ["n = 4", "n = 4"], input: [4] },
    zero: { name: ["n = 0", "n = 0"], input: [0] },
  },
  random() { return [Math.floor(Math.random() * 12)]; },
  code: [
    "a, b, c = 0, 1, 1",
    "if n == 0: return 0",
    "for _ in range(n - 2):",
    "    a, b, c = b, c, a + b + c",
    "return c",
  ],

  record([n]) {
    // Reference answer: fill a whole table.
    const T = [0, 1, 1];
    for (let i = 3; i <= n; i++) T.push(T[i - 1] + T[i - 2] + T[i - 3]);
    const plain = T[n], steps = [];
    let calls = [1, 1, 1];
    for (let i = 3; i <= n; i++) calls.push(1 + calls[i - 1] + calls[i - 2] + calls[i - 3]);
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, upto: 2, ...extra });

    push(0, ["Mỗi số bằng tổng ba số trước", "Each term sums the three before"], [`Bắt đầu bằng <b>0, 1, 1</b>. Tìm số thứ <b>${n}</b> (đếm từ 0).`, `It starts <b>0, 1, 1</b>. Find term number <b>${n}</b> (counting from 0).`]);
    push(0, [`Ở đây là ${plain}`, `Here the answer is ${plain}`], [`T(${n}) = <b>${plain}</b>.`, `T(${n}) = <b>${plain}</b>.`], { upto: Math.max(n, 2), win: true });
    push(1, ["Viết hàm đệ quy theo đúng công thức?", "Recurse straight from the formula?"], [`Mỗi lời gọi sinh ra ba lời gọi: n = ${n} cần <b>${calls[n]} lần gọi</b>, và tăng theo cấp số nhân.`, `Every call makes three more: n = ${n} takes <b>${calls[n]} call${calls[n] === 1 ? "" : "s"}</b>, growing exponentially.`]);
    push(1, ["Chỉ cần nhớ ba số cuối", "Only the last three matter"], ["Số mới không cần gì khác. Giữ <b>a, b, c</b> và trượt sang phải từng bước.", "A new term needs nothing else. Keep <b>a, b, c</b> and slide right one step at a time."]);

    push(2, ["a, b, c = 0, 1, 1", "a, b, c = 0, 1, 1"], ["Ba số đầu tiên.", "The first three terms."], { at: 0, lines: [0, 1] });
    if (n < 3) push(2, [`n = ${n}: có sẵn`, `n = ${n}: already known`], [n ? "Vòng lặp không chạy lần nào, c = 1." : "Trường hợp riêng: trả về 0 ngay.", n ? "The loop never runs, and c = 1." : "A special case: return 0 at once."], { at: 0, lines: n ? [2, 4] : [1] });
    for (let i = 3; i <= n; i++) push(2, [`T(${i}) = ${T[i - 3]} + ${T[i - 2]} + ${T[i - 1]} = ${T[i]}`, `T(${i}) = ${T[i - 3]} + ${T[i - 2]} + ${T[i - 1]} = ${T[i]}`], ["Rồi cả ba biến trượt sang phải.", "Then all three variables slide right."], { at: i - 2, upto: i, fresh: i, lines: [2, 3] });
    const answer = T[n];
    let [a, b, c] = [0, 1, 1];
    for (let i = 0; i < n - 2; i++) [a, b, c] = [b, c, a + b + c];
    if ((n ? c : 0) !== plain) throw new Error("three variables differ from the table");

    const end = { upto: Math.max(n, 2), win: true };
    push(3, ["Xong", "Done"], [`Trả về <b>${answer}</b>.`, `Return <b>${answer}</b>.`], { ...end, lines: [n ? 4 : 1] });
    push(3, ["Chi phí", "Cost"], ["Thời gian <b>O(n)</b>. Ba biến: bộ nhớ <b>O(1)</b>.", "Time <b>O(n)</b>. Three variables: <b>O(1)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Quy hoạch động chỉ nhìn lại <b>k bước</b> thì chỉ cần giữ <b>k biến</b>. Bài 509 và 70 giữ hai biến.", "When a DP looks back <b>k steps</b>, keep just <b>k variables</b>. 509 and 70 keep two."], end);
    return { n, T, answer, steps };
  },

  draw(st, g, { n, T }) {
    const { W } = g, m = T.length, p = Math.min(68, (W - 12) / Math.max(m, 4)), s = p - Math.min(8, p * .16), y = 74, X = (i) => W / 2 + (i - (m - 1) / 2) * p, fit = (t) => Math.min(24, s * .5, (s - 4) / t.length * 1.7);
    for (let i = 0; i < m; i++) { const t = String(T[i]), on = i <= st.upto, three = st.at !== undefined && i >= st.at && i < st.at + 3, goal = st.win && i === n, fresh = st.fresh === i; g.box("t" + i, X(i), y, s, s, { t: on ? t : "?", size: on ? fit(t) : s * .4, c: goal ? "g2" : !on ? "line" : three ? "g1" : "g0", fill: goal || three ? "tint" : "pane", on: goal || fresh, dim: on && st.at !== undefined && i < st.at && !(fresh || i === st.at - 1) && .4, dash: !on }); g.text("i" + i, X(i), y - s / 2 - 13, String(i), { size: Math.min(14, p * .42), bold: i === n, c: i === n ? "g2" : "soft" }); }
    if (st.at !== undefined) { ["a", "b", "c"].forEach((v, k) => g.tag(v, X(st.at + k), y + s / 2 + 6, y + s / 2 + 28, v, "g1")); if (st.fresh) g.line("sum", X(st.fresh - 3), y - s / 2 - 25, X(st.fresh) , y - s / 2 - 25, { bend: 16, arrow: true, c: "g2", w: 3 }); }
    g.text("floor", 0, y + s / 2 + 42, "");
  },
};
