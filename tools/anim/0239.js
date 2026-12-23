const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 239, Sliding Window Maximum. Values stand as bars, a window slides over them, and a queue keeps only the bars that can still become the largest, always going down from front to back. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a monotonic deque visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 1, 2, 5, 4, 2, 1, 6], 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 3, -1, -3, 5, 3, 6, 7], 3] },
    down: { name: ["Dãy giảm dần", "Going down"], input: [[9, 8, 7, 6, 5], 2] },
  },
  random() {
    const n = 6 + Math.floor(Math.random() * 3);
    return [Array.from({ length: n }, () => Math.floor(Math.random() * 13) - 3), 2 + Math.floor(Math.random() * 3)];
  },
  code: [
    ["dq = deque()   # giữ chỉ số, giá trị giảm dần", "dq = deque()   # holds indices, values going down"],
    "result = []",
    "for i, x in enumerate(nums):",
    "    while dq and nums[dq[-1]] <= x:",
    "        dq.pop()",
    "    dq.append(i)",
    "    if dq[0] <= i - k:",
    "        dq.popleft()",
    "    if i >= k - 1:",
    "        result.append(nums[dq[0]])",
    "return result",
  ],

  record([A, k]) {
    const n = A.length, W = n - k + 1, steps = [], M = (x) => x < 0 ? "−" + -x : String(x), B = (l) => l.map((x) => `<b>${M(x)}</b>`), join = (l, w) => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + ` ${w} ` + l.at(-1);
    const plain = Array.from({ length: W }, (_, i) => Math.max(...A.slice(i, i + k)));
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, dq: [], out: [], ...extra });

    push(0, [`Khung trượt rộng ${k}`, `A sliding window ${k} wide`], [`Một khung chứa ${k} số trượt từ trái sang phải, mỗi lần một ô. Ở mỗi chỗ dừng, hãy cho biết <b>số lớn nhất trong khung</b>.`, `A window holding ${k} number${k === 1 ? "" : "s"} slides from left to right, one cell at a time. At each stop, report the <b>largest number inside</b>.`], { win: k - 1 });
    push(0, [`Có ${W} chỗ dừng`, W === 1 ? "There is 1 stop" : `There are ${W} stops`], [`Vậy có ${W} đáp án, ghi ngay dưới ô cuối của mỗi khung. Khung cuối cùng cho ${M(plain.at(-1))}.`, `So there ${W === 1 ? "is 1 answer" : `are ${W} answers`}, written below the last cell of each window. The last window gives ${M(plain.at(-1))}.`], { win: n - 1, out: plain });
    push(1, ["Cách dễ nghĩ: mỗi khung quét lại", "The obvious way: rescan each window"], [`${W} khung × ${k} số = <b>${W * k}</b> lần xem. Với 100.000 số và khung rộng 50.000 thì khoảng <b>2,5 tỷ</b> lần, dù hai khung liền nhau gần như giống hệt.`, `${W} window${W === 1 ? "" : "s"} × ${k} number${k === 1 ? "" : "s"} = <b>${W * k}</b> looks. With 100,000 numbers and a window of 50,000 that is about <b>2.5 billion</b>, although neighbouring windows are almost the same.`], { win: Math.min(k, n - 1), was: k < n ? k - 1 : undefined });
    // A window whose largest value leaves and is not replaced by something as large.
    let leave = -1;
    for (let i = k; i < n && leave < 0; i++) if (A[i - k] > Math.max(...A.slice(i - k + 1, i + 1))) leave = i;
    push(1, ["Chỉ nhớ một số lớn nhất?", "Remember only the largest?"], leave >= 0 ? [`Khi khung rời khỏi ${M(A[leave - k])}, số lớn nhất biến mất. Ai thay nó? Không nhớ gì khác thì phải <b>quét lại cả khung</b>.`, `When the window leaves ${M(A[leave - k])} behind, the largest is gone. Who takes over? With nothing else remembered, we must <b>rescan the whole window</b>.`] : ["Nếu số lớn nhất trượt ra khỏi khung thì ai thay nó? Không nhớ gì khác thì phải <b>quét lại cả khung</b>.", "If the largest slides out of the window, who takes over? With nothing else remembered, we must <b>rescan the whole window</b>."], leave >= 0 ? { win: leave, lost: leave - k } : { win: k - 1 });

    let duel = null;
    if (k > 1) for (let i = 1; i < n && !duel; i++) if (A[i - 1] <= A[i]) duel = [i - 1, i];
    push(2, ["Số nào hết cơ hội thì bỏ đi", "Drop whoever has no chance left"], duel ? [`${M(A[duel[0]])} đứng trước ${M(A[duel[1]])} và không lớn hơn. ${M(A[duel[1]])} <b>ở lại trong khung lâu hơn</b>, nên từ giờ ${M(A[duel[0]])} không bao giờ là lớn nhất nữa. Bỏ được.`, `${M(A[duel[0]])} comes before ${M(A[duel[1]])} and is not larger. ${M(A[duel[1]])} <b>stays in the window longer</b>, so ${M(A[duel[0]])} can never be the largest again. Drop it.`] : ["Nếu một số cũ không lớn hơn số mới, số mới <b>ở lại trong khung lâu hơn</b>, nên số cũ không bao giờ là lớn nhất nữa. Bỏ được.", "If an older number is not larger than a new one, the new one <b>stays in the window longer</b>, so the old one can never be the largest again. Drop it."], { duel, lines: [0, 3, 4] });
    push(2, ["Hàng đợi luôn giảm dần", "The queue always goes down"], ["Những số còn lại xếp thành một hàng <b>giảm dần từ đầu tới cuối</b>. Vậy số ở đầu hàng luôn là số lớn nhất. Ta lưu chỉ số để biết khi nào nó ra khỏi khung.", "The ones that remain form a queue <b>going down from front to back</b>. So the front is always the largest. We store indices to know when it leaves the window."], { showQ: true, lines: [0, 1] });

    const dq = [], out = [];
    let pops = 0;
    for (let i = 0; i < n; i++) {
      const x = A[i], gone = [];
      while (dq.length && A[dq.at(-1)] <= x) gone.push(dq.pop());
      pops += gone.length;
      dq.push(i);
      const full = i >= k - 1, wait = full ? ["", ""] : [` Khung chưa đủ ${k} số, chưa có đáp án.`, ` The window does not hold ${k} yet, so no answer.`];
      const old = dq[0] <= i - k ? dq[0] : null;
      push(2, gone.length ? [`${M(x)} vào, đẩy ${gone.length} số ra`, `${M(x)} comes in and pushes out ${gone.length}`] : [`${M(x)} vào cuối hàng`, `${M(x)} joins the back`], gone.length ? [`Từ cuối hàng, ${join(B(gone.map((q) => A[q])), "và")} không lớn hơn ${M(x)} nên bị bỏ. Rồi ${M(x)} vào cuối hàng.${wait[0]}`, `From the back, ${join(B(gone.map((q) => A[q])), "and")} ${gone.length > 1 ? "are" : "is"} not larger than ${M(x)}, so ${gone.length > 1 ? "they go" : "it goes"}. Then ${M(x)} joins the back.${wait[1]}`] : dq.length > 1 ? [`Số cuối hàng là ${M(A[dq.at(-2)])}, lớn hơn ${M(x)}. ${M(x)} <b>vẫn còn cơ hội</b> khi các số trước ra khỏi khung, nên giữ lại.${wait[0]}`, `The back of the queue is ${M(A[dq.at(-2)])}, larger than ${M(x)}. ${M(x)} <b>still has a chance</b> once those before it leave, so keep it.${wait[1]}`] : [`Hàng đang trống, nên ${M(x)} đứng đầu.${wait[0]}`, `The queue is empty, so ${M(x)} is at the front.${wait[1]}`], { win: i, i, dq: [...dq], gone, out: [...out], showQ: true, lines: gone.length ? [2, 3, 4, 5] : [2, 3, 5] });
      if (old !== null) dq.shift();
      if (full) {
        out.push(A[dq[0]]);
        push(2, old !== null ? [`${M(A[old])} đã ra khỏi khung`, `${M(A[old])} has left the window`] : [`Đáp án của khung này: ${M(out.at(-1))}`, `This window's answer: ${M(out.at(-1))}`], old !== null ? [`Đầu hàng ở vị trí ${old}, mà khung bắt đầu từ ${i - k + 1}. Bỏ nó khỏi đầu hàng. Số kế tiếp, <b>${M(out.at(-1))}</b>, <b>đã sẵn sàng thay thế</b>.`, `The front was at position ${old}, but the window starts at ${i - k + 1}. Take it off the front. The next one, <b>${M(out.at(-1))}</b>, is <b>ready to take over</b>.`] : [`Đầu hàng vẫn nằm trong khung (từ ${i - k + 1} tới ${i}), nên nó là số lớn nhất: <b>${M(out.at(-1))}</b>. Không phải quét lại.`, `The front is still inside the window (${i - k + 1} to ${i}), so it is the largest: <b>${M(out.at(-1))}</b>. No rescan needed.`], { win: i, dq: [...dq], old, out: [...out], best: dq[0], showQ: true, lines: old !== null ? [6, 7, 8, 9] : [6, 8, 9] });
      }
    }
    if (JSON.stringify(out) !== JSON.stringify(plain)) throw new Error("the queue and the plain scan disagree");
    const look = { win: n - 1, out: [...out] };
    push(3, ["Xong", "Done"], [`Kết quả: ${join(B(out), "và")}.`, `The result: ${join(B(out), "and")}.`], { ...look, lines: [10] });
    push(3, ["Chi phí", "Cost"], [`Mỗi số vào hàng đúng một lần và ra nhiều nhất một lần, nên thời gian là <b>O(n)</b>, dù có vòng while. Hàng đợi chứa tối đa k số: <b>O(k)</b> bộ nhớ.`, `Each number enters the queue exactly once and leaves at most once, so the time is <b>O(n)</b> despite the while loop. The queue holds at most k numbers: <b>O(k)</b> memory.`], look);
    push(3, ["Điều nên nhớ", "What to remember"], ["Cần số lớn nhất của một đoạn đang di chuyển? Giữ một hàng <b>giảm dần</b>: người mới tới loại mọi người trước đó không lớn hơn mình.", "Need the largest of a moving range? Keep a queue that <b>goes down</b>: a newcomer removes everyone before it who is not larger."], look);
    return { A, k, n, answer: out, steps, M };
  },

  draw(st, g, { A, k, n, M }) {
    const { W } = g, side = W >= 700, c = Math.min(side ? 78 : 48, (W - 8) / n), x0 = (W - c * n) / 2, X = (i) => x0 + (i + .5) * c, hi = Math.max(...A), lo = Math.min(...A), tall = side ? 96 : 84, base = 18 + 38 + tall, H = (v) => 38 + (hi === lo ? tall / 2 : (v - lo) / (hi - lo) * tall), low = Math.max(...A.map((v) => M(v).length));
    const frame = (key, i, o) => { const a = Math.max(0, i - k + 1); g.box(key, (X(a) + X(i)) / 2, (base + 4) / 2 + 2, X(i) - X(a) + c, base + 4, { r: 8, fill: "none", layer: 0, ...o }); };
    if (st.was !== undefined) frame("was", st.was, { c: "soft", dash: true, edge: 2 });
    if (st.win !== undefined) frame("win", st.win, { c: "g1", on: true });
    A.forEach((v, i) => {
      const gone = st.gone?.includes(i) || st.old === i || st.lost === i || st.duel?.[0] === i, now = st.i === i || st.duel?.[1] === i, best = st.best === i, inQ = st.dq.includes(i), inside = st.win === undefined || i <= st.win && i > st.win - k;
      const color = gone || now ? "red" : best ? "g2" : inQ ? "g0" : "soft";
      g.box("b" + i, X(i), base - H(v) / 2, c - 10, H(v), { r: 4, c: color, fill: now || best || inQ ? "tint" : gone ? "none" : "pane", on: gone || now || best || inQ, dash: gone, dim: !inside && !gone && .4 });
      g.text("v" + i, X(i), base - 13, M(v), { size: Math.min(18, (c - 10) / low * 1.5), c: gone ? "red" : "ink", bold: inQ || now || best, dim: !inside && !gone && .5 });
      if (gone) g.line("x" + i, X(i) - 9, base - H(v) + 2, X(i) + 9, base - H(v) + 16, { c: "red", w: 3, layer: 2 }), g.line("y" + i, X(i) + 9, base - H(v) + 2, X(i) - 9, base - H(v) + 16, { c: "red", w: 3, layer: 2 });
      g.text("i" + i, X(i), base + 16, String(i), { size: 14, c: now ? "red" : "soft" });
    });
    // The tops of the bars in the queue, joined: always going down.
    for (let q = 1; q < st.dq.length; q++) g.line("s" + st.dq[q], X(st.dq[q - 1]), base - H(A[st.dq[q - 1]]), X(st.dq[q]), base - H(A[st.dq[q]]), { c: "g0", w: 3, layer: 2 });
    const yo = base + 68, yq = yo + 78, s = Math.min(c - 6, 44);
    g.text("floor", 0, yq + 34, "");
    if (st.out.length) {
      g.text("co", x0 + c * n / 2, yo - 31, ["số lớn nhất của khung kết thúc tại đây", "largest of the window ending here"], { size: 14, c: "g2", bold: true });
      st.out.forEach((v, q) => { const i = q + k - 1, fresh = st.best !== undefined && q === st.out.length - 1; g.box("o" + i, X(i), yo, s, 32, { t: M(v), size: Math.min(18, s / low * 1.3), c: "g2", fill: fresh ? "solid" : "tint", on: fresh, from: fresh ? [X(st.best), base - 13] : undefined }); });
    }
    if (st.showQ) {
      const m = Math.max(st.dq.length, 1), pw = Math.min(60, W / Math.max(k, 3)), l = W / 2 - pw * m / 2;
      g.text("cq", W / 2, yq - 31, ["hàng đợi: đầu ở bên trái, giảm dần", "queue: front on the left, going down"], { size: 14, c: "g0", bold: true });
      if (!st.dq.length) g.box("empty", W / 2, yq, 90, 34, { t: ["trống", "empty"], size: 15, dash: true, fill: "none", c: "soft" });
      st.dq.forEach((i, q) => {
        const now = st.i === i, best = st.best === i;
        g.box("q" + i, l + (q + .5) * pw, yq, pw - 6, 34, { t: M(A[i]), size: Math.min(19, (pw - 8) / low * 1.4), c: now ? "red" : best ? "g2" : "g0", fill: "tint", on: true, bold: true, from: [X(i), base - 20] });
        g.text("p" + i, l + (q + .5) * pw, yq + 26, String(i), { size: 13 });
      });
    }
  },
};
