const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 69, Sqrt(x). A binary search on the answer keeps the largest number whose square does not exceed x. Viewers play, pause, step or scrub, switch language, change speed and try random numbers. It reads like a binary search visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [28] },
    square: { name: ["Số chính phương", "A perfect square"], input: [16] },
    big: { name: ["Số lớn", "A large number"], input: [200] },
  },
  random() { return [Math.floor(Math.random() * (Math.random() < .6 ? 40 : 3000))]; },
  code: [
    "lo, hi = 0, x",
    "while lo < hi:",
    "    mid = (lo + hi + 1) // 2",
    "    if mid * mid <= x:",
    "        lo = mid",
    "    else:",
    "        hi = mid - 1",
    "return lo",
  ],

  record([x]) {
    const steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, lo: 0, hi: x, ...extra });
    let plain = 0;
    while ((plain + 1) ** 2 <= x) plain++;

    push(0, [`Căn bậc hai của ${x}, làm tròn xuống`, `The square root of ${x}, rounded down`], ["Tìm số nguyên <b>lớn nhất</b> mà bình phương không vượt quá x. Không được dùng hàm căn có sẵn.", "Find the <b>largest</b> whole number whose square is not above x. No built-in root function allowed."]);
    push(0, [`Ở đây là ${plain}`, `Here it is ${plain}`], [`${plain}² = ${plain ** 2} ${plain ** 2 === x ? "vừa đúng" : "chưa vượt"}, còn ${plain + 1}² = ${(plain + 1) ** 2} thì <b>quá ${x}</b>.`, `${plain}² = ${plain ** 2} ${plain ** 2 === x ? "is exact" : "still fits"}, but ${plain + 1}² = ${(plain + 1) ** 2} is <b>above ${x}</b>.`], { show: plain });
    push(1, ["Thử 1, 2, 3… lần lượt?", "Try 1, 2, 3… in turn?"], ["Đúng, nhưng tốn <b>√x bước</b>. Với x khoảng 2 tỉ là hơn 46.000 bước.", "Correct, but takes <b>√x steps</b>. For x around 2 billion that is over 46,000 steps."]);
    push(1, ["Từ vừa sang quá, chỉ đổi một lần", "It turns from fits to too big just once"], ["Số càng lớn thì bình phương càng lớn. Nên bên trái đều <b>vừa</b>, bên phải đều <b>quá</b>. Tìm ranh giới bằng cách <b>chia đôi</b>.", "Bigger numbers have bigger squares. So everything on the left <b>fits</b> and everything on the right is <b>too big</b>. Find the border by <b>halving</b>."], { show: plain, split: true });

    let lo = 0, hi = x;
    const chip = () => [{ c: "g0", t: `lo <strong>${lo}</strong>` }, { c: "g1", t: `hi <strong>${hi}</strong>` }];
    push(2, ["Đáp án nằm từ 0 đến x", "The answer lies from 0 to x"], ["Khoảng này chắc chắn chứa đáp án. Mỗi bước sẽ bỏ đi <b>khoảng một nửa</b>.", "This range surely holds the answer. Each step throws away <b>about half</b>."], { lo, hi, calc: chip(), lines: [0] });
    while (lo < hi) {
      const mid = Math.floor((lo + hi + 1) / 2), sq = mid * mid, fits = sq <= x;
      push(2, [`Thử giữa: ${mid}`, `Try the middle: ${mid}`], [`${mid}² = <b>${sq}</b>, ${fits ? `không quá ${x}` : `lớn hơn ${x}`}.`, `${mid}² = <b>${sq}</b>, ${fits ? `not above ${x}` : `above ${x}`}.`], { lo, hi, mid, fits, calc: chip(), lines: [1, 2, 3] });
      if (fits) lo = mid; else hi = mid - 1;
      push(2, fits ? [`${mid} vừa: giữ lại`, `${mid} fits: keep it`] : [`${mid} quá lớn: bỏ`, `${mid} is too big: drop it`], fits ? [`Đáp án <b>ít nhất là ${mid}</b>. Bỏ mọi số nhỏ hơn.`, `The answer is <b>at least ${mid}</b>. Drop everything smaller.`] : [`Đáp án <b>nhiều nhất là ${hi}</b>. Bỏ ${mid} và mọi số lớn hơn.`, `The answer is <b>at most ${hi}</b>. Drop ${mid} and everything larger.`], { lo, hi, calc: chip(), lines: fits ? [4] : [5, 6] });
    }
    if (lo !== plain) throw new Error("recorded run differs from counting up");

    const end = { lo, hi, end: true, show: lo };
    push(3, ["Xong", "Done"], [`Chỉ còn một số: đáp án là <b>${lo}</b>.`, `One number is left: the answer is <b>${lo}</b>.`], { ...end, lines: [7] });
    push(3, ["Vì sao mid làm tròn lên?", "Why round mid up?"], ["Khi còn hai số lo và lo + 1, nếu làm tròn xuống thì mid = lo và lo = mid <b>không thay đổi gì</b>: lặp mãi.", "With only lo and lo + 1 left, rounding down gives mid = lo, and lo = mid <b>changes nothing</b>: an endless loop."], end);
    push(3, ["Chi phí", "Cost"], ["Mỗi bước bỏ một nửa: thời gian <b>O(log x)</b>, khoảng 31 bước cho x lớn nhất. Bộ nhớ <b>O(1)</b>.", "Each step drops half: <b>O(log x)</b> time, about 31 steps for the largest x. <b>O(1)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Tìm nhị phân không cần mảng. Chỉ cần câu trả lời đổi từ <b>được</b> sang <b>không được</b> đúng một lần.", "Binary search needs no array. It only needs answers that flip from <b>yes</b> to <b>no</b> exactly once."], end);
    return { x, answer: lo, steps };
  },

  draw(st, g, { x }) {
    // The bar always spans the whole range at first, then zooms in once the range gets small.
    const { W } = g, cells = 11, y = 96, small = x < cells;
    const from = small ? 0 : st.hi - st.lo < cells ? Math.max(0, Math.min(x - cells + 1, Math.floor((st.lo + st.hi) / 2) - 5)) : -1;
    const focus = st.show !== undefined && !small ? Math.max(0, Math.min(x - cells + 1, st.show - 5)) : from;
    if (focus >= 0) {
      const count = small ? x + 1 : cells, pitch = Math.min(78, (W - 4) / count), c = Math.min(58, pitch - 4), X = (k) => W / 2 + (k - focus - (count - 1) / 2) * pitch;
      for (let k = focus; k < focus + count; k++) {
        const inside = k >= st.lo && k <= st.hi, now = st.mid === k, hit = st.show === k, big = k * k > x, col = now ? st.fits ? "g2" : "red" : st.split ? big ? "red" : "g2" : hit ? "g2" : inside && st.part === 2 ? "g0" : "line";
        const size = Math.min(c * .46, (c - 4) / String(k).length * 1.65);
        g.box("k" + k, X(k), y, c, c, { t: String(k), size, c: col, fill: col === "line" ? "pane" : "tint", on: now || hit, pop: now, dim: !inside && .3 });
        const sq = String(k * k);
        g.text("s" + k, X(k), y + c / 2 + 18, sq, { size: Math.min(15, (pitch - 3) / sq.length * 1.7), c: big ? "red" : "g2", dim: !inside && .4 });
      }
      g.text("cap", W / 2, y + c / 2 + 48, ["số ở dưới: bình phương", "below: the square"], { size: 14 });
    } else {
      const left = 24, span = W - 48, X = (k) => left + k / x * span;
      g.box("bar", W / 2, y, span, 18, { c: "line", r: 9 });
      g.box("range", (X(st.lo) + X(st.hi)) / 2, y, Math.max(8, X(st.hi) - X(st.lo)), 18, { c: "g0", fill: "tint", on: true, r: 9 });
      g.text("lo", left, y + 34, "0", { size: 16, a: "start" });
      g.text("hi", left + span, y + 34, String(x), { size: 16, a: "end" });
      if (st.mid !== undefined) g.tag("mid", Math.max(40, Math.min(W - 40, X(st.mid))), y - 12, y - 48, String(st.mid), st.fits ? "g2" : "red");
    }
    g.text("floor", 0, y + 88, "");
  },
};
