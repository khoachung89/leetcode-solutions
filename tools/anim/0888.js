const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 888, Fair Candy Swap. The totals fix the difference between the two swapped boxes, so each box has only one possible partner. Viewers play, pause, step or scrub, switch language, change speed and try random boxes. It reads like a hash set visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 5], [2, 4]] },
    small: { name: ["Bob có nhiều hơn", "Bob has more"], input: [[2, 3], [1, 6, 4]] },
    first: { name: ["Nhiều đáp án", "Several answers"], input: [[1, 2, 3, 4], [2, 3, 4, 5]] },
  },
  random() {
    const f = (n) => Math.floor(Math.random() * n);
    for (;;) { const a = Array.from({ length: 2 + f(4) }, () => 1 + f(15)), x = a[f(a.length)], d = f(7) - 3, b = Array.from({ length: 1 + f(3) }, () => 1 + f(12)), sum = (l) => l.reduce((p, q) => p + q, 0), rest = sum(a) + 2 * d - sum(b) - x - d; if (d && x + d > 0 && rest > 0 && rest < 40) { b.push(rest); b.splice(f(b.length + 1), 0, x + d); return [a, b]; } }
  },
  code: [
    "delta = (sum(bob) - sum(alice)) // 2",
    "sizes = set(bob)",
    "for x in alice:",
    "    if x + delta in sizes:",
    "        return [x, x + delta]",
  ],

  record([A, B]) {
    const sum = (l) => l.reduce((p, q) => p + q, 0), sa = sum(A), sb = sum(B), delta = (sb - sa) / 2, show = (v) => String(v).replace("-", "−"), steps = [], tried = [];
    // Reference answer: try every pair of boxes.
    let plain;
    for (const x of A) { for (const y of B) if (!plain && sa - x + y === sb - y + x) plain = [x, y]; if (plain) break; }
    const goal = [A.indexOf(plain[0]), B.indexOf(plain[1])], half = (sa + sb) / 2;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, tried: [...tried], ...extra });

    push(0, ["Đổi một hộp kẹo để hai bên bằng nhau", "Swap one box each to be even"], ["Alice và Bob mỗi người đưa ra <b>đúng một hộp</b> để đổi. Sau khi đổi, hai người có <b>tổng số kẹo bằng nhau</b>. Đổi hộp nào?", "Alice and Bob each give <b>exactly one box</b>. After the swap both have <b>the same total</b>. Which boxes?"]);
    push(0, [`Ở đây đổi ${plain[0]} lấy ${plain[1]}`, `Here swap ${plain[0]} for ${plain[1]}`], [`Mỗi người còn <b>${half}</b> viên.`, `Each then has <b>${half}</b>.`], { hit: goal });
    push(1, ["Thử mọi cặp hộp?", "Try every pair of boxes?"], [`${A.length} × ${B.length} = ${A.length * B.length} cặp: <b>O(n · m)</b>.`, `${A.length} × ${B.length} = ${A.length * B.length} pairs: <b>O(n · m)</b>.`]);
    push(1, ["Hiệu hai hộp là cố định", "The difference is fixed"], ["Alice đưa x, nhận y thì tổng của Alice tăng y − x, của Bob giảm y − x. Nên <b>y − x = (tổng Bob − tổng Alice) / 2</b>.", "Giving x and getting y raises Alice by y − x and lowers Bob by the same. So <b>y − x = (Bob − Alice) / 2</b>."]);

    push(2, [`Hiệu phải là ${show(delta)}`, `The difference must be ${show(delta)}`], [`(${sb} − ${sa}) / 2 = <b>${show(delta)}</b>.`, `(${sb} − ${sa}) / 2 = <b>${show(delta)}</b>.`], { sums: true, lines: [0] });
    push(2, ["Bỏ hộp của Bob vào tập hợp", "Put Bob's boxes in a set"], ["Để hỏi “có hộp này không?” chỉ tốn một bước.", "So “is there such a box?” takes one step."], { sums: true, set: true, lines: [1] });
    let answer;
    const list = A.length > 12 ? A.slice(0, goal[0] + 1).slice(-6) : A;
    for (const [k, x] of A.entries()) {
      const y = x + delta, ok = B.includes(y);
      if (list === A || k > goal[0] - 6) push(2, [`Hộp ${x}: cần hộp ${show(y)}`, `Box ${x}: needs a ${show(y)}`], ok ? ["Bob <b>có</b> hộp này!", "Bob <b>has</b> it!"] : y <= 0 ? ["Không thể có hộp như vậy.", "There can be no such box."] : ["Bob không có.", "Bob does not have it."], { sums: true, set: true, now: k, need: y, hit: ok ? [k, B.indexOf(y)] : undefined, lines: ok ? [2, 3, 4] : [2, 3] });
      if (ok) { answer = [x, y]; break; }
      tried.push(k);
    }
    if (answer.join() !== plain.join()) throw new Error("recorded run differs from trying all pairs");

    push(3, ["Xong", "Done"], [`Trả về <b>[${answer.join(", ")}]</b>. ${sa} − ${answer[0]} + ${answer[1]} = ${half}.`, `Return <b>[${answer.join(", ")}]</b>. ${sa} − ${answer[0]} + ${answer[1]} = ${half}.`], { hit: goal, swap: true, lines: [4] });
    push(3, ["Chi phí", "Cost"], ["Thời gian <b>O(n + m)</b>, bộ nhớ <b>O(m)</b> cho tập hợp.", "Time <b>O(n + m)</b>, memory <b>O(m)</b> for the set."], { hit: goal, swap: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["<b>Viết phương trình ra giấy</b> trước: từ hai ẩn chỉ còn một. Sau đó là bài Two Sum quen thuộc.", "<b>Write the equation down</b> first: two unknowns become one. What is left is the familiar Two Sum."], { hit: goal, swap: true });
    return { A, B, sa, sb, delta, answer, steps };
  },

  draw(st, g, { A, B, sa, sb }) {
    const { W } = g, n = Math.max(A.length, B.length), p = Math.min(68, (W - 14) / Math.max(n, 4)), s = p - 9, X = (k, len) => W / 2 + (k - (len - 1) / 2) * p, y1 = 38 + s / 2, y2 = y1 + s + 92, fit = (t) => Math.min(24, s * .46, (s - 5) / t.length * 1.7), half = (sa + sb) / 2;
    g.text("la", W / 2, 14, [`Alice: tổng ${st.swap ? half : sa}`, `Alice: total ${st.swap ? half : sa}`], { size: 16, bold: true, c: "g0" });
    g.text("lb", W / 2, y2 + s / 2 + 22, [`Bob: tổng ${st.swap ? half : sb}`, `Bob: total ${st.swap ? half : sb}`], { size: 16, bold: true, c: "g1" });
    if (st.set) g.box("set", W / 2, y2, B.length * p + 6, s + 14, { t: "", c: "g1", fill: "none", r: 16, layer: 0 });
    const [ha, hb] = st.hit ?? [];
    A.forEach((v, k) => { const go = st.swap && k === ha, t = String(v); g.box("a" + k, go ? X(hb, B.length) : X(k, A.length), go ? y2 : y1, s, s, { t, size: fit(t), c: k === ha ? "g2" : "g0", fill: k === ha || st.now === k ? "tint" : "pane", on: k === ha || st.now === k, dim: st.tried.includes(k) && .4, layer: go ? 2 : 1 }); });
    B.forEach((v, k) => { const go = st.swap && k === hb, t = String(v); g.box("b" + k, go ? X(ha, A.length) : X(k, B.length), go ? y1 : y2, s, s, { t, size: fit(t), c: k === hb ? "g2" : "g1", fill: k === hb ? "tint" : "pane", on: k === hb, layer: go ? 2 : 1 }); });
    if (st.hit && !st.swap) g.line("sw", X(ha, A.length), y1 + s / 2 + 5, X(hb, B.length), y2 - s / 2 - 12, { arrow: true, c: "g2", w: 4 });
    else if (st.need !== undefined) g.text("need", W / 2, (y1 + y2) / 2, [`cần ${st.need}?`.replace("-", "−"), `need ${st.need}?`.replace("-", "−")], { size: 18, bold: true, c: "red" });
    g.text("floor", 0, y2 + s / 2 + 38, "");
  },
};
