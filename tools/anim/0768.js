const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 768, Max Chunks To Make Sorted II. Numbers are bars grouped into chunks, each chunk is remembered by its maximum on a stack, and a smaller newcomer merges every chunk that is too tall for it. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a monotonic stack visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 3, 2, 5, 4, 6, 4, 8]] },
    same: { name: ["Có số bằng nhau", "Equal numbers"], input: [[2, 1, 3, 4, 4]] },
    down: { name: ["Giảm dần", "Descending"], input: [[5, 4, 3, 2, 1]] },
  },
  random() {
    const R = (n) => Math.floor(Math.random() * n), n = 6 + R(4);
    return [Array.from({ length: n }, (_, i) => Math.max(1, Math.min(9, Math.round(1 + i * 7 / n) + R(5) - 2)))];
  },
  code: [
    ["stack = []            # số lớn nhất của từng khúc", "stack = []            # the maximum of each chunk"],
    "for x in arr:",
    "    if not stack or x >= stack[-1]:",
    ["        stack.append(x)              # x tự làm một khúc", "        stack.append(x)              # x is a chunk of its own"],
    "    else:",
    "        top = stack.pop()",
    "        while stack and stack[-1] > x:",
    ["            stack.pop()              # gộp cả khúc này", "            stack.pop()              # merge this one too"],
    ["        stack.append(top)            # khúc gộp giữ số lớn nhất", "        stack.append(top)            # the merged chunk keeps the largest"],
    "return len(stack)",
  ],

  record([A]) {
    const n = A.length, steps = [], S = (k, w) => `${k} ${w}${k === 1 ? "" : "s"}`, order = A.map((_, i) => i);
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, order, chunks: [], ...extra });
    const sortIn = (chunks) => chunks.flatMap(([a, b]) => order.slice(a, b + 1).sort((p, q) => A[p] - A[q] || p - q)), goal = [...A].sort((a, b) => a - b), list = (x) => x.length > 12 ? x.slice(0, 12).join(" ") + " …" : x.join(" ");
    push(0, ["Cắt mảng thành các khúc", "Cut the array into chunks"], [`Cắt ${n} số thành các khúc liền nhau. Sắp xếp <b>riêng từng khúc</b>, rồi ghép lại theo thứ tự cũ.`, `Cut the ${S(n, "number")} into consecutive chunks. Sort <b>each chunk on its own</b>, then join them in the same order.`]);
    push(0, ["Ghép lại phải thành mảng đã sắp", "The result must be sorted"], [`Kết quả phải là ${list(goal)}. Để nguyên một khúc thì luôn đúng. Hãy tìm cách cắt được <b>nhiều khúc nhất</b>.`, `The result must read ${list(goal)}. One single chunk always works. Find the cut with the <b>most chunks</b>.`], { chunks: [[0, n - 1, Math.max(...A), 0]] });
    push(1, ["Thử mọi cách cắt?", "Try every way to cut?"], n > 1 ? [`Giữa ${n} số có ${n - 1} khe, mỗi khe cắt hoặc không: 2 mũ ${n - 1}${n < 40 ? ` = <b>${2 ** (n - 1)}</b>` : ""} cách. Thêm một số là gấp đôi.`, `Between ${n} numbers there ${n === 2 ? "is 1 gap" : `are ${n - 1} gaps`}, each cut or not: 2 to the power ${n - 1}${n < 40 ? ` = <b>${2 ** (n - 1)}</b>` : ""} ways. One more number doubles it.`] : ["Chỉ một số thì chỉ có một cách. Nhưng mỗi số thêm vào sẽ làm số cách cắt tăng gấp đôi.", "With a single number there is one way. But each extra number doubles the count."], { gaps: true });
    const naive = [];
    A.forEach((x, i) => { if (i && x < A[i - 1]) naive.at(-1)[1] = i; else naive.push([i, i]); });
    naive.forEach((c, k) => { c[3] = k % 4; c[2] = Math.max(...A.slice(c[0], c[1] + 1)); });
    const after = sortIn(naive).map((i) => A[i]), bad = after.findIndex((x, i) => i && x < after[i - 1]);
    push(1, ["Cắt ở mọi chỗ không giảm?", "Cut wherever it does not drop?"], bad > 0 ? [`Cắt thành ${naive.length} khúc rồi sắp từng khúc, ta được dãy ${list(after)}. Số <b>${after[bad]}</b> lại đứng sau <b>${after[bad - 1]}</b>: hỏng. Nhìn hai số kề nhau là chưa đủ.`, `That makes ${S(naive.length, "chunk")}, and sorting each gives ${list(after)}. Here <b>${after[bad]}</b> comes after <b>${after[bad - 1]}</b>, which is wrong. Looking at neighbours is not enough.`] : ["Ở đây cách này tình cờ đúng. Nhưng với 2 3 1, nó cắt thành 2 | 3 1 và ra 2 1 3, sai. Nhìn hai số kề nhau là chưa đủ.", "Here it happens to work. But 2 3 1 would be cut into 2 | 3 1 and give 2 1 3, which is wrong. Looking at neighbours is not enough."], bad > 0 ? { chunks: naive, order: sortIn(naive), clash: [bad - 1, bad] } : { chunks: naive });

    // The real run first, so that a cut from the answer can explain the rule.
    const stack = [], chunks = [], run = [], snap = (title, text, lines, extra = {}) => run.push({ part: 2, title, text, lines, order, chunks: chunks.map((c) => [...c]), upto: extra.i, ...extra });
    const name = (c) => c[0] === c[1] ? `${A[c[0]]}` : A.slice(c[0], c[1] + 1).join(" ");
    A.forEach((x, i) => {
      const top = stack.at(-1);
      if (top === undefined || x >= top) {
        stack.push(x); chunks.push([i, i, x, chunks.length ? (chunks.at(-1)[3] + 1) % 4 : 0]);
        snap([`${x}: mở khúc mới`, `${x}: a new chunk`], top === undefined ? ["Chưa có khúc nào. Số đầu tiên tự làm một khúc.", "There is no chunk yet. The first number starts one."] : [`${x} ${x === top ? "bằng" : "lớn hơn"} đỉnh ${top}, nên không số nào phía trước phải đứng sau nó. Nó <b>tự làm một khúc</b>.`, `${x} ${x === top ? "equals" : "is above"} the top ${top}, so nothing before it has to move behind it. It becomes <b>a chunk of its own</b>.`], [1, 2, 3], { i });
      } else {
        const tall = chunks.filter((c) => c[2] > x).length;
        snap([`${x} nhỏ hơn đỉnh ${top}`, `${x} is below the top ${top}`], tall > 1 ? [`${x} phải đứng trước mọi số lớn hơn nó. Có <b>${tall} khúc</b> chứa số lớn hơn ${x}, nên tất cả phải nhập với ${x}.`, `${x} must end up before every larger number. <b>${tall} chunks</b> hold something larger than ${x}, so all of them must join ${x}.`] : [`${x} phải đứng trước ${top}, nên nó <b>không thể</b> nằm ở khúc khác. Phải nhập vào khúc của ${top}.`, `${x} must end up before ${top}, so it <b>cannot</b> live in another chunk. It has to join the chunk of ${top}.`], [4, 5], { i, over: chunks.length - tall });
        stack.pop();
        let gone = chunks.pop();
        while (stack.length && stack.at(-1) > x) { stack.pop(); gone = chunks.pop(); }
        stack.push(top); chunks.push([gone[0], i, top, gone[3]]);
        const under = chunks.at(-2);
        snap([tall > 1 ? `Gộp ${tall} khúc với ${x}` : `Nhập ${x} vào khúc cuối`, tall > 1 ? `Merge ${tall} chunks with ${x}` : `Add ${x} to the last chunk`], [`Khúc mới là ${name(chunks.at(-1))}, số lớn nhất vẫn là <b>${top}</b>.${under ? ` Khúc trước có số lớn nhất ${under[2]}, không quá ${x}, nên dừng gộp.` : ""}`, `The chunk is now ${name(chunks.at(-1))}, and its largest is still <b>${top}</b>.${under ? ` The chunk before has maximum ${under[2]}, not above ${x}, so merging stops.` : ""}`], [6, 7, 8], { i });
      }
    });
    const cut = chunks.length > 1 ? chunks[Math.floor(chunks.length / 2)][0] : null, L = cut && Math.max(...A.slice(0, cut)), R = cut && Math.min(...A.slice(cut));
    push(2, ["Khi nào cắt được?", "When is a cut allowed?"], cut ? [`Cắt được khi mọi số bên trái đều <b>không lớn hơn</b> mọi số bên phải. Ở đây: lớn nhất bên trái là ${L}, nhỏ nhất bên phải là ${R}, cắt được.`, `A cut is fine when everything on the left is <b>at most</b> everything on the right. Here the left maximum is ${L} and the right minimum is ${R}, so it works.`] : ["Cắt được khi mọi số bên trái đều <b>không lớn hơn</b> mọi số bên phải. Số nhỏ đến muộn sẽ xóa hết các chỗ cắt trước đó.", "A cut is fine when everything on the left is <b>at most</b> everything on the right. A small number that comes late removes the earlier cuts."], { cut, lines: [0] });
    push(2, ["Chỉ nhớ số lớn nhất mỗi khúc", "Remember only each maximum"], ["Đi từ trái sang, luôn giữ cách cắt tốt nhất. Mỗi khúc chỉ cần <b>số lớn nhất</b>, xếp vào ngăn xếp. Các số này không bao giờ giảm từ đáy lên đỉnh.", "Walk from the left and always keep the best cut so far. For each chunk store only its <b>maximum</b>, on a stack. These never decrease from bottom to top."], { upto: -1, lines: [0, 1] });
    steps.push(...run);
    const done = sortIn(chunks);
    if (done.some((k, i) => A[k] !== goal[i])) throw new Error("the chunks do not sort the array");
    push(3, [`Kết quả: ${chunks.length} khúc`, `Result: ${S(chunks.length, "chunk")}`], [`Ngăn xếp còn ${stack.length} số, mỗi số là một khúc. Không thể cắt thêm chỗ nào.`, `The stack holds ${S(stack.length, "number")}, one per chunk. No further cut is possible.`], { chunks, end: true, lines: [9] });
    push(3, ["Kiểm tra: sắp riêng từng khúc", "Check: sort each chunk"], [`Các số chỉ đổi chỗ trong khúc của mình, mà cả mảng thành ${list(goal)}. Đúng yêu cầu.`, `Numbers move only inside their own chunk, and the whole array becomes ${list(goal)}, as required.`], { chunks, order: done, end: true });
    push(3, ["Chi phí và điều nên nhớ", "Cost, and what to remember"], ["Mỗi số vào và ra ngăn xếp tối đa một lần: thời gian <b>O(n)</b>, bộ nhớ O(n). Khi số mới có thể phá các quyết định cũ, <b>ngăn xếp đơn điệu</b> gộp chúng rất gọn.", "Every number enters and leaves the stack at most once: <b>O(n)</b> time, O(n) memory. When a newcomer can undo old decisions, a <b>monotonic stack</b> merges them neatly."], { chunks, order: done, end: true });
    return { answer: chunks.length, steps, A, n, hi: Math.max(...A, 1) };
  },

  draw(st, g, { A, n, hi }) {
    const { W } = g, side = W > 640, u = Math.min(side ? 78 : 46, (W - 6) / n), x0 = (W - n * u) / 2, tall = side ? 170 : 150, base = 26 + tall, X = (p) => x0 + (p + .5) * u, bw = u * .66, H = (v) => 26 + v / hi * (tall - 26), shade = (a) => ["g0", "g1", "g3", "g4"][a % 4];
    const colour = [], running = st.upto !== undefined;
    st.chunks.forEach(([a, b, , k]) => { for (let p = a; p <= b; p++) colour[p] = shade(k); });
    st.chunks.forEach(([a, b, m, k], i) => {
      const hot = st.over !== undefined && i >= st.over, mid = (X(a) + X(b)) / 2, w = (b - a + 1) * u - 5;
      g.box("c" + a, mid, base - tall / 2 + 2, w, tall + 24, { c: hot ? "red" : shade(k), fill: "tint", dash: hot, on: hot, r: 9, layer: 0 });
      // The stack: one maximum under each chunk, the top on the right.
      if (running || st.end) {
        const last = running && i === st.chunks.length - 1;
        g.line("sl" + a, mid, base + 15, mid, base + 30, { c: hot ? "red" : shade(k) });
        g.box("s" + a, mid, base + 47, Math.max(28, Math.min(46, u * .85)), 32, { t: String(m), size: 18, c: hot ? "red" : shade(k), fill: "solid", on: last });
        if (last) g.text("top", Math.max(20, Math.min(W - 20, mid)), base + 76, ["đỉnh", "top"], { bold: true, c: "ink", size: 14 });
      }
    });
    st.order.forEach((id, p) => {
      const v = A[id], now = st.i === p, wait = running && p > st.upto, clash = st.clash?.includes(p), h = H(v), c = now || clash ? "red" : colour[p] || (st.cut ? p < st.cut ? "g0" : "g1" : "soft");
      g.box("b" + id, X(p), base - h / 2, bw, h, { c, fill: wait ? "pane" : "solid", on: now, r: 5, dim: wait ? .6 : 0 });
      g.text("v" + id, X(p), base - 14, String(v), { size: side ? 19 : 17, c: wait ? "ink" : "bg", bold: true });
    });
    if (st.i !== undefined && st.over !== undefined) g.line("lev", x0, base - H(A[st.i]), X(st.i), base - H(A[st.i]), { c: "red", dash: true, w: 2, layer: 2 });
    if (st.gaps) for (let p = 1; p < n; p++) { g.line("g" + p, x0 + p * u, 30, x0 + p * u, base + 14, { c: "red", dash: true, w: 1.5 }); g.text("q" + p, x0 + p * u, base + 28, "?", { c: "red", bold: true, size: 16 }); }
    if (st.cut) {
      const x = x0 + st.cut * u, L = Math.max(...A.slice(0, st.cut)), R = Math.min(...A.slice(st.cut));
      g.line("cut", x, 14, x, base + 18, { c: "red", w: 3, dash: true });
      const mid = Math.max(96, Math.min(W - 96, x));
      g.text("cl", mid - 10, base + 40, [`lớn nhất: ${L}`, `largest: ${L}`], { c: "g0", bold: true, a: "end", size: 15 });
      g.text("cr", mid + 10, base + 40, [`nhỏ nhất: ${R}`, `smallest: ${R}`], { c: "g1", bold: true, a: "start", size: 15 });
      g.text("cm", mid, base + 40, "≤", { c: "red", bold: true, size: 18 });
    }
    if (running || st.end) g.text("leg", W / 2, base + 98, ["Dưới mỗi khúc: số lớn nhất, chính là ngăn xếp", "Under each chunk: its maximum (the stack)"], { size: 14 });
    g.text("floor", 0, base + 98, "");
  },
};
