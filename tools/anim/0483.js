const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 483, Smallest Good Base. Blocks of size 1, k, k² and so on are laid along a ruler of length n while a binary search looks for the base that ends exactly on n. Viewers play, pause, step or scrub, switch language, change speed and try random numbers. It reads like a number base and binary search visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["4681"] },
    small: { name: ["Số nhỏ: 13", "Small: 13"], input: ["13"] },
    big: { name: ["Số rất lớn", "A huge number"], input: ["1000000000000000000"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    if (Math.random() < .4) return [String(r(3, 900))];
    const k = r(2, 9), m = r(2, k < 4 ? 6 : 3);
    let total = 0;
    for (let e = 0; e <= m; e++) total += k ** e;
    return [String(total)];
  },
  code: [
    "num = int(n)",
    ["# nhiều chữ số 1 hơn thì cơ số nhỏ hơn", "# more ones means a smaller base"],
    "for m in range(num.bit_length() - 1, 1, -1):",
    "    lo, hi = 2, int(num ** (1 / m)) + 1",
    "    while lo <= hi:",
    "        k = (lo + hi) // 2",
    "        total = sum(k ** e for e in range(m + 1))",
    "        if total == num: return str(k)",
    "        if total < num: lo = k + 1",
    "        else: hi = k - 1",
    'return str(num - 1)  # "11"',
  ],

  record([n]) {
    const num = BigInt(n), top = num.toString(2).length, steps = [];
    const sum = (k, m) => { let total = 1n, p = 1n; for (let e = 0; e < m; e++) { p *= k; total += p; } return total; };
    const sup = (e) => [...String(e)].map((d) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[d]).join("");
    const share = (x) => Number(x * 100000n / num) / 100000;
    // One bar: the powers of k as shares of n, and the sum compared with n.
    const bar = (k, m) => {
      const total = sum(k, m), parts = [];
      let p = 1n, used = 0;
      for (let e = 0; e <= m && used < 1.3; e++, p *= k) { const w = share(p); used += w; parts.push({ w, t: e < 2 || p < 10000n ? String(p) : `${k}${sup(e)}` }); }
      const terms = Array.from({ length: m + 1 }, (_, e) => e === 0 ? "1" : e === 1 ? `${k}` : `${k}${sup(e)}`);
      const long = m > 4 || String(k).length > 4;
      return { k: String(k), m, parts, last: m > 1 ? k + sup(m) : String(k), total: String(total), side: total === num ? 0 : total < num ? -1 : 1, sum: long ? m > 2 ? `1 + ${k} + … + ${k}${sup(m)}` : null : terms.join(" + ") };
    };
    const digits = (k) => { const out = []; for (let x = num; x > 0n; x /= k) out.unshift(String(x % k)); return out; };
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });
    const sign = (b) => b.side ? b.side < 0 ? "&lt;" : ">" : "=";

    // Run the real search first.
    let answer = null, found = null;
    const tries = [];
    for (let m = top - 1; m >= 2 && answer === null; m--) {
      const high = BigInt(Math.floor(Math.pow(Number(num), 1 / m))) + 1n, probes = [];
      let lo = 2n, hi = high;
      while (lo <= hi) {
        const k = (lo + hi) / 2n, total = sum(k, m), from = [lo, hi];
        probes.push({ k, lo: from[0], hi: from[1] });
        if (total === num) { answer = k; break; }
        if (total < num) lo = k + 1n; else hi = k - 1n;
      }
      const t = { m, high, probes, lo };
      tries.push(t);
      if (answer !== null) found = t;
    }
    if (answer === null) answer = num - 1n;
    const goal = found ? found.m : 1, ansText = String(answer), ones = goal + 1;

    push(0, ["Viết n chỉ bằng chữ số 1", "Write n using only the digit 1"], [`Trong cơ số ${ansText}, số <b>${n}</b> được viết bằng ${ones} chữ số 1. Mỗi chữ số 1 là một khối: 1, k, k²… Ghép lại vừa khít n.`, `In base ${ansText}, the number <b>${n}</b> is written with ${ones} ones. Each 1 is a block: 1, k, k² and so on. Together they fill n exactly.`], { bars: [bar(answer, goal)], digits: ones });
    push(0, ["Tìm cơ số nhỏ nhất như vậy", "Find the smallest such base"], [`Cơ số n − 1 = ${num - 1n} luôn dùng được: n = (n − 1) + 1, viết là <b>11</b>. Câu hỏi là có cơ số nào <b>nhỏ hơn</b> không.`, `Base n − 1 = ${num - 1n} always works: n = (n − 1) + 1, written <b>11</b>. The question is whether a <b>smaller</b> one exists.`], { bars: [bar(num - 1n, 1)], digits: 2 });

    const rows = [];
    for (let k = 2n; k < num && rows.length < 5; k++) { rows.push({ k: String(k), d: digits(k) }); if (k === answer) break; }
    push(1, ["Thử lần lượt 2, 3, 4…", "Try 2, 3, 4 and so on"], [`Đổi n sang từng cơ số rồi nhìn xem có toàn số 1 không. Các chữ số khác 1 được tô đỏ.`, `Convert n to each base and see whether every digit is 1. Digits other than 1 are marked red.`], { rows });
    push(1, ["Có thể phải thử rất lâu", "This can take forever"], [`Với n = ${n}, cách này thử <b>${answer - 1n}</b> cơ số. n lên tới 10¹⁸, và nếu chỉ cơ số n − 1 dùng được thì phải thử gần <b>10¹⁸</b> lần.`, `For n = ${n} this tries <b>${answer - 1n}</b> base${answer === 2n ? "" : "s"}. n can reach 10¹⁸, and when only base n − 1 works, that is nearly <b>10¹⁸</b> tries.`], { rows });

    const root = BigInt(Math.floor(Math.sqrt(Number(num)))), mid = root < 3n ? 3n : root;
    push(2, ["Cố định số chữ số 1", "Fix how many ones there are"], ["Giữ nguyên 3 chữ số 1 và tăng k: tổng <b>chỉ có tăng</b>. Vậy với mỗi số lượng chữ số 1, có nhiều nhất một cơ số trúng n, và tìm nhị phân được.", "Keep three ones and raise k: the sum <b>only grows</b>. So for each count of ones, at most one base can hit n, and binary search finds it."], { bars: [mid - 1n, mid, mid + 1n].map((k) => bar(k, 2)) });
    // For 2, 3 and 4 ones: the largest base whose sum does not pass n.
    const closest = [1, 2, 3].flatMap((m) => { let k = BigInt(Math.floor(Math.pow(Number(num), 1 / m))) + 1n; while (k > 1n && sum(k, m) > num) k--; return k > 1n ? [bar(k, m)] : []; });
    push(2, ["Nhiều chữ số 1 thì cơ số nhỏ", "More ones means a smaller base"], [`Thêm chữ số 1 thì k phải nhỏ lại mới không vượt n. Vậy đi từ <b>nhiều chữ số 1 nhất</b> xuống: lần trúng đầu tiên là cơ số nhỏ nhất. Trong cơ số 2, n có ${top} chữ số, nên không thể nhiều hơn <b>${top}</b>.`, `With more ones, k must shrink to stay within n. So go down from the <b>most ones</b>: the first hit is the smallest base. In base 2, n has ${top} digits, so there are never more than <b>${top}</b>.`], { bars: closest, lines: [0, 1, 2] });

    const miss = tries.filter((t) => t !== found), shown = new Set(miss.length <= 9 ? miss : [...miss.slice(0, 3), ...miss.slice(-2)]);
    const probesOf = (t) => {
      const cut = t.probes.length > 7;
      t.probes.forEach((p, i) => {
        if (cut && i >= 3 && i < t.probes.length - 3) return;
        const b = bar(p.k, t.m), jump = cut && i === t.probes.length - 3;
        const left = jump ? [`Đã bỏ qua ${t.probes.length - 6} bước giống vậy. `, `${t.probes.length - 6} similar steps are skipped. `] : ["", ""];
        push(2, b.side ? [`${t.m + 1} chữ số 1: thử k = ${p.k}`, `${t.m + 1} ones: try k = ${p.k}`] : [`Trúng rồi: k = ${p.k}`, `A hit: k = ${p.k}`],
          b.side === 0 ? [`${left[0]}Tổng đúng bằng n. Mọi trường hợp nhiều chữ số 1 hơn đã bị loại, nên đây là cơ số <b>nhỏ nhất</b>.`, `${left[1]}The sum is exactly n. Every larger count of ones has been ruled out, so this base is the <b>smallest</b>.`]
            : b.side < 0 ? [`${left[0]}Tổng ${b.total} chưa tới n. k phải <b>lớn hơn</b>, bỏ nửa dưới.`, `${left[1]}The sum ${b.total} falls short of n. k must be <b>larger</b>, drop the lower half.`]
              : [`${left[0]}Tổng ${b.total} vượt quá n. k phải <b>nhỏ hơn</b>, bỏ nửa trên.`, `${left[1]}The sum ${b.total} goes past n. k must be <b>smaller</b>, drop the upper half.`],
          { bars: [b], strip: t.m + 1, top, hit: !b.side, range: { lo: String(p.lo), hi: String(p.hi), k: String(p.k), high: String(t.high), a: Number(p.lo - 2n) / Number(t.high - 1n), b: Number(p.hi - 1n) / Number(t.high - 1n) },
            lines: b.side === 0 ? [4, 5, 6, 7] : b.side < 0 ? [4, 5, 6, 8] : [4, 5, 6, 9], calc: [{ c: "g1", t: `<strong>${b.total}</strong> ${sign(b)} n` }] });
      });
    };
    let skipped = 0;
    tries.forEach((t, i) => {
      if (t === found) { probesOf(t); return; }
      if (!shown.has(t)) { skipped++; return; }
      const pre = skipped ? [`Các mức từ ${t.m + 1 + skipped} xuống ${t.m + 2} đều không trúng. `, `Counts from ${t.m + 1 + skipped} down to ${t.m + 2} all miss. `] : ["", ""];
      skipped = 0;
      const below = t.lo - 1n;
      if (below < 2n) push(2, [`${t.m + 1} chữ số 1: quá dài`, `${t.m + 1} ones: too long`], [`${pre[0]}Ngay cơ số nhỏ nhất là 2 cũng cho tổng ${sum(2n, t.m)}, <b>vượt n</b>. Bớt một chữ số 1.`, `${pre[1]}Even the smallest base, 2, gives ${sum(2n, t.m)}, <b>past n</b>. Use one 1 fewer.`], { bars: [bar(2n, t.m)], strip: t.m + 1, top, lines: [2, 3, 4, 5, 6, 9] });
      else push(2, [`${t.m + 1} chữ số 1: không trúng`, `${t.m + 1} ones: no hit`], [`${pre[0]}Tìm nhị phân kết thúc: k = ${below} còn thiếu, k = ${t.lo} đã thừa. n nằm <b>lọt ở giữa</b>, không cơ số nào trúng.`, `${pre[1]}The binary search ends: k = ${below} is short, k = ${t.lo} is past. n falls <b>in between</b>, so no base hits it.`], { bars: [bar(below, t.m), bar(t.lo, t.m)], strip: t.m + 1, top, lines: [2, 3, 4, 5, 6, 8, 9] });
    });
    if (!found) push(2, ["Chỉ còn hai chữ số 1", "Only two ones are left"], [`${tries.length ? "Từ 3 chữ số 1 trở lên đều không trúng. " : ""}Dạng <b>11</b> nghĩa là k + 1 = n, nên k = n − 1 = ${ansText}.`, `${tries.length ? "Three or more ones never hit. " : ""}The form <b>11</b> means k + 1 = n, so k = n − 1 = ${ansText}.`], { bars: [bar(answer, 1)], strip: 2, top, hit: true, lines: [10] });

    // Every base below the answer must fail, checked directly for small n.
    if (num < 5000n) for (let k = 2n; k <= answer; k++) if (digits(k).every((d) => d === "1") !== (k === answer)) throw new Error("recorded answer is not the smallest good base");
    const last = { bars: [bar(answer, goal)], digits: ones };
    push(3, ["Đáp án", "Answer"], [`Cơ số tốt nhỏ nhất của ${n} là <b>${ansText}</b>, với ${ones} chữ số 1.`, `The smallest good base of ${n} is <b>${ansText}</b>, with ${ones} ones.`], { ...last, lines: found ? [7] : [10] });
    push(3, ["Chi phí", "Cost"], ["n ≤ 10¹⁸ nên có chưa tới 60 mức chữ số 1, mỗi mức tìm nhị phân <b>O(log n)</b> bước, mỗi bước cộng tối đa 60 số. Bộ nhớ O(1).", "With n ≤ 10¹⁸ there are at most 60 counts of ones, each needs <b>O(log n)</b> binary search steps, and each step adds at most 60 numbers. Memory is O(1)."], last);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi đáp án có thể rất lớn, hãy duyệt theo <b>đại lượng nhỏ</b> đi kèm nó. Ở đây số chữ số không quá 60, còn cơ số thì tới 10¹⁸.", "When the answer can be huge, loop over a <b>small quantity</b> tied to it. Here the digit count is at most 60, while the base can reach 10¹⁸."], last);
    return { n, answer: ansText, steps };
  },

  draw(st, g, { n }) {
    const { W } = g, wide = W > 600, size = wide ? 16 : 14;
    if (st.rows) {
      const c = wide ? 38 : 29, gap = 4, h = c + 10, head = wide ? 120 : 82, room = Math.floor((W - head - 24) / (c + gap)), longest = Math.min(room, Math.max(...st.rows.map((r) => r.d.length))), x0 = (W - head - longest * (c + gap)) / 2;
      st.rows.forEach((r, i) => {
        const y = 24 + i * h, cut = r.d.length > room, show = cut ? r.d.slice(0, room - 1) : r.d, ok = r.d.every((d) => d === "1");
        g.text("k" + i, x0, y, [`cơ số ${r.k}`, `base ${r.k}`], { a: "start", size, c: ok ? "g2" : "ink", bold: ok });
        show.forEach((d, q) => g.box(`d${i}-${q}`, x0 + head + q * (c + gap) + c / 2, y, c, c, { t: d, size: c * .5, c: d === "1" ? "g2" : "red", fill: "tint", on: d !== "1" }));
        if (cut) g.text("more" + i, x0 + head + show.length * (c + gap) + 10, y, "…", { size: 20, c: "ink", bold: true });
      });
      g.text("rn", W / 2, 24 + st.rows.length * h + 4, st.rows.at(-1).d.every((d) => d === "1") ? ["hàng cuối toàn chữ số 1", "the last row is all ones"] : ["… và cứ thế tiếp tục", "… and so on"], { size });
      return;
    }
    const pad = wide ? Math.max(20, (W - 900) / 2) : 4, L = (W - 2 * pad) / 1.24, end = pad + L, top = 66, bh = wide ? 44 : 36, rowH = bh + 38;
    // How many ones: the count being tried.
    if (st.strip) {
      const c = wide ? 40 : 32, count = Math.min(st.top - 1, wide ? 11 : 7), first = Math.min(st.top, Math.max(st.strip + Math.floor(count / 2), 1 + count)), label = wide ? 90 : 70, x0 = (W - label - count * (c + 5)) / 2;
      g.text("sl", x0, 18, ["Số chữ 1:", "Ones:"], { a: "start", size: 14 });
      for (let q = 0; q < count; q++) {
        const v = first - q, x = x0 + label + q * (c + 5) + c / 2, now = v === st.strip, done = v > st.strip;
        g.box("s" + v, x, 18, c, 28, { t: v, size: 15, r: 14, c: now ? st.hit ? "g2" : "red" : "line", fill: now ? "solid" : done ? "pane" : "none", ink: done ? "soft" : undefined });
        if (done) g.line("sx" + v, x - 10, 18, x + 10, 18, { c: "soft", w: 1.5, layer: 2 });
      }
    }
    if (st.bars) {
      const bottom = top + st.bars.length * rowH - 6;
      g.line("nl", end, top - 6, end, bottom, { c: "red", w: 3, dash: true, layer: 2 });
      const half = `n = ${n}`.length * 4.4;
      g.text("nt", Math.min(W - half, end), top - 17, `n = ${n}`, { c: "red", bold: true, size });
      g.line("nb", pad, bottom, end, bottom, { c: "red", w: 2 });
      st.bars.forEach((b, i) => {
        const y = top + 12 + i * rowH, by = y + 14 + bh / 2, c = b.side ? b.side < 0 ? "g0" : "g1" : "g2";
        const word = b.side === 0 ? ["vừa khít", "exact"] : b.side < 0 ? ["còn thiếu", "too short"] : ["quá dài", "too long"];
        const room = end - pad - 80, lines = [b.sum && `k = ${b.k}: ${b.sum} = ${b.total}`, `k = ${b.k}: 1 + … + ${b.last} = ${b.total}`, `k = ${b.k}`];
        const sumLine = lines.find((x) => x && x.length * size * .5 < room) || lines[2];
        g.text("e" + i, pad, y, sumLine, { a: "start", size, c: "ink", bold: true });
        let x = pad;
        const limit = pad + L * 1.235;
        b.parts.forEach((p, e) => {
          const w = Math.min(p.w * L, limit - x);
          if (w > .4) g.box(`b${i}-${e}`, x + w / 2, by, Math.max(w - (w > 5 ? 1.5 : 0), .6), bh, { r: w > 8 ? 4 : 0, c, fill: e % 2 ? "pane" : "tint", edge: w > 5 ? 1.5 : .5, t: w > p.t.length * 8 + 6 && Math.abs(x + w / 2 - end) > p.t.length * 4.5 + 3 ? p.t : "", size: 14 });
          x += Math.max(0, w);
        });
        g.text("w" + i, end - 8, y, word, { a: "end", c, bold: true, size: 14 });
      });
      if (st.digits) {
        const c = wide ? 44 : 34, y = bottom + 46, all = st.digits, show = Math.min(all, wide ? 14 : 8), cut = show < all, cells = cut ? show + 1 : show, x0 = (W - cells * (c + 6)) / 2;
        for (let q = 0; q < cells; q++) {
          const dots = cut && q === cells - 2, power = q === cells - 1 ? 0 : cut && q > cells - 2 ? 1 : all - 1 - q, x = x0 + q * (c + 6) + c / 2;
          if (dots) { g.text("dd", x, y, "…", { size: 22, c: "ink" }); continue; }
          g.box("dg" + q, x, y, c, c, { t: "1", size: c * .55, c: "g2", fill: "tint", on: true });
          g.text("dp" + q, x, y + c / 2 + 14, power === 0 ? "1" : power === 1 ? "k" : "k" + [..."" + power].map((d) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[d]).join(""), { size: 15 });
        }
      }
      if (st.range) {
        const y = bottom + 58, r = st.range, a = pad + 6, len = W - 2 * pad - 12, small = Number(r.high) <= 10, cx = (k) => a + (Number(k) - 2 + .5) * len / (Number(r.high) - 1);
        g.text("rt", W / 2, y - 28, [`còn tìm k trong ${r.lo} … ${r.hi}`, `k still between ${r.lo} and ${r.hi}`], { size, c: "ink" });
        if (small) for (let k = 2; k <= Number(r.high); k++) {
          const live = k >= Number(r.lo) && k <= Number(r.hi), now = String(k) === r.k, c = Math.min(44, len / (Number(r.high) - 1) - 4), x = W / 2 + (k - (Number(r.high) + 2) / 2) * (c + 5);
          g.box("k" + k, x, y + 6, c, 34, { t: k, size: 16, c: now ? st.hit ? "g2" : "red" : live ? "g3" : "line", fill: now ? "solid" : live ? "tint" : "none", dim: !live && .5 });
        } else {
          g.box("track", W / 2, y + 4, len, 14, { r: 7, c: "line", layer: 0 });
          g.box("live", a + (r.a + r.b) / 2 * len, y + 4, Math.max(6, (r.b - r.a) * len), 14, { r: 7, c: "g3", fill: "tint", edge: 2 });
          const kx = Math.max(a + 3, Math.min(a + len - 3, cx(r.k))), half = `k = ${r.k}`.length * 4.2;
          g.line("kl", kx, y - 6, kx, y + 14, { c: "red", w: 4, layer: 2 });
          g.text("kt", Math.max(a + half, Math.min(a + len - half, kx)), y + 26, `k = ${r.k}`, { c: "red", bold: true, size: 14 });
        }
      }
    }
    g.text("floor", 0, top + (st.bars ? 0 : 60), "");
  },
};
