const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 338, Counting Bits. Dropping the last bit of i gives a smaller number whose count is already known. Viewers play, pause, step or scrub, switch language, change speed and try random sizes. It reads like a dynamic programming visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [8] },
    five: { name: ["Tới 5", "Up to 5"], input: [5] },
    tiny: { name: ["Chỉ có số 0", "Only zero"], input: [0] },
  },
  random() { return [2 + Math.floor(Math.random() * 13)]; },
  code: [
    "ans = [0] * (n + 1)",
    "for i in range(1, n + 1):",
    "    ans[i] = ans[i >> 1] + (i & 1)",
    "return ans",
  ],

  record([n]) {
    const width = Math.max(3, n.toString(2).length), steps = [], ans = [0], plain = Array.from({ length: n + 1 }, (_, k) => [...k.toString(2)].filter((c) => c === "1").length), push = (part, title, text, extra = {}) => steps.push({ part, title, text, known: 0, ...extra });

    push(0, [`Đếm bit 1 của mọi số từ 0 tới ${n}`, `Count the 1 bits of every number 0 to ${n}`], ["Mỗi cột là một số viết ở hệ nhị phân, bit thấp nhất ở <b>dưới cùng</b>.", "Each column is one number in binary, with the lowest bit at <b>the bottom</b>."]);
    push(0, ["Kết quả mong muốn", "What we want"], [`<b>[${plain.join(", ")}]</b>.`, `<b>[${plain.join(", ")}]</b>.`], { known: n + 1 });
    push(1, ["Đếm riêng từng số?", "Count each number on its own?"], ["Mỗi số tốn tới <b>log n</b> bước: tổng cộng O(n log n). Mà các số nhỏ thì ta <b>vừa đếm xong</b>.", "Each number takes up to <b>log n</b> steps: O(n log n) in all. Yet the small ones were <b>just counted</b>."]);
    push(1, ["Bỏ bit cuối là ra số đã biết", "Drop the last bit: a known number"], n > 1 ? [`Ví dụ ${n} = <b>${n.toString(2)}</b>. Bỏ bit cuối còn <b>${(n >> 1).toString(2)}</b>, tức là ${n >> 1}. Chỉ cần cộng thêm bit vừa bỏ.`, `Take ${n} = <b>${n.toString(2)}</b>. Without its last bit it is <b>${(n >> 1).toString(2)}</b>, which is ${n >> 1}. Just add the bit that was dropped.`] : ["Bỏ bit cuối của i được <b>i // 2</b>, luôn nhỏ hơn i. Chỉ cần cộng thêm bit vừa bỏ.", "Without its last bit, i becomes <b>i // 2</b>, always smaller than i. Just add the bit that was dropped."], n > 1 ? { i: n, half: n >> 1 } : {});

    push(2, ["Số 0 không có bit 1 nào", "Zero has no 1 bits"], ["ans[0] = <b>0</b>.", "ans[0] = <b>0</b>."], { known: 1, i: 0, lines: [0] });
    for (let i = 1; i <= n; i++) {
      const h = i >> 1, b = i & 1;
      ans.push(ans[h] + b);
      push(2, [`ans[${i}] = ${ans[i]}`, `ans[${i}] = ${ans[i]}`], b ? [`Số lẻ: bit cuối là 1. ans[${h}] + 1 = ${ans[h]} + 1 = <b>${ans[i]}</b>.`, `Odd: the last bit is 1. ans[${h}] + 1 = ${ans[h]} + 1 = <b>${ans[i]}</b>.`] : [`Số chẵn: bit cuối là 0. Bằng đúng ans[${h}] = <b>${ans[i]}</b>.`, `Even: the last bit is 0. The same as ans[${h}] = <b>${ans[i]}</b>.`], { known: i + 1, i, half: h, lines: [1, 2] });
    }
    if (ans.join() !== plain.join()) throw new Error("recorded run differs from counting the ones");

    const end = { known: n + 1 };
    push(3, ["Xong", "Done"], [`Trả về <b>[${ans.join(", ")}]</b>.`, `Return <b>[${ans.join(", ")}]</b>.`], { ...end, lines: [3] });
    push(3, ["Chi phí", "Cost"], ["Mỗi số chỉ một phép cộng: thời gian <b>O(n)</b>. Ngoài kết quả ra, bộ nhớ thêm <b>O(1)</b>.", "One addition per number: <b>O(n)</b> time. Besides the result, <b>O(1)</b> extra memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi tính cho <b>mọi số từ 0 tới n</b>, hãy hỏi: số này khác một số nhỏ hơn ở <b>chỗ nào</b>?", "When computing for <b>every number up to n</b>, ask: how does this one differ from <b>a smaller one</b>?"], end);
    return { n, width, plain, answer: ans, steps };
  },

  draw(st, g, { n, width, plain }) {
    const { W } = g, pitch = Math.min(70, (W - 8) / Math.max(4, n + 1)), c = Math.min(34, pitch - 2), top = 50, X = (k) => W / 2 + (k - n / 2) * pitch, low = top + width * (c + 3) + 26;
    for (let k = 0; k <= n; k++) {
      const now = st.i === k, half = st.half === k && !now, bits = k.toString(2).padStart(width, "0");
      g.text("n" + k, X(k), 18, String(k), { size: Math.min(18, pitch * .6), bold: true, c: now ? "g0" : half ? "g1" : "soft" });
      [...bits].forEach((b, r) => {
        const last = r === width - 1, shared = now && !last && st.half !== undefined || half && r > 0, col = now && last && st.half !== undefined ? "red" : shared ? "g1" : b === "1" ? "g0" : "line";
        g.box(`b${k}-${r}`, X(k), top + r * (c + 3), c, c, { t: b, size: c * .55, r: 5, c: col, fill: b === "1" || shared ? "tint" : "pane", dim: st.i !== undefined && !now && !half && .55 });
      });
      const known = k < st.known;
      g.box("a" + k, X(k), low, c + (pitch > 40 ? 6 : 0), c + 4, { t: known ? String(plain[k]) : "", size: c * .58, c: now ? "g2" : half ? "g1" : known ? "g2" : "line", fill: known ? "tint" : "none", on: now && known || half, pop: now && known });
    }
    if (st.half !== undefined && st.i !== undefined && st.known) g.line("from", X(st.half), low + c / 2 + 8, X(st.i), low + c / 2 + 8, { bend: -18, arrow: true, c: "g1", w: 3 });
    g.text("lab", W / 2, low + c / 2 + 44, ["hàng dưới: số bit 1", "bottom row: number of 1 bits"], { size: 14 });
    g.text("floor", 0, low + c / 2 + 58, "");
  },
};
