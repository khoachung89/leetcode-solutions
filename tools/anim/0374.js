const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 374, Guess Number Higher or Lower. Guessing the middle turns every higher or lower reply into half of the range gone. Viewers play, pause, step or scrub, switch language, change speed and try random games. It reads like a binary search visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [10, 6] },
    edge: { name: ["Số ở mép", "At the edge"], input: [15, 15] },
    big: { name: ["Từ 1 tới 1000", "From 1 to 1000"], input: [1000, 777] },
  },
  random() { const n = 3 + Math.floor(Math.random() * 14); return [n, 1 + Math.floor(Math.random() * n)]; },
  code: [
    "lo, hi = 1, n",
    "while lo <= hi:",
    "    mid = lo + (hi - lo) // 2",
    "    answer = guess(mid)",
    "    if answer == 0: return mid",
    "    if answer < 0: hi = mid - 1",
    "    else: lo = mid + 1",
  ],

  record([n, pick]) {
    const vi = (v) => String(v).replace(/\B(?=(\d{3})+$)/g, "."), en = (v) => String(v).replace(/\B(?=(\d{3})+$)/g, ","), steps = [], most = Math.floor(Math.log2(n)) + 1;
    let lo = 1, hi = n, answer = -1, calls = 0;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, lo, hi, ...extra });

    push(0, [`Đoán một số từ 1 tới ${vi(n)}`, `Guess a number from 1 to ${en(n)}`], ["Sau mỗi lần đoán, ta được trả lời: <b>số cần tìm lớn hơn, nhỏ hơn, hay đúng rồi</b>.", "After each guess we are told: the number is <b>higher, lower, or that is it</b>."]);
    push(0, [`Ở đây số bí mật là ${vi(pick)}`, `Here the secret is ${en(pick)}`], ["Ta nhìn thấy nó, nhưng <b>chương trình thì không</b>.", "We can see it, but <b>the program cannot</b>."], { show: true });
    push(1, ["Đoán 1, 2, 3…?", "Guess 1, 2, 3…?"], [`Xui thì phải đoán <b>${vi(n)}</b> lần. Mỗi câu trả lời chỉ loại được <b>một số</b>.`, `With bad luck that is <b>${en(n)}</b> guess${n === 1 ? "" : "es"}. Each reply rules out just <b>one number</b>.`]);
    push(1, ["Đoán số ở giữa", "Guess the middle"], ["Dù được trả lời “lớn hơn” hay “nhỏ hơn”, <b>một nửa</b> các số cũng bị loại.", "Whether the reply is “higher” or “lower”, <b>half</b> of the numbers are out."]);

    push(2, [`Tìm trong 1..${vi(n)}`, `Search in 1..${en(n)}`], ["Số bí mật <b>luôn nằm giữa lo và hi</b>.", "The secret is <b>always between lo and hi</b>."], { live: true, lines: [0] });
    while (lo <= hi) {
      const mid = lo + Math.floor((hi - lo) / 2), cmp = Math.sign(pick - mid);
      calls++;
      if (!cmp) {
        answer = mid;
        push(2, [`Đoán ${vi(mid)}: đúng rồi!`, `Guess ${en(mid)}: that is it!`], [`Xong sau <b>${calls}</b> lần đoán.`, `Done after <b>${calls}</b> guess${calls === 1 ? "" : "es"}.`], { live: true, mid, cmp, lines: [1, 2, 3, 4] });
        break;
      }
      if (cmp < 0) hi = mid - 1; else lo = mid + 1;
      push(2, cmp < 0 ? [`Đoán ${vi(mid)}: nhỏ hơn`, `Guess ${en(mid)}: lower`] : [`Đoán ${vi(mid)}: lớn hơn`, `Guess ${en(mid)}: higher`], [`Bỏ ${vi(mid)} và mọi số ${cmp < 0 ? "lớn" : "nhỏ"} hơn nó. Còn <b>${vi(hi - lo + 1)}</b> số.`, `Drop ${en(mid)} and everything ${cmp < 0 ? "above" : "below"}. <b>${en(hi - lo + 1)}</b> left.`], { live: true, mid, cmp, lines: cmp < 0 ? [1, 2, 3, 4, 5] : [1, 2, 3, 4, 5, 6] });
    }
    if (answer !== pick) throw new Error("recorded run differs from the pick");

    const end = { show: true };
    push(3, ["Xong", "Done"], [`Trả về <b>${vi(answer)}</b>.`, `Return <b>${en(answer)}</b>.`], { ...end, lines: [4] });
    push(3, ["Chi phí", "Cost"], [`Mỗi lần đoán bỏ một nửa: thời gian <b>O(log n)</b>, ở đây nhiều nhất ${most} lần. Bộ nhớ <b>O(1)</b>.`, `Each guess drops half: <b>O(log n)</b> time, here at most ${most} guess${most === 1 ? "" : "es"}. Memory: <b>O(1)</b>.`], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Đọc kỹ đề: <b>−1</b> nghĩa là số ta đoán <b>quá lớn</b>, không phải số bí mật lớn. Nhầm chiều là tìm sai hướng.", "Read closely: <b>−1</b> means our guess is <b>too high</b>, not that the secret is. Mix it up and the search goes the wrong way."], end);
    return { n, pick, answer, steps };
  },

  draw(st, g, { n, pick }) {
    const { W } = g, y = 100, hit = st.cmp === 0, tone = hit ? "g2" : "red";
    if (n <= 16) {
      const pitch = Math.min(66, (W - 8) / Math.max(5, n)), c = Math.min(50, pitch - 3), X = (k) => W / 2 + (k - (n + 1) / 2) * pitch;
      for (let k = 1; k <= n; k++) {
        const now = st.mid === k, gone = st.live && (k < st.lo || k > st.hi || hit) && !now, star = st.show && k === pick;
        g.box("v" + k, X(k), y, c, 50, { t: String(k), size: Math.min(20, c * .55), c: now ? tone : star ? "g2" : st.live && !gone ? "g0" : "line", fill: now || star || st.live && !gone ? "tint" : "pane", on: now || star, pop: now, dim: gone && .4 });
      }
      if (st.live && !hit) {
        const same = st.lo === st.hi;
        g.tag("lo", X(st.lo), y + 31, y + 66, same ? "lo = hi" : "lo", "g0");
        if (!same) g.tag("hi", X(st.hi), y + 31, y + 66, "hi", "g1");
      }
    } else {
      const L = 14, R = W - 14, X = (k) => L + (k - 1) / (n - 1) * (R - L), clamp = (x, w) => Math.min(R - w / 2, Math.max(L + w / 2, x));
      g.box("all", W / 2, y, R - L, 32, { fill: "pane", c: "line", r: 6 });
      if (st.live && !hit) { const w = Math.max(6, X(st.hi) - X(st.lo)); g.box("range", clamp((X(st.lo) + X(st.hi)) / 2, w), y, w, 32, { fill: "tint", c: "g0", on: true, r: 6 }); g.text("t", W / 2, y + 54, `lo = ${st.lo}   hi = ${st.hi}`, { size: 17, bold: true, c: "ink" }); }
      const at = st.mid ?? (st.show ? pick : undefined);
      if (at !== undefined) g.line("m", X(at), y - 26, X(at), y + 26, { c: st.show ? "g2" : tone, w: 4 });
    }
    // The reply, as a speech line above the numbers.
    g.text("say", W / 2, 30, st.mid !== undefined ? hit ? [`${st.mid}: đúng rồi!`, `${st.mid}: correct!`] : st.cmp < 0 ? [`${st.mid} ? ← nhỏ hơn`, `${st.mid} ? ← lower`] : [`${st.mid} ? lớn hơn →`, `${st.mid} ? higher →`] : st.show ? String(pick) : "?", { size: 24, bold: true, c: st.mid !== undefined ? tone : st.show ? "g2" : "soft" });
    g.text("floor", 0, 180, "");
  },
};
