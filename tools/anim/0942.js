const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 942, DI String Match. For an I take the smallest number left, for a D the largest, and the next step can never fail. Viewers play, pause, step or scrub, switch language, change speed and try random strings. It reads like a greedy two ends visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["IDID"] },
    down: { name: ["Xuống rồi lên", "Down, then up"], input: ["DDI"] },
    long: { name: ["Dài hơn", "A longer one"], input: ["IIDDID"] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n); return [Array.from({ length: 4 + f(5) }, () => "ID"[f(2)]).join("")]; },
  expected: (c) => (c.output.$check ? undefined : c.output),
  raw: (x) => x,
  code: [
    "lo, hi = 0, len(s)",
    "res = []",
    "for c in s:",
    "    if c == \"I\":",
    "        res.append(lo); lo += 1",
    "    else:",
    "        res.append(hi); hi -= 1",
    "res.append(lo)",
    "return res",
  ],

  record([s]) {
    const n = s.length, steps = [], res = [];
    let lo = 0, hi = n;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, res: [...res], lo, hi, ...extra });

    push(0, ["Xếp số theo dấu lên xuống", "Arrange numbers by up and down"], [`Dùng mỗi số từ <b>0 đến ${n}</b> đúng một lần. <b>I</b>: số sau lớn hơn. <b>D</b>: số sau nhỏ hơn. Cách xếp nào đúng cũng được.`, `Use each number from <b>0 to ${n}</b> once. <b>I</b>: the next one is larger. <b>D</b>: the next one is smaller. Any right order will do.`]);
    const at = steps.length;
    push(1, ["Thử mọi hoán vị?", "Try every order?"], [`Có ${n + 1}! cách xếp. <b>Quá nhiều.</b>`, `There are ${n + 1}! orders. <b>Far too many.</b>`]);
    push(1, ["Lấy số ở tận cùng", "Take from the ends"], ["Gặp I thì đặt <b>số nhỏ nhất còn lại</b>: đặt gì sau nó cũng lớn hơn. Gặp D thì đặt <b>số lớn nhất còn lại</b>: đặt gì sau cũng nhỏ hơn.", "For I place <b>the smallest left</b>: whatever follows is larger. For D place <b>the largest left</b>: whatever follows is smaller."]);

    push(2, [`Còn đủ các số 0…${n}`, `All of 0…${n} are left`], [`lo = 0, hi = ${n}.`, `lo = 0, hi = ${n}.`], { lines: [0, 1] });
    [...s].forEach((c, i) => { const up = c === "I", v = up ? lo++ : hi--; res.push(v); push(2, [`${c}: đặt ${v}`, `${c}: place ${v}`], up ? ["Nhỏ nhất còn lại, nên số sau <b>chắc chắn lớn hơn</b>.", "The smallest left, so the next <b>must be larger</b>."] : ["Lớn nhất còn lại, nên số sau <b>chắc chắn nhỏ hơn</b>.", "The largest left, so the next <b>must be smaller</b>."], { i, v, lines: up ? [2, 3, 4] : [2, 5, 6] }); });
    res.push(lo);
    push(2, [`Còn đúng một số: ${lo}`, `One number is left: ${lo}`], ["lo và hi gặp nhau. Đặt nó vào cuối.", "lo and hi have met. It goes last."], { v: lo, lines: [7] });
    const answer = [...res];
    // Reference check: every sign holds and every number is used once.
    if (new Set(answer).size !== n + 1 || Math.max(...answer) !== n || [...s].some((c, i) => (answer[i] < answer[i + 1]) !== (c === "I"))) throw new Error("the order breaks a sign");
    steps.splice(at, 0, { part: 0, title: ["Một cách xếp đúng", "One right order"], text: [`<b>[${answer.join(", ")}]</b>`, `<b>[${answer.join(", ")}]</b>`], res: answer, lo, hi });

    push(3, ["Xong", "Done"], [`Trả về <b>[${answer.join(", ")}]</b>.`, `Return <b>[${answer.join(", ")}]</b>.`], { lines: [8] });
    push(3, ["Chi phí", "Cost"], ["Mỗi dấu một bước: thời gian <b>O(n)</b>. Ngoài kết quả chỉ cần <b>O(1)</b> bộ nhớ.", "One step per sign: <b>O(n)</b> time. Besides the result, <b>O(1)</b> memory."]);
    push(3, ["Điều nên nhớ", "What to remember"], ["Tham lam: chọn số làm cho bước sau <b>không thể sai</b>. Hai con trỏ lo, hi là đủ để biết những số còn lại.", "Greedy: pick the number that makes the next step <b>impossible to fail</b>. Two pointers, lo and hi, describe all that is left."]);
    return { s, n, answer, steps };
  },

  draw(st, g, { s, n }) {
    const { W } = g, p = Math.min(66, (W - 14) / Math.max(n + 1, 4)), d = Math.min(40, p - 6), X = (i) => W / 2 + (i - n / 2) * p, H = 120, base = 34 + H, Y = (v) => base - v / n * H, low = base + 86, sz = Math.min(19, d * .55);
    [...s].forEach((c, i) => { const up = c === "I", now = st.i === i, x = (X(i) + X(i + 1)) / 2; g.text("s" + i, x, base + 40, c, { size: Math.min(22, p * .5), bold: true, c: up ? "g2" : "g1", dim: st.part === 2 && st.i !== undefined && !now && .5 }); if (st.res.length > i + 1) g.line("l" + i, X(i), Y(st.res[i]), X(i + 1), Y(st.res[i + 1]), { layer: 0, w: 3, c: up ? "g2" : "g1" }); });
    for (let v = 0; v <= n; v++) { const at = st.res.indexOf(v), put = at >= 0, now = st.v === v, t = String(v); g.box("n" + v, put ? X(at) : X(v), put ? Y(v) : low, d, d, { t, size: sz, r: d / 2, c: put ? s[at] === "I" ? "g2" : s[at] === "D" ? "g1" : "g3" : "g0", fill: put ? "tint" : "pane", on: now }); }
    if (st.part === 2 && st.res.length <= n) { const same = st.lo === st.hi; g.tag("lo", X(st.lo), low + d / 2 + 4, low + d / 2 + 24, same ? "lo = hi" : "lo", "g2"); if (!same) g.tag("hi", X(st.hi), low + d / 2 + 4, low + d / 2 + 24, "hi", "g1"); }
    g.text("floor", 0, low + d / 2 + 40, "");
  },
};
