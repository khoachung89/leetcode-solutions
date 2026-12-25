const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 793, Preimage Size of Factorial Zeroes Function. It counts the factors of five behind trailing zeroes, draws the count as a staircase whose steps are five wide or skipped, and runs two binary searches for the edges of one step. Viewers play, pause, step or scrub, switch language, change speed and try random values of k.",
  samples: {
    main: { name: ["k = 5", "k = 5"], input: [5] },
    three: { name: ["k = 3", "k = 3"], input: [3] },
    big: { name: ["k = 1 tỉ", "k = 1 billion"], input: [1000000000] },
  },
  random() { return [Math.floor(Math.random() * (Math.random() < .5 ? 40 : 1000))]; },
  code: [
    ["def zeros(x):                  # số 0 ở cuối x!", "def zeros(x):                  # trailing zeroes of x!"],
    "    total = 0",
    "    while x: x //= 5; total += x",
    "    return total",
    ["def first(t):                  # x nhỏ nhất có zeros(x) >= t", "def first(t):                  # smallest x with zeros(x) >= t"],
    "    lo, hi = 0, 5 * t",
    "    while lo < hi:",
    "        mid = (lo + hi) // 2",
    "        if zeros(mid) >= t: hi = mid",
    "        else: lo = mid + 1",
    "    return lo",
    "return first(k + 1) - first(k)",
  ],

  record([k]) {
    const steps = [], f = (n) => String(n).replace(/\B(?=(\d{3})+$)/g, n > 9999 ? "\u00a0" : "");
    const parts = (x) => { const out = []; while (x) { x = Math.floor(x / 5); if (x) out.push(x); } return out; }, zeros = (x) => parts(x).reduce((a, b) => a + b, 0);
    const sum = (x) => { const p = parts(x); return p.length < 2 ? "" : p.length < 5 ? p.map(f).join(" + ") + " = " : `${f(p[0])} + ${f(p[1])} + … = `; };
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });
    // The real searches; every round is kept.
    const search = (t) => { const its = []; let lo = 0, hi = 5 * t; while (lo < hi) { const mid = Math.floor((lo + hi) / 2), z = zeros(mid); its.push({ lo, hi, mid, z, t }); if (z >= t) hi = mid; else lo = mid + 1; } return { t, its, at: lo }; };
    const one = search(k), two = search(k + 1), answer = two.at - one.at;
    if (k <= 2000) { let n = 0; for (let x = 0; x <= 5 * k + 5; x++) if (zeros(x) === k) n++; if (n !== answer) throw new Error("recorded run differs from counting"); }

    /* 1. the problem */
    push(0, ["Số 0 ở cuối của giai thừa", "Zeroes at the end of a factorial"], ["x! = 1 × 2 × … × x. Gọi <b>z(x)</b> là số chữ số 0 nằm ở cuối x!. Ví dụ 10! kết thúc bằng hai số 0, nên z(10) = 2.", "x! = 1 × 2 × … × x. Let <b>z(x)</b> be how many zeroes x! ends with. For example 10! ends with two zeroes, so z(10) = 2."], { kind: "facts" });
    push(0, [`Có bao nhiêu x cho đúng ${f(k)} số 0?`, `How many x give exactly ${f(k)} zero${k === 1 ? "" : "es"}?`], [`Bài toán hỏi ngược lại: cho k = <b>${f(k)}</b>, đếm các số nguyên x từ 0 trở lên có z(x) = ${f(k)}. Có khi <b>không có số nào</b>.`, `The question goes backward: given k = <b>${f(k)}</b>, count the integers x from 0 up with z(x) = ${f(k)}. Sometimes there are <b>none</b>.`], { kind: "facts", ask: k });

    /* 2. the trap */
    const digits = (n) => { let s = 1; if (n < 1e5) { s = 0; for (let i = 2; i <= n; i++) s += Math.log10(i); } else s = (n * Math.log(n) - n + .5 * Math.log(2 * Math.PI * n)) / Math.LN10; return Math.floor(s) + 1; };
    const n = 5 * k, big = digits(n), about = (v) => v < 1e7 ? [f(v), f(v)] : [`khoảng ${f(Math.round(v / 1e9))} tỉ`, `about ${f(Math.round(v / 1e9))} billion`];
    push(1, ["Tính thẳng x! rồi đếm?", "Compute x! and count?"], [k > 1e6 ? `Giai thừa phình rất nhanh. Ở đây x lên tới cỡ ${f(n)}, và giai thừa của nó có <b>${about(big)[0]}</b> chữ số. Không máy nào nhân nổi.` : `Giai thừa phình rất nhanh: 100! đã có 158 chữ số. Đề cho k tới 10⁹, tức x tới cỡ 5 × 10⁹: x! dài <b>khoảng 46 tỉ</b> chữ số.`, k > 1e6 ? `Factorials explode. Here x goes up to about ${f(n)}, whose factorial has <b>${about(big)[1]}</b> digits. No machine can multiply that out.` : `Factorials explode: 100! already has 158 digits. With k up to 10⁹, x reaches about 5 × 10⁹, and x! has <b>about 46 billion</b> digits.`], { kind: "digits", rows: [[10, 7], [100, 158], ...(n > 100 ? [[n, big]] : [])].map(([x, d]) => [f(x) + "!", about(d)]).concat(k > 1e6 ? [] : [["(5 × 10⁹)!", ["khoảng 46 tỉ", "about 46 billion"]]]) });
    const scan = two.at + 1, rounds = one.its.length + two.its.length;
    push(1, ["Thử lần lượt từng x?", "Try each x in turn?"], [`Không cần tính x!, chỉ tính z(x) thì nhanh. Nhưng đi từ 0 phải thử <b>${f(scan)}</b> số mới vượt qua k. Tìm nhị phân chỉ cần <b>${rounds}</b> lượt.`, `Computing only z(x), not x!, is quick. But walking up from 0 takes <b>${f(scan)}</b> tries to get past k. Binary search needs just <b>${rounds}</b> rounds.`], { kind: "race", scan, rounds, words: [[`thử lần lượt: ${f(scan)} số`, `one by one: ${f(scan)} numbers`], [`tìm nhị phân: ${rounds} lượt`, `binary search: ${rounds} rounds`]] });

    /* 3. the solution */
    push(2, ["Mỗi số 0 cần một thừa số 5", "Each zero needs a factor of 5"], ["Số 0 ở cuối sinh ra từ 2 × 5. Thừa số 2 luôn dư dả, nên chỉ cần <b>đếm thừa số 5</b>. Cứ 5 số thì có một, riêng 25 = 5 × 5 góp <b>hai</b>.", "A trailing zero comes from 2 × 5. There are always plenty of 2s, so just <b>count the 5s</b>. Every fifth number brings one, and 25 = 5 × 5 brings <b>two</b>."], { kind: "fives", lines: [0, 1] });
    push(2, ["Đếm theo từng hàng", "Count row by row"], ["Hàng dưới có x // 5 thừa số, hàng trên có x // 25, rồi x // 125… Cộng lại là z(x). Với x = 30: <b>6\u00a0+\u00a01\u00a0=\u00a07</b>.", "The lower row has x // 5 factors, the upper row x // 25, then x // 125… Their sum is z(x). For x = 30: <b>6\u00a0+\u00a01\u00a0=\u00a07</b>."], { kind: "fives", rows: true, lines: [0, 1, 2, 3], calc: [{ c: "g0", t: "30 // 5 = <strong>6</strong>" }, { c: "g1", t: "30 // 25 = <strong>1</strong>" }] });
    push(2, ["z(x) là một cầu thang", "z(x) is a staircase"], ["z chỉ tăng khi x chạm bội của 5, nên mỗi bậc rộng <b>đúng 5 số</b>. Tới 25 nó nhảy hai nấc, từ 4 lên 6: mức <b>5 bị bỏ qua</b>.", "z only grows when x hits a multiple of 5, so each step is <b>exactly 5 wide</b>. At 25 it jumps by two, from 4 to 6: level <b>5 is skipped</b>."], { kind: "stairs", from: 0, lines: [0, 1, 2, 3] });
    push(2, ["Chỉ cần tìm hai mép của bậc", "Just find both edges of the step"], [`Gọi first(t) là x <b>nhỏ nhất</b> có z(x) ≥ t. Các x cần đếm nằm từ first(${f(k)}) tới ngay trước first(${f(k + 1)}), nên đáp án là <b>hiệu của chúng</b>. Hình vẽ bậc 3 làm ví dụ.`, `Let first(t) be the <b>smallest</b> x with z(x) ≥ t. The x we want run from first(${f(k)}) up to just before first(${f(k + 1)}), so the answer is <b>their difference</b>. The picture shows step 3.`], { kind: "stairs", from: 0, edges: true, lines: [4, 11] });

    for (const [s, second] of [[one, false], [two, true]]) {
      const { t, its, at } = s, N = its.length, T = f(t), found = second ? { got: one.at } : {};
      const all = N <= (second ? 3 : 7), solo = (i) => all || (second ? i === 0 || i === N - 1 : i < 3 || i >= N - 3);
      if (!N) { push(2, [`first(${T}) = 0`, `first(${T}) = 0`], ["z(0) = 0 đã đủ 0 số 0, nên khoảng tìm chỉ có đúng số 0. Xong ngay.", "z(0) = 0 already gives 0 zeroes, so the range holds only the number 0. Done at once."], { kind: "found", t, at, lines: [4, 5, 6, 10] }); continue; }
      push(2, second ? [`Tìm tiếp first(${T})`, `Now find first(${T})`] : [`Tìm first(${T})`, `Find first(${T})`], [`z không bao giờ giảm nên tìm nhị phân được. Khoảng tìm: 0 đến 5 × ${T} = <b>${f(5 * t)}</b>, vì chừng đó đã chắc chắn có ít nhất ${T} thừa số 5.`, `z never goes down, so binary search works. The range is 0 to 5 × ${T} = <b>${f(5 * t)}</b>, which surely contains at least ${T} factor${t === 1 ? "" : "s"} of 5.`], { kind: "search", ...its[0], fresh: true, top: 5 * t, lines: [4, 5], ...found });
      for (let i = 0; i < N; i++) {
        const { lo, hi, mid, z } = its[i], M = f(mid);
        if (!solo(i)) {
          let e = i;
          while (!solo(e + 1)) e++;
          const w = its[e], size = (q) => f(q.hi - q.lo + 1);
          push(2, [`Tua nhanh ${e - i + 1} lượt`, `Fast-forward ${e - i + 1} round${e > i ? "s" : ""}`], [`Vẫn so z(mid) với ${T} rồi bỏ một nửa. Từ ${size(its[i])} số, giờ chỉ còn <b>${size(w)}</b> số.`, `Keep comparing z(mid) with ${T} and dropping half. From ${size(its[i])} numbers, only <b>${size(w)}</b> are left.`], { kind: "search", ...w, top: 5 * t, lines: [6, 7, 8, 9], calc: [{ c: w.z >= t ? "g2" : "g1", t: `z(${f(w.mid)}) = <strong>${f(w.z)}</strong>` }], ...found });
          i = e;
          continue;
        }
        push(2, z >= t ? [`z(${M}) = ${f(z)}: đủ rồi, bỏ bên phải`, `z(${M}) = ${f(z)}: enough, drop the right`] : [`z(${M}) = ${f(z)}: còn thiếu, bỏ bên trái`, `z(${M}) = ${f(z)}: too few, drop the left`],
          z >= t ? [`${f(z)} ≥ ${T}, nên ${M} có thể là đáp án. Có khi còn số nhỏ hơn, vì vậy giữ mid và bỏ phần bên phải: <b>hi = ${M}</b>.`, `${f(z)} ≥ ${T}, so ${M} may be the one. There might be a smaller one, so keep mid and drop what is to its right: <b>hi = ${M}</b>.`]
            : [`${f(z)} &lt; ${T}, nên ${M} và mọi số nhỏ hơn đều thiếu. Bỏ hết, kể cả mid: <b>lo = ${f(mid + 1)}</b>.`, `${f(z)} &lt; ${T}, so ${M} and everything below it fall short. Drop them all, mid too: <b>lo = ${f(mid + 1)}</b>.`],
          { kind: "search", ...its[i], top: 5 * t, drop: z >= t ? "right" : "left", lines: z >= t ? [6, 7, 8] : [6, 7, 9], calc: [{ c: z >= t ? "g2" : "g1", t: `z(${M}) = ${sum(mid)}<strong>${f(z)}</strong>` }], ...found });
      }
      push(2, [`first(${T}) = ${f(at)}`, `first(${T}) = ${f(at)}`], [`lo gặp hi. Ngay trước đó z(${f(at - 1)}) = ${f(zeros(at - 1))} còn thiếu, tới <b>${f(at)}</b> thì z = ${f(zeros(at))}, đủ.`, `lo meets hi. Just before, z(${f(at - 1)}) = ${f(zeros(at - 1))} is too few, and at <b>${f(at)}</b> z = ${f(zeros(at))} is enough.`], { kind: "found", t, at, lines: [6, 10], ...found });
    }

    /* 4. the result */
    const end = { kind: "stairs", from: Math.floor(one.at / 5), level: k, hit: answer > 0, focus: Math.floor(one.at / 5) };
    push(3, [`Kết quả: ${answer}`, `Result: ${answer}`], answer ? [`${f(two.at)} − ${f(one.at)} = <b>5</b>: các số từ ${f(one.at)} đến ${f(two.at - 1)} cùng nằm trên bậc ${f(k)}.`, `${f(two.at)} − ${f(one.at)} = <b>5</b>: the numbers ${f(one.at)} to ${f(two.at - 1)} all stand on step ${f(k)}.`] : [`Cả hai mép đều là ${f(one.at)}, hiệu bằng <b>0</b>. Tại đó z nhảy từ ${f(zeros(one.at - 1))} lên ${f(zeros(one.at))}, vượt qua mức ${f(k)}.`, `Both edges are ${f(one.at)}, so the difference is <b>0</b>. There z jumps from ${f(zeros(one.at - 1))} to ${f(zeros(one.at))}, over level ${f(k)}.`], { ...end, lines: [11], calc: [{ c: "g2", t: `${f(two.at)} − ${f(one.at)} = <strong>${answer}</strong>` }] });
    push(3, ["Chi phí", "Cost"], ["Hai lần tìm nhị phân trên khoảng cỡ 5k, mỗi lượt tính z hết O(log k): tổng <b>O(log² k)</b>. Bộ nhớ O(1).", "Two binary searches over a range of about 5k, each round computing z in O(log k): <b>O(log² k)</b> in all. O(1) memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Hàm không giảm thì các x cùng giá trị nằm <b>liền một đoạn</b>. Đếm chúng bằng <b>hai lần tìm nhị phân</b>. Riêng bài này, đáp án chỉ có thể là 0 hoặc 5.", "When a function never goes down, equal values sit <b>side by side</b>. Count them with <b>two binary searches</b>. In this problem the answer is always 0 or 5."], end);
    return { k, f, zeros, answer, steps };
  },

  draw(st, g, { k, f, zeros }) {
    const { W } = g, side = W >= 640;

    if (st.kind === "facts") {
      const rows = [[5, "12", "0"], [10, "3 628 8", "00"], [15, "1 307 674 368 ", "000"]], size = side ? 26 : 19, wide = side ? 460 : 326, x0 = (W - wide) / 2, xr = x0 + wide * .68;
      g.text("hz", x0 + wide, 14, "z(x)", { size: 15, a: "end" });
      rows.forEach(([x, head, tail], i) => {
        const y = 48 + i * 48;
        g.box("rb" + i, W / 2, y, wide + 14, 40, { fill: "pane", edge: 0, layer: 0 });
        g.text("rx" + i, x0, y, `${x}! =`, { size, c: "ink", a: "start" });
        g.text("rh" + i, xr, y, head, { size, c: "ink", a: "end" });
        g.text("rt" + i, xr, y, tail, { size, c: "red", bold: true, a: "start" });
        g.text("rz" + i, x0 + wide, y, tail.length, { size, c: "red", bold: true, a: "end" });
      });
      if (st.ask !== undefined) {
        g.box("ab", W / 2, 212, wide + 14, 48, { c: "red", fill: "none", on: true });
        g.text("at", W / 2, 212, [`z(x) = ${f(k)} với bao nhiêu x?`, `z(x) = ${f(k)} for how many x?`], { size: side ? 22 : 19, c: "red", bold: true });
      }
      g.text("floor", 0, 236, "");
      return;
    }

    if (st.kind === "digits") {
      const wide = Math.min(W - 16, 560), x0 = (W - wide) / 2;
      g.text("h1", x0, 14, "x!", { size: 15, a: "start" });
      g.text("h2", x0 + wide, 14, ["số chữ số", "number of digits"], { size: 15, a: "end" });
      st.rows.forEach(([name, d], i) => { const y = 50 + i * 48, hot = i === st.rows.length - 1; g.box("rb" + i, W / 2, y, wide + 14, 40, { fill: "pane", edge: 0, layer: 0 }); g.text("dn" + i, x0, y, name, { size: 20, c: "ink", a: "start" }); g.text("dd" + i, x0 + wide, y, d, { size: 20, c: hot ? "red" : "ink", bold: hot, a: "end" }); });
      return;
    }

    if (st.kind === "race") {
      const wide = Math.min(W - 12, 700), x0 = (W - wide) / 2, max = Math.max(st.scan, st.rounds);
      [[st.scan, "red"], [st.rounds, "g2"]].forEach(([v, c], i) => { const y = 30 + i * 84, w = Math.max(4, wide * v / max); g.text("bt" + i, x0, y, st.words[i], { size: 17, c, bold: true, a: "start" }); g.box("bb" + i, x0 + w / 2, y + 32, w, 28, { c, fill: "solid", edge: 0, r: 4 }); });
      if (st.rounds >= st.scan * .5) g.text("bn", W / 2, 190, ["k nhỏ thì chưa thấy lợi, k lớn thì khác hẳn", "little gain for a small k, a huge one for a large k"], { size: 14 });
      return;
    }

    if (st.kind === "fives") {
      const n = 6, w = Math.min(92, W / (n + (side ? 1.6 : .9))), x0 = W / 2 - n * w / 2 + (side ? 40 : 18), base = side ? 210 : 176, h = side ? 54 : 44;
      for (let i = 1; i <= n; i++) {
        const x = x0 + (i - .5) * w - (side ? 0 : 4), two = i === 5;
        g.box("m" + i, x, base, w - 8, 38, { t: i * 5, size: 19, fill: "pane" });
        g.box("f" + i, x, base - h, w - 14, 34, { t: 5, size: 18, c: "g0", fill: "solid", r: 17 });
        if (two) g.box("s" + i, x, base - h * 2 + 4, w - 14, 34, { t: 5, size: 18, c: "g1", fill: "solid", r: 17 });
        if (two) g.line("e25", x, base + 24, x, base + 36, { c: "g1" });
        if (two) g.text("t25", x, base + 48, "25 = 5 × 5", { size: 15, c: "g1", bold: true });
      }
      g.text("mn", x0 - 8, base, "x", { size: 16, a: "end" });
      if (st.rows) {
        g.box("r1", x0 + n * w / 2 - (side ? 0 : 4), base - h, n * w + 2, 42, { c: "g0", fill: "none", dash: true, edge: 2, r: 21 });
        g.text("r1t", x0, base - h - (side ? 38 : 34), "x // 5 = 6", { size: 16, c: "g0", bold: true, a: "start" });
        g.box("r2", x0 + 4.5 * w - (side ? 0 : 4), base - h * 2 + 4, w - 4, 42, { c: "g1", fill: "none", dash: true, edge: 2, r: 21 });
        g.text("r2t", x0 + 4.5 * w, base - h * 2 - 32, "x // 25 = 1", { size: 16, c: "g1", bold: true });
      } else g.text("r0t", W / 2, 14, ["các thừa số 5 trong 30!", "the factors of 5 inside 30!"], { size: 15 });
      g.text("floor", 0, base + 50, "");
      return;
    }

    if (st.kind === "stairs") {
      // Seven steps or so; each column is five values of x and stands as high as z(x).
      const len = f((st.from + 4) * 5).length, w = Math.max(side ? 76 : 46, len * 8 + 6), n = Math.min(side ? 11 : 7, Math.floor((W - 6) / w)), first = st.level === undefined ? 0 : Math.max(0, st.from - Math.floor(n / 2)), cols = Array.from({ length: n }, (_, i) => first + i), z = cols.map((m) => zeros(m * 5));
      const low = z[0], span = Math.max(1, z[n - 1] - low), hh = side ? 230 : 210, u = Math.min(30, (hh - 34) / (span + 1)), x0 = (W - n * w) / 2, base = 46 + hh, X = (i) => x0 + i * w, Y = (v) => base - 30 - (v - low) * u;
      g.text("ax", W / 2, 12, ["bề cao: z(x), mỗi cột gồm 5 số x liên tiếp", "height: z(x), each column is 5 values of x in a row"], { size: 14 });
      cols.forEach((m, i) => {
        const top = Y(z[i]), hot = st.level !== undefined && st.hit && m === st.focus;
        g.box("k" + m, X(i) + w / 2, (top + base) / 2, w - 3, base - top, { c: hot ? "g2" : "g0", fill: hot ? "solid" : "tint", r: 3, edge: hot ? 2 : 1 });
        g.text("kz" + m, X(i) + w / 2, top + 14, f(z[i]), { size: Math.min(18, w / f(z[i]).length * 1.5), c: hot ? "bg" : "ink", bold: true });
        g.text("kx" + m, X(i) + w / 2, base + 14, f(m * 5), { size: 14 });
      });
      g.text("xn", W / 2, base + 36, ["x đầu tiên của mỗi cột", "the first x of each column"], { size: 14 });
      const jump = cols.findIndex((m, i) => i && z[i] - z[i - 1] > 1);
      if (st.level === undefined && !st.edges && jump > 0) {
        const x = X(jump), y = Y(z[jump] - 1);
        g.line("jl", x0, y, x - 2, y, { c: "red", dash: true });
        g.text("jt", x0 + 4, y - 12, [`không x nào cho ${z[jump] - 1}`, `no x gives ${z[jump] - 1}`], { size: 15, c: "red", bold: true, a: "start" });
      }
      if (st.edges) {
        // One step in full, with the two edges the search will look for.
        const i = 3, y = Y(z[i]) - 22;
        g.line("e1", X(i), y, X(i), base, { c: "g2", w: 3, layer: 2 });
        g.line("e2", X(i + 1), y, X(i + 1), base, { c: "g1", w: 3, layer: 2 });
        g.text("e1t", X(i) + 6, y - 12, `first(${z[i]})`, { size: 15, c: "g2", bold: true, a: "end" });
        g.text("e2t", X(i + 1) - 6, y - 12, `first(${z[i] + 1})`, { size: 15, c: "g1", bold: true, a: "start" });
      }
      if (st.level !== undefined) {
        const y = Y(st.level), at = cols.indexOf(st.focus), stop = X(at) - 2;
        if (st.level >= low) g.line("levelLine", at ? x0 : 0, y, Math.max(at ? x0 : 0, stop), y, { c: "red", dash: true, w: 2 });
        if (at) g.text("lt", x0, y - 13, `k = ${f(k)}`, { size: 15, c: "red", bold: true, a: "start" });
      }
      return;
    }

    /* The binary search. Known too small on the left, known big enough on the right. */
    const cell = (x) => f(x).length * 8.4 + 14, t = st.t;
    g.text("goal", W / 2, 12, [`tìm x nhỏ nhất có z(x) ≥ ${f(t)}`, `find the smallest x with z(x) ≥ ${f(t)}`], { size: 15, c: "ink", bold: true });
    const row = (from, to, y, cw, look) => { const n = to - from + 1, x0 = (W - n * cw) / 2; for (let x = from; x <= to; x++) { const px = x0 + (x - from + .5) * cw, o = look(x); g.box("x" + x, px, y, cw - 4, 40, { t: f(x), size: 16, ...o }); g.text("z" + x, px, y + 34, f(zeros(x)), { size: 15, c: zeros(x) >= t ? "g2" : "g1", bold: true, dim: o.dim }); } return (x) => x0 + (x - from + .5) * cw; };
    if (st.kind === "found") {
      const cw = Math.max(side ? 56 : 42, cell(st.at + 3)), n = Math.min(7, Math.floor(W / cw)), from = Math.max(0, st.at - Math.floor(n / 2)), P = row(from, from + n - 1, 96, cw, (x) => ({ c: x === st.at ? "red" : zeros(x) >= t ? "g2" : "g1", fill: "tint", on: x === st.at }));
      g.text("ft", W / 2, 56, `first(${f(t)}) = ${f(st.at)}`, { size: 17, c: "red", bold: true });
      g.text("zn", W / 2, 158, ["số bên dưới là z(x)", "the number below is z(x)"], { size: 14 });
      g.text("l1", W / 2, 184, ["cam: còn thiếu, xanh: đủ rồi", "orange: too few, green: enough"], { size: 14 });
      if (st.got !== undefined) g.text("got", W / 2, 226, `first(${f(t - 1)}) = ${f(st.got)}`, { size: 16, c: "g2", bold: true });
      g.text("floor", 0, 230, "");
      return;
    }
    const { lo, hi, mid, top } = st, bw = W - 12, gx = (x) => 6 + bw * x / (top + 1), y1 = 56;
    g.box("all", W / 2, y1, bw, 22, { fill: "pane", r: 4 });
    if (lo) g.box("small", (gx(0) + gx(lo)) / 2, y1, gx(lo) - gx(0), 22, { c: "g1", fill: "tint", r: 4 });
    if (hi < top) g.box("large", (gx(hi + 1) + gx(top + 1)) / 2, y1, gx(top + 1) - gx(hi + 1), 22, { c: "g2", fill: "tint", r: 4 });
    const word = (key, a, b, words, c) => { if (gx(b) - gx(a) > 96) g.text(key, (gx(a) + gx(b)) / 2, y1, words, { size: 14, c, bold: true }); };
    word("w1", 0, lo, ["còn thiếu", "too few"], "g1");
    word("w2", hi + 1, top + 1, ["đủ rồi", "enough"], "g2");
    g.text("g0", 6, y1 - 22, 0, { size: 13, a: "start" });
    g.text("g1", 6 + bw, y1 - 22, f(top), { size: 13, a: "end" });
    // The range still open, blown up to the full width.
    const y2 = 160, count = hi - lo + 1, cw = Math.min(side ? 64 : 48, W / count), cells = cw >= cell(hi) - 4, wide = cells ? cw * count : bw, x0 = (W - wide) / 2, gone = (x) => st.drop === "right" ? x > mid : st.drop === "left" ? x <= mid : false;
    g.line("zoomL", gx(lo), y1 + 12, x0, y2 - 28, { c: "soft", dash: true, w: 1 });
    g.line("zoomR", gx(hi + 1), y1 + 12, x0 + wide, y2 - 28, { c: "soft", dash: true, w: 1 });
    if (cells) {
      const P = row(lo, hi, y2, cw, (x) => ({ c: !st.fresh && x === mid ? "red" : "line", fill: gone(x) ? "none" : "pane", on: !st.fresh && x === mid, dash: gone(x) && x !== mid, dim: gone(x) && .45 }));
      const names = {};
      for (const [x, s] of [[lo, "lo"], ...(st.fresh ? [] : [[mid, "mid"]]), [hi, "hi"]]) names[x] = names[x] ? names[x] + "=" + s : s;
      for (const x in names) g.text("nm" + names[x], P(+x), y2 + 62, names[x], { size: 14, bold: true, c: names[x].includes("mid") ? "red" : "ink" });
      g.text("zn", W / 2, y2 + 90, ["hàng dưới các ô là z(x)", "the row under the cells is z(x)"], { size: 14 });
    } else {
      const m = x0 + wide * (mid + 1 - lo) / count, half = (key, a, b, off, words) => { g.box(key, (a + b) / 2, y2, Math.max(4, b - a - 3), 42, { c: off ? "line" : "g0", fill: off ? "none" : "tint", dash: off, t: words, size: 15, dim: off && .7 }); };
      if (st.fresh) half("ha", x0, x0 + wide, false, [`${f(count)} số đang xét`, `${f(count)} numbers in play`]);
      else {
        half("ha", x0, m, st.drop === "left", st.drop === "left" ? ["bỏ: còn thiếu", "drop: too few"] : ["giữ lại", "keep"]);
        half("hb", m, x0 + wide, st.drop === "right", st.drop === "right" ? ["bỏ: không cần", "drop: not needed"] : ["giữ lại", "keep"]);
        if (!st.drop) { half("ha", x0, m, false, ""); half("hb", m, x0 + wide, false, ""); }
        g.line("ml", m, y2 - 26, m, y2 + 26, { c: "red", w: 3, layer: 2 });
        g.text("mt", m, y2 + 38, "mid", { size: 15, c: "red", bold: true });
        const wl = (x) => f(x).length * 7.8, a = x0 + wl(lo) + wl(mid) / 2 + 8, b = x0 + wide - wl(hi) - wl(mid) / 2 - 8;
        g.text("mv", a > b ? (a + b) / 2 : Math.max(a, Math.min(b, m)), y2 + 58, f(mid), { size: 15, c: "red", bold: true });
      }
      g.text("lt", x0, y2 + 38, "lo", { size: 15, c: "ink", bold: true, a: "start" });
      g.text("lv", x0, y2 + 58, f(lo), { size: 15, c: "ink", a: "start" });
      g.text("ht", x0 + wide, y2 + 38, "hi", { size: 15, c: "ink", bold: true, a: "end" });
      g.text("hv", x0 + wide, y2 + 58, f(hi), { size: 15, c: "ink", a: "end" });
    }
    if (st.got !== undefined) g.text("got", W / 2, y2 + 116, `first(${f(t - 1)}) = ${f(st.got)}`, { size: 15, c: "g2", bold: true });
    g.text("floor", 0, y2 + 118, "");
  },
};
