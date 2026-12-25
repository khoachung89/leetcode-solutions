const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 989, Add to Array-Form of Integer. Add column by column from the right, with k itself as the running carry. Viewers play, pause, step or scrub, switch language, change speed and try random numbers. It reads like a long addition visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 1, 5], 806] },
    nines: { name: ["Nhớ liên tục", "A chain of carries"], input: [[9, 9, 9, 9], 1] },
    big: { name: ["k dài hơn mảng", "k is longer"], input: [[5], 9995] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n), n = 2 + f(4); return [Array.from({ length: n }, (_, i) => i ? f(10) : 1 + f(9)), 1 + f(10 ** (1 + f(4)))]; },
  code: [
    "result, i = [], len(num) - 1",
    "while i >= 0 or k > 0:",
    "    if i >= 0:",
    "        k += num[i]",
    "        i -= 1",
    "    result.append(k % 10)",
    "    k //= 10",
    "return result[::-1]",
  ],

  record([num, k0]) {
    // Reference answer: let big integers do it.
    const n = num.length, plain = [...String(BigInt(num.join("")) + BigInt(k0))].map(Number), steps = [], res = [], join = (a) => a.join("");
    let k = k0, i = n - 1;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, res: [...res], k, ...extra });

    push(0, ["Cộng k vào số viết dạng mảng", "Add k to a number kept as digits"], [`Mảng là các chữ số của <b>${join(num)}</b>. Cộng thêm <b>${k0}</b>, trả về các chữ số của tổng.`, `The array holds the digits of <b>${join(num)}</b>. Add <b>${k0}</b> and return the digits of the sum.`]);
    push(0, ["Kết quả mong muốn", "What we want"], [`${join(num)} + ${k0} = <b>${join(plain)}</b>.`, `${join(num)} + ${k0} = <b>${join(plain)}</b>.`]);
    push(1, ["Ghép thành số rồi cộng?", "Join into a number and add?"], ["Mảng có thể dài tới <b>10.000 chữ số</b>. Hầu hết ngôn ngữ không có kiểu số lớn như vậy.", "The array may have <b>10,000 digits</b>. In most languages no number type is that big."]);
    push(1, ["Cộng như tính tay, k làm số nhớ", "Add by hand, with k as the carry"], ["Cộng <b>cả k</b> vào chữ số cuối. Viết xuống chữ số hàng đơn vị, <b>phần còn lại</b> nhớ sang cột bên trái.", "Add <b>all of k</b> to the last digit. Write down the units digit, and carry <b>the rest</b> to the column on its left."]);

    push(2, [`Bắt đầu: k = ${k0}`, `Start: k = ${k0}`], ["Đứng ở chữ số cuối.", "Stand on the last digit."], { i, lines: [0] });
    while (i >= 0 || k > 0) {
      const had = i >= 0, d = had ? num[i] : 0, sum = k + d, old = k, at = i;
      if (had) i--;
      res.unshift(sum % 10);
      k = Math.floor(sum / 10);
      push(2, had ? [`${old} + ${d} = ${sum}`, `${old} + ${d} = ${sum}`] : [`Hết chữ số, còn nhớ ${old}`, `No digits left, still carrying ${old}`], [`Viết <b>${sum % 10}</b>, nhớ <b>${k}</b>.`, `Write <b>${sum % 10}</b>, carry <b>${k}</b>.`], { i: at, wrote: true, lines: had ? [1, 2, 3, 4, 5, 6] : [1, 5, 6] });
    }
    const answer = [...res];
    if (answer.join() !== plain.join()) throw new Error("recorded run differs from big integers");

    push(3, ["Xong", "Done"], [`Trả về <b>[${answer.join(", ")}]</b>.`, `Return <b>[${answer.join(", ")}]</b>.`], { lines: [7] });
    push(3, ["Chi phí", "Cost"], ["Mỗi cột một bước: thời gian <b>O(max(n, log k))</b>, bộ nhớ cho kết quả.", "One step per column: <b>O(max(n, log k))</b> time, plus memory for the result."]);
    push(3, ["Điều nên nhớ", "What to remember"], ["Không cần tách k thành chữ số: <b>số nhớ có thể lớn hơn 1</b>. Các bài 2, 66, 67, 415 cùng một khuôn này.", "No need to split k into digits: <b>a carry may exceed 1</b>. 2, 66, 67 and 415 share this pattern."]);
    return { num, k0, answer, steps };
  },

  draw(st, g, { num, answer }) {
    const { W } = g, n = num.length, m = Math.max(answer.length, n), p = Math.min(62, (W - 12) / Math.max(m, 4)), s = p - Math.min(8, p * .16), X = (c) => W / 2 + (c - (m - 1) / 2) * p, y1 = 66 + s / 2, y2 = y1 + s + 26, off = m - n, f = Math.min(26, s * .55), col = st.i === undefined ? n - 1 : st.i, t = String(st.k), next = st.wrote ? off + col - 1 : off + col, kw = Math.max(44, t.length * 13 + 16);
    if (st.part < 3) g.box("k", Math.max(kw / 2 + 4, Math.min(W - kw / 2 - 4, st.part < 2 ? W / 2 : X(next))), 26, kw, 36, { t, size: 21, c: "g1", fill: "tint", r: 18, dim: st.k === 0 && .5 });
    num.forEach((d, c) => { const now = st.part === 2 && c === st.i; g.box("d" + c, X(c + off), y1, s, s, { t: String(d), size: f, c: "g0", fill: now ? "tint" : "pane", on: now, dim: st.part === 2 && c > st.i && .45 }); });
    g.line("ln", X(0) - s / 2, y1 + s / 2 + 13, X(m - 1) + s / 2, y1 + s / 2 + 13, { c: "line", w: 2 });
    st.res.forEach((d, j) => { const c = m - st.res.length + j; g.box("r" + c, X(c), y2, s, s, { t: String(d), size: f, c: "g2", fill: "tint", on: st.wrote && j === 0, from: [X(c), y1] }); });
    g.text("floor", 0, y2 + s / 2 + 10, "");
  },
};
