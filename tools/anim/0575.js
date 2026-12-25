const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 575, Distribute Candies. Two limits meet: how many kinds there are, and how many candies may be eaten. The smaller one is the answer. Viewers play, pause, step or scrub, switch language, change speed and try random candies. It reads like a distinct counting visualizer.",
  limit: 60,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 1, 2, 3]] },
    few: { name: ["Ít loại", "Few kinds"], input: [[6, 6, 6, 2, 2, 6]] },
    even: { name: ["Vừa khít", "An exact fit"], input: [[1, 1, 2, 2, 3, 3]] },
  },
  random() { const n = 2 * (1 + Math.floor(Math.random() * 5)), kinds = 1 + Math.floor(Math.random() * 7); return [Array.from({ length: n }, () => 1 + Math.floor(Math.random() * kinds))]; },
  code: [
    "kinds = len(set(candyType))",
    "return min(kinds, len(candyType) // 2)",
  ],

  record([candy]) {
    const n = candy.length, half = n / 2, show = (v) => String(v).replace("-", "−"), kinds = [...new Set(candy)], steps = [];
    // Reference answer: really eat, new kinds first, repeats only when nothing new is left.
    const eaten = new Set(), pile = [...candy].sort((a, b) => a - b).filter((v, i, s) => v !== s[i - 1]);
    for (let k = 0; k < half; k++) if (pile.length) eaten.add(pile.pop());
    const plain = eaten.size, seen = [], answer = Math.min(kinds.length, half);
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, seen: [...seen], ...extra }), bar = () => [{ c: "g3", t: [`số loại <strong>${seen.length}</strong>`, `kinds <strong>${seen.length}</strong>`] }, { c: "g1", t: [`được ăn <strong>${half}</strong>`, `may eat <strong>${half}</strong>`] }], ks = (k) => `${k} kind${k === 1 ? "" : "s"}`;

    push(0, [`${n} viên kẹo, chỉ được ăn ${half}`, `${n} candies, only ${half} may be eaten`], ["Ăn đúng <b>một nửa</b>. Số trên viên kẹo là loại của nó. Ăn được nhiều nhất <b>mấy loại khác nhau</b>?", "Eat exactly <b>half</b>. The number on a candy is its kind. At most <b>how many different kinds</b> can be eaten?"]);
    push(0, [`Ở đây là ${answer}`, `Here it is ${answer}`], kinds.length > half ? [`Có ${kinds.length} loại nhưng chỉ ăn được ${half} viên.`, `There are ${kinds.length} kinds but only ${half} may be eaten.`] : kinds.length < half ? [`Ăn được ${half} viên nhưng chỉ có ${kinds.length} loại.`, `${half} may be eaten but there ${kinds.length === 1 ? "is" : "are"} only ${ks(kinds.length)}.`] : [`Ăn ${half} viên, vừa đủ ${half} loại.`, `Eat ${half}, exactly ${ks(half)}.`], { picked: true });
    push(1, ["Thử mọi cách chọn một nửa?", "Try every way to choose half?"], ["Số cách chọn tăng <b>khủng khiếp</b>. Mà ta chỉ cần biết <b>bao nhiêu loại</b>, không cần biết ăn viên nào.", "The number of choices <b>explodes</b>. And we only need <b>how many kinds</b>, not which candies."]);
    push(1, ["Có đúng hai giới hạn", "There are exactly two limits"], ["Không thể nhiều hơn <b>số loại đang có</b>, cũng không thể nhiều hơn <b>số viên được ăn</b>. Cứ ưu tiên loại mới là đạt được mức nhỏ hơn.", "No more than <b>the kinds there are</b>, and no more than <b>the candies allowed</b>. Taking new kinds first reaches the smaller one."]);

    push(2, ["Đếm số loại bằng tập hợp", "Count the kinds with a set"], ["Tập hợp tự bỏ các giá trị trùng.", "A set drops repeats by itself."], { calc: bar(), lines: [0] });
    const long = n > 12;
    if (long) { seen.push(...kinds); push(2, [`Có ${kinds.length} loại`, `There ${kinds.length === 1 ? "is" : "are"} ${ks(kinds.length)}`], ["Mỗi loại chỉ được tính một lần.", "Each kind counts only once."], { calc: bar(), upto: n, lines: [0] }); }
    else candy.forEach((v, i) => { const fresh = !seen.includes(v); if (fresh) seen.push(v); push(2, [`Viên ${i + 1}: loại ${show(v)}`, `Candy ${i + 1}: kind ${show(v)}`], fresh ? ["<b>Loại mới</b>.", "<b>A new kind</b>."] : ["Đã có rồi, không đếm thêm.", "Already there, nothing to add."], { i, fresh, upto: i + 1, calc: bar(), lines: [0] }); });
    push(2, [`min(${seen.length}, ${half}) = ${answer}`, `min(${seen.length}, ${half}) = ${answer}`], seen.length > half ? ["Bị chặn bởi <b>số viên được ăn</b>.", "Held back by <b>the candies allowed</b>."] : seen.length < half ? ["Bị chặn bởi <b>số loại</b>. Phần còn lại phải ăn loại trùng.", "Held back by <b>the kinds</b>. The rest must be repeats."] : ["Hai giới hạn bằng nhau.", "The two limits are equal."], { calc: bar(), picked: true, lines: [1] });
    if (answer !== plain) throw new Error("recorded run differs from eating");

    push(3, ["Xong", "Done"], [`Trả về <b>${answer}</b>.`, `Return <b>${answer}</b>.`], { picked: true, lines: [1] });
    push(3, ["Chi phí", "Cost"], ["Một lượt: thời gian <b>O(n)</b>. Tập hợp: bộ nhớ <b>O(n)</b>.", "One pass: <b>O(n)</b> time. The set: <b>O(n)</b> memory."], { picked: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi đáp án bị chặn bởi nhiều giới hạn, thử xem <b>giới hạn nhỏ nhất</b> có đạt được không. Nếu có, chỉ cần một phép <b>min</b>.", "When several limits cap the answer, ask whether <b>the smallest</b> can be reached. If so, one <b>min</b> is enough."], { picked: true });
    // The candies actually eaten: one of each kind first, then repeats.
    const firsts = candy.map((v, i) => i).filter((i) => candy.indexOf(candy[i]) === i), rest = candy.map((v, i) => i).filter((i) => !firsts.includes(i)), eat = [...firsts, ...rest].slice(0, half);
    return { candy, kinds, eat, answer, steps };
  },

  draw(st, g, { candy, kinds, eat, answer }) {
    const { W } = g, n = candy.length, tones = ["g0", "g1", "g2", "g3", "g4"], show = (v) => String(v).replace("-", "−"), cols = Math.min(n, W < 500 ? 8 : 14), p = Math.min(58, (W - 10) / Math.max(cols, 4)), d = p - 8, rows = Math.ceil(n / cols), X = (i) => W / 2 + (i % cols - (Math.min(cols, n) - 1) / 2) * p, Y = (i) => 32 + Math.floor(i / cols) * p, fit = (t, w) => Math.min(20, w * .46, (w - 6) / t.length * 1.7);
    candy.forEach((v, i) => { const now = st.i === i, take = st.picked && eat.includes(i), t = show(v); g.box("c" + i, X(i), Y(i), d, d, { t, size: fit(t, d), r: d / 2, c: tones[kinds.indexOf(v) % 5], fill: st.picked ? take ? "tint" : "none" : "tint", on: now || take, dim: st.picked && !take ? .35 : st.part === 2 && !st.picked && i >= (st.upto ?? 0) && .45 }); });
    // The set of kinds, filled as they are met.
    const y2 = 32 + rows * p + 34, q = Math.min(58, (W - 10) / Math.max(kinds.length, 4));
    if (st.part === 2 && !st.picked) { g.text("ls", W / 2, y2 - 22, ["các loại đã gặp", "kinds met"], { size: 15, c: "soft" }); st.seen.forEach((v, k) => { const t = show(v), i = candy.indexOf(v); g.box("s" + v, W / 2 + (k - (st.seen.length - 1) / 2) * q, y2 + 18, q - 8, q - 8, { t, size: fit(t, q - 8), c: tones[kinds.indexOf(v) % 5], fill: "tint", from: [X(i), Y(i)], on: st.i === undefined ? false : candy[st.i] === v }); }); }
    else if (st.picked) g.text("r", W / 2, y2, [`ăn ${n / 2} viên, được ${answer} loại`, `eat ${n / 2}, taste ${answer} kind${answer === 1 ? "" : "s"}`], { size: 18, bold: true, c: "g2" });
    g.text("floor", 0, y2 + 56, "");
  },
};
