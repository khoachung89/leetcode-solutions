const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 268, Missing Number. Every index and every value go into one XOR, equal numbers cancel out and the missing one is left. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like an XOR visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 0, 1, 5, 4]] },
    last: { name: ["Thiếu số cuối", "The last is missing"], input: [[0, 1, 2]] },
    zero: { name: ["Thiếu số 0", "Zero is missing"], input: [[1, 2, 3, 4]] },
  },
  random() {
    const n = 2 + Math.floor(Math.random() * 6), all = Array.from({ length: n + 1 }, (_, k) => k).sort(() => Math.random() - .5);
    return [all.slice(1)];
  },
  code: [
    "missing = len(nums)",
    "for i, x in enumerate(nums):",
    "    missing ^= i ^ x",
    "return missing",
  ],

  record([nums]) {
    // top[k]: value k was read from the array; low[k]: k was read as an index (or as n at the start).
    const n = nums.length, steps = [], top = [], low = [], width = Math.max(3, n.toString(2).length), bin = (v) => v.toString(2).padStart(width, "0"), plain = n * (n + 1) / 2 - nums.reduce((a, b) => a + b, 0);
    let x;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, top: [...top], low: [...low], x, ...extra });

    push(0, [`Trong 0..${n} thiếu số nào?`, `Which of 0..${n} is missing?`], [`Mảng có ${n} số khác nhau, lấy từ ${n + 1} số 0..${n}. Vậy <b>thiếu đúng một số</b>.`, `The array holds ${n} different number${n === 1 ? "" : "s"} out of the ${n + 1} in 0..${n}. So <b>exactly one is missing</b>.`]);
    push(0, [`Ở đây thiếu ${plain}`, `Here ${plain} is missing`], [`Mọi số khác đều có mặt.`, "All the others are there."], { spot: true });
    push(1, ["Đánh dấu hoặc sắp xếp?", "Tick them off, or sort?"], ["Đánh dấu tốn <b>O(n) bộ nhớ</b>, sắp xếp tốn <b>O(n log n)</b>. Có thể tốt hơn cả hai.", "Ticking off costs <b>O(n) memory</b>, sorting <b>O(n log n)</b> time. We can beat both."]);
    push(1, ["XOR: hai số giống nhau triệt tiêu", "XOR: equal numbers cancel"], ["a XOR a = 0, và thứ tự không quan trọng. Gộp <b>cả vị trí lẫn giá trị</b>: số nào có mặt sẽ xuất hiện <b>hai lần</b> rồi biến mất.", "a XOR a = 0, and order does not matter. Mix in <b>both indices and values</b>: a number that is present appears <b>twice</b> and vanishes."], { both: true });

    x = n;
    low.push(n);
    push(2, [`Bắt đầu với n = ${n}`, `Start with n = ${n}`], [`Vị trí chỉ chạy tới ${n - 1}, nên phải <b>thêm sẵn ${n}</b> cho đủ bộ 0..${n}.`, `Indices only go up to ${n - 1}, so <b>put ${n} in first</b> to complete 0..${n}.`], { hotLow: n, lines: [0] });
    for (let i = 0; i < n; i++) {
      const v = nums[i], was = x;
      x ^= i ^ v;
      low.push(i);
      top.push(v);
      push(2, [`Gộp vị trí ${i} và giá trị ${v}`, `Mix in index ${i} and value ${v}`], [i === v ? `Hai số giống nhau nên <b>tự triệt tiêu</b>. Vẫn là <b>${x}</b>.` : `${was} XOR ${i} XOR ${v} = <b>${x}</b>.`, i === v ? `They are equal, so they <b>cancel out</b>. Still <b>${x}</b>.` : `${was} XOR ${i} XOR ${v} = <b>${x}</b>.`], { i, hotLow: i, hotTop: v, lines: [1, 2] });
    }
    push(2, [`Chỉ còn ${x} đứng một mình`, `Only ${x} is left alone`], ["Mọi số khác đều đã có đủ cặp.", "Every other number has found its pair."], { spot: true, lines: [1] });
    if (x !== plain) throw new Error("recorded run differs from the sum formula");

    push(3, ["Xong", "Done"], [`Trả về <b>${x}</b>.`, `Return <b>${x}</b>.`], { spot: true, lines: [3] });
    push(3, ["Chi phí", "Cost"], ["Đi qua mảng một lần: thời gian <b>O(n)</b>. Một biến: bộ nhớ <b>O(1)</b>.", "One pass over the array: <b>O(n)</b> time. A single variable: <b>O(1)</b> memory."], { spot: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Cách khác: lấy tổng <b>n(n+1)/2</b> trừ tổng mảng. XOR có lợi thế là <b>không bao giờ tràn số</b>.", "Another way: <b>n(n+1)/2</b> minus the sum of the array. XOR has the advantage that it <b>never overflows</b>."], { spot: true });
    return { nums, n, width, answer: x, steps };
  },

  draw(st, g, { nums, n, width, answer }) {
    const { W } = g, pitch = Math.min(68, (W - 6) / Math.max(4, n + 1)), c = Math.min(50, pitch - 5), y = c / 2 + 32, X = (k) => W / 2 + (k - n / 2) * pitch, A = (k) => W / 2 + (k - (n - 1) / 2) * pitch;
    g.text("la", W / 2, 12, ["mảng", "the array"], { size: 14 });
    nums.forEach((v, k) => {
      const now = st.i === k;
      g.box("a" + k, A(k), y, c, c, { t: String(v), size: c * .46, c: now ? "g1" : "line", fill: now ? "tint" : "pane", on: now, pop: now, dim: st.top.length > k && !now && .45 });
    });
    // Below: the numbers 0..n, each with one slot for "seen as a value" and one for "seen as an index".
    const b = y + c / 2 + 48, s = Math.min(26, c * .55);
    for (let k = 0; k <= n; k++) {
      const one = st.top.includes(k), two = st.low.includes(k), pair = one && two, lone = st.spot && k === answer;
      g.box("n" + k, X(k), b, c, c, { t: String(k), size: c * .46, c: lone ? "red" : pair || st.spot ? "g2" : "line", fill: lone || pair ? "tint" : "pane", on: lone, dim: pair && .5 });
      if (st.part === 2 || st.both) {
        const v = one || st.both && k !== answer, i = two || st.both;
        g.box("v" + k, X(k), b + c / 2 + 20, s, s, { r: s / 2, c: v ? "g1" : "line", fill: v ? "solid" : "none", on: st.hotTop === k });
        g.box("i" + k, X(k), b + c / 2 + 52, s, s, { r: s / 2, c: i ? "g0" : "line", fill: i ? "solid" : "none", on: st.hotLow === k });
      }
    }
    const f = b + c / 2 + 84;
    if (st.part === 2 || st.both) g.text("key", W / 2, f, W < 500 ? ["cam: giá trị · xanh: vị trí", "orange: value · blue: index"] : ["cam: gặp ở giá trị · xanh: gặp ở vị trí", "orange: met as a value · blue: met as an index"], { size: 14 });
    if (st.x !== undefined) {
      const p = 40, y2 = f + 44;
      g.text("eq", W / 2 - (width + 1) * p / 2 - 8, y2, String(st.x) + " =", { a: "end", size: 22, bold: true, c: "g3" });
      [...st.x.toString(2).padStart(width, "0")].forEach((t, k) => g.box("x" + k, W / 2 + (k - width / 2) * p, y2, 36, 40, { t, size: 20, c: t === "1" ? "g3" : "line", fill: t === "1" ? "tint" : "pane" }));
    }
    g.text("floor", 0, f + 70, "");
  },
};
