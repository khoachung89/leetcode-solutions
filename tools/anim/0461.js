const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 461, Hamming Distance. XOR leaves a 1 wherever two numbers differ, and the lowest 1 is cleared again and again to count them. Viewers play, pause, step or scrub, switch language, change speed and try random pairs. It reads like a bit manipulation visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [1, 4] },
    more: { name: ["Khác nhiều bit", "Many differences"], input: [93, 38] },
    same: { name: ["Hai số bằng nhau", "Equal numbers"], input: [7, 7] },
  },
  random() { return [Math.floor(Math.random() * 256), Math.floor(Math.random() * 256)]; },
  code: [
    "z = x ^ y",
    "count = 0",
    "while z:",
    "    z &= z - 1",
    "    count += 1",
    "return count",
  ],

  record([x, y]) {
    const n = Math.max(4, x.toString(2).length, y.toString(2).length), bin = (v) => v.toString(2).padStart(n, "0"), X = bin(x), Y = bin(y), plain = [...X].filter((b, k) => b !== Y[k]).length, steps = [];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });

    push(0, [`${x} và ${y} khác nhau ở mấy bit?`, `In how many bits do ${x} and ${y} differ?`], ["Viết hai số ở hệ nhị phân, xếp thẳng hàng, rồi đếm <b>các cột khác nhau</b>.", "Write both in binary, line them up, and count <b>the columns that differ</b>."]);
    push(0, [`Ở đây khác ${plain} bit`, `Here the answer is ${plain}`], plain ? ["Các cột được tô sáng.", "The highlighted columns."] : ["Hai số giống hệt nhau.", "The two numbers are identical."], { diff: true });
    push(1, ["So từng cột?", "Compare column by column?"], ["Phải tách từng bit của <b>cả hai số</b> trong 32 vòng lặp.", "That means picking out the bits of <b>both numbers</b> over 32 rounds."]);
    push(1, ["XOR chỉ ra chỗ khác", "XOR points at the differences"], ["XOR cho <b>1 khi hai bit khác nhau</b>, 0 khi giống nhau. Vậy chỉ còn việc đếm số bit 1 của một số.", "XOR gives <b>1 where the bits differ</b>, 0 where they agree. What is left is counting the 1s of one number."], { diff: true });

    let z = x ^ y, count = 0;
    push(2, [`z = ${x} XOR ${y} = ${z}`, `z = ${x} XOR ${y} = ${z}`], z ? ["Đếm các bit 1 của z.", "Count the 1 bits of z."] : ["z bằng 0: không có gì để đếm.", "z is 0: nothing to count."], { z, count, diff: true, lines: [0, 1] });
    while (z) {
      const low = Math.log2(z & -z), was = z;
      z &= z - 1;
      count++;
      push(2, [`Xóa bit 1 thấp nhất: đếm ${count}`, `Clear the lowest 1: count ${count}`], [`${was} AND ${was - 1} = <b>${z}</b>.${z ? "" : " z hết bit 1, dừng."}`, `${was} AND ${was - 1} = <b>${z}</b>.${z ? "" : " No 1 left in z, stop."}`], { z, count, gone: n - 1 - low, diff: true, lines: [2, 3, 4] });
    }
    if (count !== plain) throw new Error("recorded run differs from comparing the columns");

    push(3, ["Xong", "Done"], [`Trả về <b>${count}</b>.`, `Return <b>${count}</b>.`], { diff: true, lines: [5] });
    push(3, ["Chi phí", "Cost"], ["Số vòng lặp đúng bằng <b>số bit khác nhau</b>, nhiều nhất 31. Thời gian và bộ nhớ <b>O(1)</b>.", "The loop runs exactly once per <b>differing bit</b>, at most 31 times. <b>O(1)</b> time and memory."], { diff: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["<b>XOR</b> tìm chỗ khác nhau, <b>z AND (z − 1)</b> xóa bit 1 thấp nhất. Hai mẹo này đi cùng nhau rất thường xuyên.", "<b>XOR</b> finds differences, <b>z AND (z − 1)</b> clears the lowest 1. The two often travel together."], { diff: true });
    return { x, y, n, X, Y, bin, answer: count, steps };
  },

  draw(st, g, { x, y, n, X, Y, bin }) {
    const { W } = g, lab = 48, p = Math.min(48, (W - 12 - lab) / n), c = p - Math.min(5, p * .15), left = (W - lab - p * n) / 2 + lab, bx = (k) => left + p * (k + .5), h = Math.max(24, Math.min(42, c + 6)), size = Math.min(20, c * .62), ys = [28, 28 + h + 10, 28 + 2 * h + 40];
    const row = (key, bits, yy, name, tone, pick) => { g.text(key + "l", left - 10, yy, name, { size: W < 500 ? 14 : 17, a: "end", bold: true, c: tone }); [...bits].forEach((b, k) => { const f = pick(k, b); g.box(key + k, bx(k), yy, c, h, { t: b, size, c: b === "1" ? tone : "line", fill: b === "1" ? "tint" : "pane", ...f }); }); };
    const mark = (k) => st.diff && X[k] !== Y[k] ? { on: true, c: "red" } : {};
    row("x", X, ys[0], String(x), "g0", mark);
    row("y", Y, ys[1], String(y), "g1", mark);
    if (st.z !== undefined) {
      row("z", bin(st.z), ys[2], "z", "g2", (k) => st.gone === k ? { on: true, c: "red" } : {});
      g.text("cnt", W / 2, ys[2] + h / 2 + 24, [`đếm: ${st.count}`, `count: ${st.count}`], { size: 19, bold: true, c: "g2" });
    }
    g.text("floor", 0, ys[2] + h / 2 + 40, "");
  },
};
