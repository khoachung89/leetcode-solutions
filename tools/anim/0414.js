const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 414, Third Maximum Number. A podium holds the three largest distinct values, and each new number pushes the smaller ones down. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a running top three visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 5, 5, 1, 8, 4]] },
    two: { name: ["Chỉ có hai giá trị", "Only two values"], input: [[1, 2, 2]] },
    down: { name: ["Có số trùng", "With repeats"], input: [[2, 2, 3, 1]] },
  },
  random() { return [Array.from({ length: 3 + Math.floor(Math.random() * 6) }, () => Math.floor(Math.random() * 12) - 2)]; },
  code: [
    "first = second = third = None",
    "for x in nums:",
    "    if x in (first, second, third): continue",
    "    if first is None or x > first:",
    "        first, second, third = x, first, second",
    "    elif second is None or x > second:",
    "        second, third = x, second",
    "    elif third is None or x > third:",
    "        third = x",
    "return first if third is None else third",
  ],

  record([nums]) {
    const show = (v) => String(v).replace("-", "−"), sorted = [...new Set(nums)].sort((a, b) => b - a), plain = sorted.length > 2 ? sorted[2] : sorted[0], steps = [], top = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, top: [...top], ...extra });

    push(0, ["Số lớn thứ ba là số nào?", "What is the third largest number?"], ["Chỉ tính các giá trị <b>khác nhau</b>. Nếu không đủ ba giá trị, trả về <b>số lớn nhất</b>.", "Only <b>different</b> values count. With fewer than three, return <b>the largest</b>."]);
    push(0, [`Ở đây là ${show(plain)}`, `Here it is ${show(plain)}`], [`Các giá trị khác nhau, từ lớn tới nhỏ: <b>${sorted.map(show).join(", ")}</b>.${sorted.length < 3 ? " Không đủ ba." : ""}`, `The different values, largest first: <b>${sorted.map(show).join(", ")}</b>.${sorted.length < 3 ? " Fewer than three." : ""}`], { goal: plain });
    push(1, ["Sắp xếp rồi lấy số thứ ba?", "Sort and take the third?"], ["Phải bỏ số trùng, và sắp xếp tốn <b>O(n log n)</b> chỉ để lấy một số.", "Repeats have to go first, and sorting costs <b>O(n log n)</b> just to read one number."]);
    push(1, ["Chỉ cần nhớ ba số", "Just remember three numbers"], ["Giữ một <b>bục ba hạng</b>. Số mới lớn hơn hạng nào thì <b>chen vào đó</b>, các hạng dưới lùi xuống.", "Keep a <b>podium of three</b>. A new number <b>takes the place</b> it beats, and the ones below move down."]);

    push(2, ["Bục còn trống", "The podium is empty"], ["Dùng “chưa có”, không dùng một số thật nhỏ: chính số nhỏ đó <b>có thể nằm trong mảng</b>.", "Use “none yet”, not some very small number: that number <b>might be in the array</b>."], { podium: true, lines: [0] });
    nums.forEach((x, i) => {
      if (top.includes(x)) {
        push(2, [`${show(x)} đã có trên bục`, `${show(x)} is already up there`], ["Số trùng không tính. Bỏ qua.", "Repeats do not count. Skip it."], { podium: true, i, skip: true, lines: [1, 2] });
        return;
      }
      let r = top.findIndex((v) => x > v);
      if (r < 0) r = top.length;
      if (r > 2) {
        push(2, [`${show(x)} quá nhỏ`, `${show(x)} is too small`], [`Không lớn hơn hạng ba (${show(top[2])}). Bỏ qua.`, `It does not beat third place (${show(top[2])}). Skip it.`], { podium: true, i, skip: true, lines: [1, 2, 3, 5, 7] });
        return;
      }
      const out = top.length > 2 ? top[2] : undefined, down = r < top.length;
      top.splice(r, 0, x);
      top.length = Math.min(3, top.length);
      const vi = ["hạng nhất", "hạng nhì", "hạng ba"][r], en = ["first", "second", "third"][r];
      push(2, [`${show(x)} vào ${vi}`, `${show(x)} takes ${en} place`], [out !== undefined ? `Các số nhỏ hơn lùi xuống. <b>${show(out)}</b> rời khỏi bục.` : down ? "Các số nhỏ hơn <b>lùi xuống một hạng</b>." : "Chỗ này còn trống.", out !== undefined ? `The smaller ones move down. <b>${show(out)}</b> leaves the podium.` : down ? "The smaller ones <b>move down one place</b>." : "That place was free."], { podium: true, i, rank: r, lines: [[1, 2, 3, 4], [1, 2, 3, 5, 6], [1, 2, 3, 5, 7, 8]][r] });
    });
    const answer = top.length > 2 ? top[2] : top[0];
    if (answer !== plain) throw new Error("recorded run differs from sorting");

    const end = { podium: true, win: top.length > 2 ? 2 : 0 };
    push(3, ["Xong", "Done"], top.length > 2 ? [`Trả về hạng ba: <b>${show(answer)}</b>.`, `Return third place: <b>${show(answer)}</b>.`] : [`Không có hạng ba, nên trả về hạng nhất: <b>${show(answer)}</b>.`, `There is no third place, so return the first: <b>${show(answer)}</b>.`], { ...end, lines: [9] });
    push(3, ["Chi phí", "Cost"], ["Mỗi số so nhiều nhất vài lần: thời gian <b>O(n)</b>. Ba biến: bộ nhớ <b>O(1)</b>.", "A few comparisons per number: <b>O(n)</b> time. Three variables: <b>O(1)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Cần <b>k số lớn nhất</b> với k nhỏ? Giữ k biến. Khi k lớn, dùng <b>heap</b>.", "Need the <b>k largest</b> for a small k? Keep k variables. For a large k, use a <b>heap</b>."], end);
    return { nums, answer, steps };
  },

  draw(st, g, { nums }) {
    const { W } = g, n = nums.length, pitch = Math.min(72, (W - 8) / Math.max(4, n)), c = Math.min(52, pitch - 5), y = 38, X = (k) => W / 2 + (k - (n - 1) / 2) * pitch, show = (v) => String(v).replace("-", "−"), size = (v, w) => Math.min(w * .44, 24, (w - 6) / show(v).length * 1.7);
    nums.forEach((v, k) => { const now = st.i === k, on = st.goal === v; g.box("v" + k, X(k), y, c, c, { t: show(v), size: size(v, c), c: now ? st.skip ? "red" : "g0" : on ? "g2" : "line", fill: now || on ? "tint" : "pane", on: now || on, pop: now, dim: (st.i > k || st.part === 3) && .45 }); });
    // Second, first and third place, as on a real podium.
    if (st.podium) {
      const w = Math.min(120, (W - 12) / 3), base = 288, H = [96, 68, 44], place = [1, 0, 2];
      for (let r = 0; r < 3; r++) {
        const x = W / 2 + (place[r] - 1) * w, h = H[r];
        g.box("step" + r, x, base - h / 2, w - 4, h, { t: String(r + 1), size: 24, c: "soft", ink: "soft", layer: 0, r: 4 });
      }
      st.top.forEach((v, r) => { const x = W / 2 + (place[r] - 1) * w, b = Math.min(76, w - 14); g.box("t" + v, x, base - H[r] - 30, b, 46, { t: show(v), size: size(v, b), c: ["g1", "g0", "g3"][r], fill: "tint", on: st.rank === r || st.win === r, from: st.rank === r ? [X(st.i), y] : undefined }); });
    }
    g.text("floor", 0, 296, "");
  },
};
