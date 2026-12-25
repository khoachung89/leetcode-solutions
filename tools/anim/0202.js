const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 202, Happy Number. Squaring and adding the digits either reaches 1 or falls into a loop, and a slow and a fast runner tell the two apart. Viewers play, pause, step or scrub, switch language, change speed and try random numbers. It reads like a cycle detection visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [19] },
    loop: { name: ["Rơi vào vòng lặp", "Falls into a loop"], input: [2] },
    long: { name: ["Đuôi rồi mới tới vòng", "A tail, then a loop"], input: [116] },
  },
  random() { return [1 + Math.floor(Math.random() * 200)]; },
  code: [
    "def step(x):",
    "    return sum(int(d) ** 2 for d in str(x))",
    "slow, fast = n, step(n)",
    "while fast != 1 and slow != fast:",
    "    slow = step(slow)",
    "    fast = step(step(fast))",
    "return fast == 1",
  ],

  record([n]) {
    // chain: the numbers in the order they appear; back: where the last one leads to (undefined when the chain ends in 1).
    const next = (x) => [...String(x)].reduce((a, d) => a + d * d, 0), chain = [n], steps = [];
    while (chain[chain.length - 1] !== 1) { const y = next(chain[chain.length - 1]); if (chain.includes(y)) break; chain.push(y); }
    const last = chain[chain.length - 1], back = last === 1 ? undefined : chain.indexOf(next(last)), plain = last === 1, math = (x) => `${[...String(x)].map((d) => d + "²").join(" + ")} = <b>${next(x)}</b>`;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });

    push(0, [`${n} có phải số hạnh phúc?`, `Is ${n} a happy number?`], [`Thay số bằng <b>tổng bình phương các chữ số</b>, lặp lại mãi. Nếu tới được <b>1</b> thì đó là số hạnh phúc.`, "Replace the number by <b>the sum of its digits squared</b>, again and again. If that reaches <b>1</b>, it is happy."], { shown: 1 });
    push(0, plain ? ["Ở đây là có", "Here it is"] : ["Ở đây là không", "Here it is not"], plain ? [`${chain.length > 1 ? `Bước đầu: ${math(n)}. ` : ""}Dãy số <b>dừng ở 1</b>.`, `${chain.length > 1 ? `First step: ${math(n)}. ` : ""}The chain <b>ends at 1</b>.`] : [`Bước đầu: ${math(n)}. Dãy số <b>quay vòng</b> và không bao giờ tới 1.`, `First step: ${math(n)}. The chain <b>goes round in circles</b> and never reaches 1.`], { shown: chain.length, whole: true });
    push(1, ["Biết khi nào nên bỏ cuộc?", "When do we give up?"], ["Cứ tính tiếp thì có thể <b>lặp mãi mãi</b>. Nhưng số không thể lớn dần vô hạn: tổng nhanh chóng tụt xuống dưới 244, nên hoặc tới 1, hoặc <b>gặp lại số cũ</b>.", "We could be <b>computing forever</b>. But the numbers cannot grow without end: they soon drop below 244, so the chain either reaches 1 or <b>meets an old number</b>."], { shown: chain.length, whole: true });
    push(1, ["Ghi lại mọi số đã gặp?", "Write down every number seen?"], ["Được, nhưng tốn bộ nhớ. Thay vào đó cho <b>hai người chạy</b>: một chậm, một nhanh gấp đôi. Có vòng thì người nhanh sẽ <b>bắt kịp</b>.", "It works but needs memory. Instead send <b>two runners</b>, one twice as fast. If there is a loop, the fast one <b>catches up</b>."], { shown: chain.length, whole: true });

    const at = (k) => k < chain.length ? k : back === undefined ? chain.length - 1 : back + (k - back) % (chain.length - back);
    let slow = n, fast = next(n), s = 0, f = 1;
    const mark = () => ({ slow: chain.indexOf(slow), fast: chain.indexOf(fast), shown: chain.length, calc: [{ c: "g0", t: [`chậm <strong>${slow}</strong>`, `slow <strong>${slow}</strong>`] }, { c: "g1", t: [`nhanh <strong>${fast}</strong>`, `fast <strong>${fast}</strong>`] }] });
    push(2, ["Xuất phát", "Off they go"], [`Người chậm đứng ở <b>${n}</b>, người nhanh đi trước một bước, ở <b>${fast}</b>.`, `The slow runner stands on <b>${n}</b>, the fast one a step ahead on <b>${fast}</b>.`], { ...mark(), lines: [2] });
    while (fast !== 1 && slow !== fast) {
      slow = next(slow);
      fast = next(next(fast));
      s++;
      f += 2;
      const lap = back !== undefined && f >= chain.length;
      push(2, fast === 1 ? ["Người nhanh tới 1!", "The fast runner reaches 1!"] : slow === fast ? [`Cả hai gặp nhau ở ${slow}`, `Both meet at ${slow}`] : [`Chậm tới ${slow}, nhanh tới ${fast}`, `Slow to ${slow}, fast to ${fast}`], fast === 1 ? ["Đây là <b>số hạnh phúc</b>. Dừng.", "This is <b>a happy number</b>. Stop."] : slow === fast ? ["Chỉ gặp lại được khi có <b>vòng lặp</b>, nên sẽ không bao giờ tới 1.", "They can only meet again inside <b>a loop</b>, so 1 will never come."] : lap ? ["Người nhanh đang <b>chạy trong vòng</b>, mỗi lượt gần người chậm thêm một bước.", "The fast runner is <b>inside the loop</b>, one step closer to the slow one each round."] : ["Chậm một bước, nhanh hai bước.", "One step for slow, two for fast."], { ...mark(), met: slow === fast && fast !== 1, happy: fast === 1, lines: [3, 4, 5] });
    }
    if (fast === 1 && s === 0) push(2, ["Người nhanh đã ở 1", "The fast runner is already on 1"], ["Vòng lặp <b>không cần chạy</b>.", "The loop <b>does not need to run</b>."], { ...mark(), happy: true, lines: [3] });
    if (chain[at(s)] !== slow || chain[at(f)] !== fast) throw new Error("runners left the chain");
    const answer = fast === 1;
    if (answer !== plain) throw new Error("recorded run differs from following the chain");

    const end = { shown: chain.length, whole: true };
    push(3, ["Xong", "Done"], [`Trả về <b>${answer}</b>.`, `Return <b>${answer}</b>.`], { ...end, lines: [6] });
    push(3, ["Chi phí", "Cost"], ["Mỗi bước xử lý các chữ số của n: thời gian <b>O(log n)</b>. Chỉ hai con số: bộ nhớ <b>O(1)</b>.", "Each step handles the digits of n: <b>O(log n)</b> time. Just two numbers: <b>O(1)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Cứ có <b>x → bước tiếp theo của x</b> là có một danh sách liên kết ngầm. Muốn biết có vòng lặp không, dùng <b>rùa và thỏ</b>.", "Whenever <b>x leads to one next x</b>, there is a hidden linked list. To find out whether it loops, use <b>the tortoise and the hare</b>."], end);
    return { chain, back, answer, steps };
  },

  draw(st, g, { chain, back }) {
    // The chain snakes over rows, turning at each end, so neighbours are always next to each other.
    const { W } = g, per = W < 500 ? 4 : 6, n = chain.length, rows = Math.ceil(n / per), wide = Math.min(per, n), pitch = Math.min(118, (W - 40) / per), c = Math.min(54, pitch - 24), lh = 96, top = 66;
    const X = (k) => { const r = Math.floor(k / per), i = r % 2 ? per - 1 - k % per : k % per; return W / 2 + (i - (rows > 1 ? per - 1 : wide - 1) / 2) * pitch; }, Y = (k) => top + Math.floor(k / per) * lh;
    chain.forEach((v, k) => {
      if (k >= st.shown) return;
      const loop = back !== undefined && k >= back, one = v === 1, s = st.slow === k, f = st.fast === k, col = st.met && s ? "red" : one ? "g2" : s ? "g0" : f ? "g1" : st.whole && loop ? "red" : "line", t = String(v);
      g.box("c" + k, X(k), Y(k), c, c, { t, size: Math.min(c * .42, (c - 8) / t.length * 1.7), r: c / 2, c: col, fill: col === "line" ? "pane" : "tint", on: s || f || one && (st.whole || st.happy), pop: st.met && s || st.happy && one });
      if (k + 1 < st.shown) {
        const flat = Y(k) === Y(k + 1), dir = Math.sign(X(k + 1) - X(k));
        g.line("a" + k, X(k) + (flat ? dir * (c / 2 + 2) : 0), Y(k) + (flat ? 0 : c / 2 + 2), X(k + 1) - (flat ? dir * (c / 2 + 4) : 0), Y(k + 1) - (flat ? 0 : c / 2 + 4), { arrow: true, w: 2, c: st.whole && loop ? "red" : "soft" });
      }
      if (s) g.text("ts", X(k) - (f ? c / 2 : 0), Y(k) - c / 2 - 14, ["chậm", "slow"], { size: 15, c: "g0", bold: true });
      if (f) g.text("tf", X(k) + (s ? c / 2 : 0), Y(k) - c / 2 - 14, ["nhanh", "fast"], { size: 15, c: "g1", bold: true });
    });
    if (back !== undefined && st.shown === n) {
      const x1 = X(n - 1), y1 = Y(n - 1), x2 = X(back), y2 = Y(back), len = Math.hypot(x2 - x1, y2 - y1) || 1, r = c / 2 + 4;
      if (y1 === y2) g.line("back", x1, y1 + c / 2 + 2, x2, y2 + c / 2 + 4, { bend: x1 > x2 ? 30 : -30, arrow: true, dash: true, c: "red", w: 3 });
      else g.line("back", x1 + (x2 - x1) / len * r, y1 + (y2 - y1) / len * r, x2 - (x2 - x1) / len * r, y2 - (y2 - y1) / len * r, { arrow: true, dash: true, c: "red", w: 3, layer: 0 });
    }
    g.text("floor", 0, top + (rows - 1) * lh + c / 2 + 40, "");
  },
};
