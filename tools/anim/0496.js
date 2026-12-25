const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 496, Next Greater Element I. Numbers wait on a decreasing stack until a larger one arrives and answers them all at once. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a monotonic stack visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 1, 2], [1, 3, 4, 2]] },
    late: { name: ["Đợi tới cuối", "A long wait"], input: [[1, 3, 5, 2, 4], [6, 5, 4, 3, 2, 1, 7]] },
    none: { name: ["Không có số lớn hơn", "Nothing greater"], input: [[3, 1], [5, 4, 3, 2, 1]] },
  },
  random() { const shuffle = (a) => { for (let k = a.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [a[k], a[j]] = [a[j], a[k]]; } return a; }, b = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 4 + Math.floor(Math.random() * 4)); return [shuffle([...b]).slice(0, 2 + Math.floor(Math.random() * 3)), b]; },
  code: [
    "nxt, stack = {}, []",
    "for x in nums2:",
    "    while stack and stack[-1] < x:",
    "        nxt[stack.pop()] = x",
    "    stack.append(x)",
    "return [nxt.get(x, -1) for x in nums1]",
  ],

  record([a, b]) {
    const show = (v) => String(v).replace("-", "−"), plain = a.map((x) => b.slice(b.indexOf(x)).find((y) => y > x) ?? -1), steps = [], stack = [], nxt = {};
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, stack: [...stack], nxt: { ...nxt }, ...extra }), list = (xs) => xs.map((v) => `<b>${v}</b>`).join(", ");

    push(0, ["Số lớn hơn đầu tiên ở bên phải", "The first greater number to the right"], [`Với mỗi số của nums1, tìm nó trong nums2, rồi nhìn sang phải: số <b>đầu tiên lớn hơn</b> là số nào? Không có thì −1.`, `Find each number of nums1 in nums2 and look right: which number is <b>the first greater one</b>? If none, −1.`]);
    push(0, ["Kết quả mong muốn", "What we want"], [a.map((x, k) => `${x} → <b>${show(plain[k])}</b>`).join(", ") + ".", a.map((x, k) => `${x} → <b>${show(plain[k])}</b>`).join(", ") + "."], { goal: plain });
    push(1, ["Mỗi số lại dò sang phải?", "Scan right for every number?"], ["Cùng một đoạn bị dò lại nhiều lần: <b>O(n·m)</b>.", "The same stretch is scanned again and again: <b>O(n·m)</b>."]);
    push(1, ["Để các số đứng chờ", "Let the numbers wait"], ["Số nào chưa có câu trả lời thì <b>xếp chồng lên</b>. Khi số lớn hơn tới, nó trả lời cho <b>mọi số nhỏ hơn ở trên đỉnh</b>.", "A number with no answer yet <b>goes on a stack</b>. When a greater one arrives, it answers <b>all the smaller ones on top</b>."]);

    push(2, ["Ngăn xếp còn trống", "The stack is empty"], ["Đọc nums2 từ trái sang phải.", "Read nums2 from left to right."], { board: true, lines: [0] });
    b.forEach((x, i) => {
      const popped = [];
      while (stack.length && stack[stack.length - 1] < x) { const t = stack.pop(); nxt[t] = x; popped.push(t); }
      const top = stack[stack.length - 1];
      stack.push(x);
      push(2, popped.length ? [`${x} trả lời cho ${popped.join(", ")}`, `${x} answers ${popped.join(", ")}`] : [`${x} đứng chờ`, `${x} waits`], [`${popped.length ? `Lấy ${list(popped)} ra. ` : ""}${top === undefined ? popped.length ? "Ngăn xếp trống, " : "Chưa có ai chờ, " : `${top} vẫn lớn hơn nên ở lại. `}${top === undefined ? `đặt ${x} vào.` : `Đặt ${x} lên trên.`}`, `${popped.length ? `Take ${list(popped)} off. ` : ""}${top === undefined ? popped.length ? "The stack is empty; " : "Nobody is waiting; " : `${top} is larger and stays. `}${top === undefined ? `put ${x} on it.` : `Put ${x} on top.`}`], { board: true, i, popped, lines: popped.length ? [1, 2, 3, 4] : [1, 2, 4] });
    });
    push(2, ["Còn lại trên ngăn xếp", "Left on the stack"], [`${list(stack)}: không có số lớn hơn nào ở bên phải, nên là <b>−1</b>.`, `${list(stack)}: nothing greater to the right, so <b>−1</b>.`], { board: true, left: true, lines: [1] });
    const answer = a.map((x) => nxt[x] ?? -1);
    if (answer.join() !== plain.join()) throw new Error("recorded run differs from scanning");

    const end = { board: true, goal: answer };
    push(3, ["Xong", "Done"], [`Tra bảng cho từng số của nums1: <b>[${answer.map(show).join(", ")}]</b>.`, `Look up each number of nums1: <b>[${answer.map(show).join(", ")}]</b>.`], { ...end, lines: [5] });
    push(3, ["Chi phí", "Cost"], ["Mỗi số vào và ra ngăn xếp nhiều nhất một lần: thời gian <b>O(n + m)</b>. Bộ nhớ <b>O(m)</b>.", "Each number enters and leaves the stack at most once: <b>O(n + m)</b> time. <b>O(m)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["“Số lớn hơn kế tiếp” là dấu hiệu của <b>ngăn xếp đơn điệu</b>. Bài 503, 739 và 84 dùng cùng ý.", "“Next greater” is the sign of a <b>monotonic stack</b>. Problems 503, 739 and 84 share the idea."], end);
    return { a, b, answer, steps };
  },

  draw(st, g, { a, b }) {
    const { W } = g, n = b.length, pitch = Math.min(66, (W - 8) / Math.max(n, 5)), c = Math.min(46, pitch - 5), X = (k) => W / 2 + (k - (n - 1) / 2) * pitch, y1 = 56, y2 = y1 + c + 34, show = (v) => String(v).replace("-", "−"), size = (v) => Math.min(c * .46, (c - 6) / show(v).length * 1.7);
    g.text("l2", W / 2, 12, st.popped?.length ? "" : "nums2", { size: 14, c: "soft" });
    b.forEach((v, k) => {
      const now = st.i === k, waits = st.stack.includes(v), pop = st.popped?.includes(v), ans = st.nxt[v];
      g.box("v" + v, X(k), y1, c, c, { t: String(v), size: size(v), c: now ? "g0" : pop ? "g2" : waits && st.board ? "g1" : ans ? "g2" : "line", fill: now || pop || waits && st.board ? "tint" : "pane", on: now || pop, dim: st.i < k && .5 });
      if (st.board) g.box("a" + v, X(k), y2, c, Math.min(34, c), { t: ans ? String(ans) : st.left || st.part === 3 ? "−1" : "?", size: size(v) * .9, c: ans ? "g2" : st.left || st.part === 3 ? "red" : "line", fill: ans ? "tint" : "none", dash: !ans && !(st.left || st.part === 3), on: pop });
    });
    if (st.popped) st.popped.forEach((v) => { const k = b.indexOf(v); g.line("p" + v, X(st.i), y1 - c / 2 - 4, X(k), y1 - c / 2 - 4, { bend: -Math.min(16, 6 + (st.i - k) * 3), arrow: true, c: "g2" }); });
    const y3 = y2 + 66;
    // The stack lies on its side: its top is at the right end.
    if (st.board && !st.goal) {
      const m = st.stack.length, sx = (k) => W / 2 + (k - (n - 1) / 2) * pitch;
      g.box("tray", W / 2, y3, n * pitch + 4, c + 8, { t: "", fill: "none", c: "line", layer: 0, r: 8 });
      st.stack.forEach((v, k) => g.box("s" + v, sx(k), y3, c - 4, c - 4, { t: String(v), size: size(v) * .92, c: st.left ? "red" : "g1", fill: "tint", on: k === m - 1 && !st.left, from: k === m - 1 && st.i !== undefined ? [X(st.i), y1] : undefined }));
      g.text("ls", W / 2, y3 + c / 2 + 20, ["đang chờ (đỉnh ở bên phải)", "waiting (top on the right)"], { size: 14, c: "g1" });
    } else a.forEach((v, k) => {
      const w = Math.min(90, (W - 6) / a.length), x = W / 2 + (k - (a.length - 1) / 2) * w, t = st.goal ? `${v} → ${show(st.goal[k])}` : String(v);
      g.box("q" + v, x, y3, w - 6, 42, { t, size: Math.min(19, (w - 12) / t.length * 1.7), c: st.goal ? st.goal[k] < 0 ? "red" : "g2" : "g3", fill: "tint" });
    });
    if (!(st.board && !st.goal)) g.text("ls", W / 2, y3 + 38, "nums1", { size: 14, c: "soft" });
    g.text("floor", 0, y3 + c / 2 + 34, "");
  },
};
