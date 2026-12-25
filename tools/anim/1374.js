const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1374, Generate a String With Characters That Have Odd Counts. Odd n needs one letter; even n is one less plus one. Viewers play, pause, step or scrub, switch language, change speed and try random n. It reads like a parity construction visualizer.",
  samples: {
    main: { name: ["n chẵn", "An even n"], input: [4] },
    odd: { name: ["n lẻ", "An odd n"], input: [7] },
    two: { name: ["n = 2", "n = 2"], input: [2] },
  },
  expected: (c) => (c.output.$check ? undefined : c.output),
  raw: (x) => x,
  random() { return [1 + Math.floor(Math.random() * 12)]; },
  code: [
    "if n % 2 == 1:",
    "    return 'a' * n",
    "return 'a' * (n - 1) + 'b'",
  ],

  record([n]) {
    const steps = [], odd = n % 2 === 1, answer = odd ? "a".repeat(n) : "a".repeat(n - 1) + "b", show = n > 20 ? [`${n - (odd ? 0 : 1)} chữ a${odd ? "" : " và 1 chữ b"}`, `${n - (odd ? 0 : 1)} × a${odd ? "" : " and 1 × b"}`] : [answer, answer];
    // Independent test of the answer: right length, every count odd.
    const cnt = {};
    for (const c of answer) cnt[c] = (cnt[c] ?? 0) + 1;
    if (answer.length !== n || Object.values(cnt).some((v) => v % 2 === 0)) throw new Error("the answer breaks the rules");
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, a: 0, b: 0, ...extra }), end = { a: odd ? n : n - 1, b: odd ? 0 : 1 };

    push(0, [`Chuỗi dài ${n}, chữ nào cũng có số lần lẻ`, `A string of ${n} with only odd counts`], ["Mỗi chữ có mặt phải xuất hiện <b>1, 3, 5… lần</b>. Đáp án nào đúng cũng được nhận.", "Every letter used must occur <b>1, 3, 5… times</b>. Any correct answer is accepted."]);
    push(0, ["Một đáp án", "One answer"], [`<b>${show[0]}</b>`, `<b>${show[1]}</b>`], end);
    push(1, ["Dùng nhiều chữ khác nhau?", "Use many different letters?"], ["Mỗi chữ một lần cũng là lẻ, nhưng chỉ có <b>26 chữ cái</b>, mà n tới 500.", "Each letter once is odd too, but there are only <b>26 letters</b> and n goes up to 500."]);
    push(1, ["Số chẵn = số lẻ + 1", "Even = odd + 1"], ["n lẻ thì <b>một chữ là đủ</b>. n chẵn thì tách thành <b>n − 1 và 1</b>, cả hai đều lẻ.", "For odd n <b>one letter is enough</b>. For even n split it into <b>n − 1 and 1</b>, both odd."]);

    push(2, odd ? [`${n} là số lẻ`, `${n} is odd`] : [`${n} là số chẵn`, `${n} is even`], odd ? ["Chỉ dùng chữ a.", "Use the letter a alone."] : [`Toàn chữ a thì có ${n} lần: chẵn, <b>không được</b>.`, `All a's would occur ${n} times: even, <b>not allowed</b>.`], odd ? { lines: [0] } : { a: n, wrong: true, lines: [0] });
    push(2, [`Viết ${end.a} chữ a`, `Write ${end.a} × a`], [`${end.a} là số lẻ.`, `${end.a} is odd.`], { a: end.a, lines: [odd ? 1 : 2] });
    if (!odd) push(2, ["Thêm một chữ b", "Add one b"], ["1 cũng là số lẻ, và chuỗi vừa đủ dài.", "1 is odd as well, and the length is right."], { ...end, lines: [2] });

    push(3, ["Xong", "Done"], [`Trả về <b>${show[0]}</b>.`, `Return <b>${show[1]}</b>.`], { ...end, lines: [odd ? 1 : 2] });
    push(3, ["Chi phí", "Cost"], ["Viết ra n chữ: <b>O(n)</b>.", "Writing n letters: <b>O(n)</b>."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Bài dựng đáp án: xét <b>chẵn lẻ</b> trước, và tìm cách <b>ít trường hợp nhất</b>.", "When building an answer, look at <b>parity</b> first and aim for <b>the fewest cases</b>."], end);
    return { n, answer, steps };
  },

  draw(st, g, { n }) {
    const { W } = g, per = Math.min(n, 12), p = Math.min(60, (W - 12) / Math.max(per, 5)), s = p - Math.min(8, p * .16), rows = Math.ceil(n / per), y = 14 + s / 2, at = (i) => [W / 2 + (i % per - (per - 1) / 2) * p, y + Math.floor(i / per) * p], y2 = y + rows * p + 14;
    for (let i = 0; i < n; i++) { const [x, yy] = at(i), t = i < st.a ? "a" : i < st.a + st.b ? "b" : ""; g.box("c" + i, x, yy, s, s, { t, size: s * .56, c: !t ? "line" : st.wrong ? "red" : t === "a" ? "g0" : "g1", fill: t ? "tint" : "pane", dash: !t, on: t === "b" }); }
    if (st.a) g.box("na", W / 2 - (st.b ? 56 : 0), y2 + 14, 100, 36, { t: [`a × ${st.a}`, `a × ${st.a}`], size: 19, r: 18, c: st.wrong ? "red" : "g0", fill: "tint" });
    if (st.b) g.box("nb", W / 2 + 56, y2 + 14, 100, 36, { t: `b × ${st.b}`, size: 19, r: 18, c: "g1", fill: "tint" });
    g.text("floor", 0, y2 + 44, "");
  },
};
