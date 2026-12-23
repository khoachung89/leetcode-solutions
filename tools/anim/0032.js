const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 32, Longest Valid Parentheses. Brackets drop their index onto a stack, pairs are joined by arcs, and a bar shows the balanced run ending at each position. Viewers play, pause, step or scrub, switch language, change speed and try random strings. It reads like a stack visualizer.",
  limit: 40,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [")(()())(()"] },
    book: { name: ["Ví dụ trong lời giải", "Example from the write-up"], input: [")()())"] },
    nest: { name: ["Lồng nhau", "Nested"], input: ["((()))())"] },
  },
  random() {
    return [Array.from({ length: 7 + Math.floor(Math.random() * 5) }, () => Math.random() < .5 ? "(" : ")").join("")];
  },
  code: [
    "stack = [-1]",
    "best = 0",
    "for i, ch in enumerate(s):",
    '    if ch == "(":',
    "        stack.append(i)",
    "    else:",
    "        stack.pop()",
    "        if not stack:",
    ["            stack.append(i)    # mốc chặn mới", "            stack.append(i)    # new barrier"],
    "        else:",
    "            best = max(best, i - stack[-1])",
    "return best",
  ],

  record([s]) {
    const steps = [], n = s.length, pairs = [];
    let stack = [-1], best = 0, span = null;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, stack: null, pairs: [...pairs], best: null, ...extra });
    // Plain answer by trying every piece, used by the introduction and to verify the recorded run.
    let plain = 0, where = null;
    for (let a = 0; a < n; a++) for (let b = a, d = 0; b < n; b++) { d += s[b] === "(" ? 1 : -1; if (d < 0) break; if (!d && b - a + 1 > plain) { plain = b - a + 1; where = [a, b]; } }
    const partner = {}, open = [];
    [...s].forEach((ch, i) => { if (ch === "(") open.push(i); else if (open.length) { const a = open.pop(); partner[a] = i; } });
    const matched = Object.entries(partner).map(([a, b]) => [Number(a), b]);

    push(0, ["Đoạn ngoặc đúng dài nhất", "The longest balanced run"], [`Cho một chuỗi chỉ có “(” và “)”. Tìm độ dài đoạn <b>liền nhau</b> dài nhất mà mọi ngoặc đều có cặp.`, `Given a string of “(” and “)”, find the length of the longest <b>unbroken</b> piece in which every bracket has a partner.`]);
    push(0, plain ? [`Ở đây đáp án là ${plain}`, `Here the answer is ${plain}`] : ["Ở đây đáp án là 0", "Here the answer is 0"], plain ? [`Đoạn từ ${where[0]} tới ${where[1]} cân bằng và dài <b>${plain}</b>. Kéo dài thêm là hỏng.`, `The piece from ${where[0]} to ${where[1]} is balanced and <b>${plain}</b> long. Stretch it further and it breaks.`] : ["Không có cặp “()” nào cả.", "There is no “()” pair at all."], { run: where, pairs: matched.filter(([a, b]) => where && a >= where[0] && b <= where[1]) });

    const total = matched.length * 2;
    push(1, ["Cách dễ nghĩ: đếm số cặp", "The obvious way: count the pairs"], [`Ghép được ${matched.length} cặp, vậy trả lời ${matched.length} × 2 = <b>${total}</b>?`, `We can form ${matched.length} pair${matched.length === 1 ? "" : "s"}, so the answer is ${matched.length} × 2 = <b>${total}</b>?`], { pairs: matched });
    const alone = [...[...s].keys()].filter((i) => !matched.some((p) => p.includes(i)));
    push(1, total !== plain ? ["Sai: các cặp không liền nhau", "Wrong: the pairs are not together"] : ["Lần này may mắn đúng", "Right this time, by luck"], total !== plain
      ? [`Các ngoặc lẻ (màu đỏ) <b>cắt chuỗi thành nhiều đoạn</b>. Đoạn dài nhất chỉ dài ${plain}, không phải ${total}.`, `Lone brackets (red) <b>cut the string into pieces</b>. The longest piece is only ${plain}, not ${total}.`]
      : [`Ở đây mọi cặp nằm liền nhau. Nhưng với “()(()” thì đếm cặp ra 4, còn đáp án đúng là 2, vì ngoặc lẻ <b>cắt chuỗi thành nhiều đoạn</b>.`, `Here all pairs stand together. For “()(()” counting pairs gives 4 but the answer is 2, because a lone bracket <b>cuts the string into pieces</b>.`], { pairs: matched, alone });
    push(1, ["Phải nhớ vị trí, không chỉ số lượng", "Remember positions, not just counts"], ["Nếu biết <b>chỗ cắt gần nhất</b> ở bên trái, độ dài đoạn đúng chỉ là một phép trừ. Vì thế ngăn xếp sẽ cất <b>chỉ số</b>, không cất ký tự.", "If we know the <b>nearest cut</b> on the left, the length of the run is a single subtraction. So the stack will hold <b>indices</b>, not characters."], { alone });

    const snap = () => ({ stack: [...stack], best, span });
    push(2, ["Đặt mốc chặn −1", "Put down the barrier −1"], ["Đáy ngăn xếp luôn là <b>mốc chặn</b>: vị trí cuối cùng không thể thuộc đoạn đúng nào. Lúc đầu nó nằm ngay trước chuỗi, tức −1.", "The bottom of the stack is always the <b>barrier</b>: the last position that cannot belong to a balanced run. It starts just before the string, at −1."], { ...snap(), lines: [0, 1] });
    for (let i = 0; i < n; i++) {
      if (s[i] === "(") {
        stack.push(i);
        push(2, [`Vị trí ${i}: gặp “(”`, `Position ${i}: “(”`], [`Cất chỉ số <b>${i}</b> lên đỉnh, chờ ngoặc đóng của nó.`, `Push index <b>${i}</b>; it waits for its closing bracket.`], { ...snap(), at: i, lines: [2, 3, 4] });
        continue;
      }
      const top = stack.pop();
      if (!stack.length) {
        stack.push(i);
        push(2, [`Vị trí ${i}: “)” không có cặp`, `Position ${i}: “)” has no partner`], [`Lấy ${top === -1 ? "−1" : top} ra thì ngăn xếp rỗng. Không đoạn đúng nào vượt qua được chỗ này, nên <b>${i}</b> thành mốc chặn mới.`, `Popping ${top === -1 ? "−1" : top} leaves the stack empty. No balanced run can cross this spot, so <b>${i}</b> becomes the new barrier.`], { ...snap(), at: i, barrier: i, lines: [5, 6, 7, 8] });
        continue;
      }
      pairs.push([top, i]);
      const base = stack.at(-1), size = i - base, better = size > best, name = base === -1 ? "(−1)" : base;
      if (better) { best = size; span = [base + 1, i]; }
      push(2, [`Vị trí ${i}: “)” ghép với ${top}`, `Position ${i}: “)” pairs with ${top}`], [`Đỉnh ngăn xếp giờ là ${base === -1 ? "−1" : base}, ngay trước đoạn đúng kết thúc ở đây. Độ dài: ${i} − ${name} = <b>${size}</b>${better ? ", kỷ lục mới" : `, chưa vượt ${best}`}.`, `The top is now ${base === -1 ? "−1" : base}, just before the balanced run that ends here. Length: ${i} − ${name} = <b>${size}</b>${better ? ", a new best" : `, not above ${best}`}.`], { ...snap(), at: i, run: [base + 1, i], lines: [5, 6, 9, 10] });
    }
    if (best !== plain) throw new Error("recorded run differs from trying every piece");
    const look = { ...snap(), run: span };
    push(3, ["Xong", "Done"], [`Đoạn đúng dài nhất có độ dài <b>${best}</b>. Mỗi ký tự chỉ xét đúng một lần.`, `The longest balanced run has length <b>${best}</b>. Each character was looked at exactly once.`], { ...look, lines: [11] });
    push(3, ["Chi phí", "Cost"], ["Mỗi chỉ số vào ngăn xếp nhiều nhất một lần và ra nhiều nhất một lần: thời gian <b>O(n)</b>, bộ nhớ O(n).", "Each index enters the stack at most once and leaves at most once: <b>O(n)</b> time, O(n) memory."], look);
    push(3, ["Điều nên nhớ", "What to remember"], ["Cất <b>chỉ số</b> vào ngăn xếp thay vì ký tự, và giữ một <b>mốc chặn</b> ở đáy. Khi đó khoảng cách tới đỉnh chính là độ dài cần tìm.", "Put <b>indices</b> on the stack rather than characters, and keep a <b>barrier</b> at the bottom. Then the distance to the top is the length you want."], look);
    return { s, n, answer: best, steps };
  },

  draw(st, g, { s, n }) {
    const { W } = g, pitch = Math.min(62, (W - 4) / (n + 1)), c = pitch - Math.max(3, pitch * .12), y = 92, x0 = (W - pitch * (n + 1)) / 2 + pitch * 1.5, X = (i) => x0 + i * pitch, size = Math.min(26, c * .6);
    const inRun = (i) => st.run && i >= st.run[0] && i <= st.run[1], used = st.stack || [];
    // Position −1, just before the string.
    if (st.stack) g.box("ghost", X(-1), y, c, c, { dash: true, fill: "none", c: st.stack[0] === -1 ? "red" : "line" });
    if (st.stack) g.text("i-1", X(-1), y + c / 2 + 14, "−1", { size: 13, c: st.stack[0] === -1 ? "red" : "soft", bold: st.stack[0] === -1 });
    for (const [a, b] of st.pairs) {
      const inside = !st.run || inRun(a) && inRun(b);
      g.line(`p${a}`, X(a), y - c / 2 - 2, X(b), y - c / 2 - 2, { bend: Math.min(34, 7 + (b - a) * pitch * .1), c: inside ? "g2" : "soft", w: 2.5, dim: !inside });
    }
    [...s].forEach((ch, i) => {
      const at = st.at === i, lone = st.alone?.includes(i), base = st.stack?.[0] === i;
      g.box("c" + i, X(i), y, c, c, { t: ch, size, c: at || lone || base ? "red" : inRun(i) ? "g2" : used.includes(i) ? "g0" : "line", fill: inRun(i) || lone || used.includes(i) ? "tint" : "pane", on: at || lone, pop: at, dim: st.at !== undefined && i > st.at && .5 });
      g.text("i" + i, X(i), y + c / 2 + 14, String(i), { size: 13, c: at || base ? "red" : "soft", bold: at || base });
    });
    const barY = y + c / 2 + 34;
    if (st.run) {
      const a = X(st.run[0]) - c / 2, b = X(st.run[1]) + c / 2;
      g.box("run", (a + b) / 2, barY, b - a, 7, { r: 4, c: "g2", fill: "solid" });
      g.text("rt", Math.max(50, Math.min(W - 50, (a + b) / 2)), barY + 18, [`dài ${st.run[1] - st.run[0] + 1}`, `length ${st.run[1] - st.run[0] + 1}`], { c: "g2", bold: true });
    }
    const low = barY + 66, sc = Math.min(48, (W - 100) / 8), label = W < 500 ? 84 : 110;
    if (st.stack) {
      const start = Math.max(0, (W - pitch * (n + 1)) / 2);
      g.text("st", start, low, ["Ngăn xếp", "Stack"], { a: "start", c: "ink", bold: true, size: 16 });
      const step = Math.min(sc + 6, (W - start - label) / Math.max(st.stack.length, 1)), w = Math.min(sc, step - 3);
      g.line("floor", start + label - 4, low - sc / 2 - 2, start + label - 4, low + sc / 2 + 2, { c: "ink", w: 3 });
      st.stack.forEach((v, k) => g.box("k" + v, start + label + 4 + w / 2 + k * step, low, w, Math.min(sc, 40), { t: v === -1 ? "−1" : v, size: Math.min(18, w * .5), c: k ? "g0" : "red", fill: "tint", on: k === st.stack.length - 1, from: v < 0 ? undefined : [X(v), y] }));
      g.text("bt", start, low + 42, [`Dài nhất tới giờ: ${st.best}`, `Best so far: ${st.best}`], { a: "start", c: "ink", bold: true, size: 16 });
      g.text("bh", start + (W < 500 ? 160 : 190), low + 42, W < 500 ? ["đỏ: mốc chặn", "red: barrier"] : ["ô đỏ ở đáy là mốc chặn", "the red cell at the bottom is the barrier"], { a: "start", size: 14 });
    }
  },
};
