const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 278, First Bad Version. Versions are good, then all bad, so testing the middle one rules out half of what is left. Viewers play, pause, step or scrub, switch language, change speed and try random inputs. It reads like a binary search visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [12, 5] },
    first: { name: ["Hỏng từ bản đầu", "Bad from the start"], input: [8, 1] },
    big: { name: ["Một trăm bản", "A hundred versions"], input: [100, 37] },
  },
  random() { const n = 3 + Math.floor(Math.random() * 14); return [n, 1 + Math.floor(Math.random() * n)]; },
  code: [
    "lo, hi = 1, n",
    "while lo < hi:",
    "    mid = lo + (hi - lo) // 2",
    "    if isBadVersion(mid):",
    "        hi = mid",
    "    else:",
    "        lo = mid + 1",
    "return lo",
  ],

  record([n, bad]) {
    const num = (v) => [String(v).replace(/\B(?=(\d{3})+$)/g, "."), String(v).replace(/\B(?=(\d{3})+$)/g, ",")], steps = [], tests = {}, all = Math.ceil(Math.log2(n)), [N, Ne] = num(n), [B, Be] = num(bad);
    let lo = 1, hi = n;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, lo, hi, tests: { ...tests }, ...extra });

    push(0, ["Bản nào bắt đầu hỏng?", "Which version broke first?"], [`Có ${N} phiên bản. Một bản đã hỏng thì <b>mọi bản sau nó cũng hỏng</b>. Tìm bản hỏng đầu tiên.`, `There are ${Ne} versions. Once one is bad, <b>all later ones are bad too</b>. Find the first bad one.`]);
    push(0, [`Ở đây là bản ${B}`, `Here it is version ${Be}`], ["Nhưng ta chỉ biết được bằng cách <b>gọi hàm kiểm tra</b> từng bản, và nên gọi càng ít càng tốt.", "But we can only find out by <b>calling the test</b> on a version, and should call it as little as possible."], { show: true });
    push(1, ["Thử lần lượt từ bản 1?", "Test one by one from version 1?"], [`Có thể phải gọi tới <b>${N}</b> lần.`, `That may take up to <b>${Ne}</b> call${n === 1 ? "" : "s"}.`]);
    push(1, ["Thử bản ở giữa", "Test the one in the middle"], ["Nếu nó <b>hỏng</b>, bản cần tìm là nó hoặc ở bên trái. Nếu nó <b>tốt</b>, bản cần tìm ở bên phải. Kiểu gì cũng <b>bỏ được một nửa</b>.", "If it is <b>bad</b>, the answer is there or to its left. If it is <b>good</b>, the answer is to its right. Either way <b>half is gone</b>."]);

    push(2, [`Tìm trong đoạn 1..${N}`, `Search in 1..${Ne}`], ["Bản hỏng đầu tiên <b>luôn nằm trong đoạn này</b>.", "The first bad version is <b>always inside this range</b>."], { live: true, lines: [0] });
    let calls = 0;
    while (lo < hi) {
      const mid = lo + Math.floor((hi - lo) / 2), isBad = mid >= bad, [M, Me] = num(mid);
      calls++;
      tests[mid] = isBad;
      if (isBad) hi = mid; else lo = mid + 1;
      const left = hi - lo + 1, [L, Le] = num(left);
      push(2, isBad ? [`Bản ${M}: hỏng`, `Version ${Me}: bad`] : [`Bản ${M}: tốt`, `Version ${Me}: good`], isBad ? [`Có thể chính nó là bản đầu tiên, nên <b>giữ nó lại</b>. Còn ${L} bản.`, `It may be the first one itself, so <b>keep it</b>. ${Le} left.`] : [`Nó và mọi bản trước nó đều tốt. Tìm từ <b>${num(lo)[0]}</b>. Còn ${L} bản.`, `It and everything before are good. Search from <b>${num(lo)[1]}</b>. ${Le} left.`], { live: true, mid, lines: isBad ? [1, 2, 3, 4] : [1, 2, 3, 5, 6] });
    }
    push(2, ["lo và hi gặp nhau", "lo and hi have met"], [`Chỉ còn bản <b>${num(lo)[0]}</b>.`, `Only version <b>${num(lo)[1]}</b> is left.`], { live: true, found: true, lines: [1] });
    if (lo !== bad) throw new Error("recorded run differs from the first bad version");

    const end = { show: true, found: true };
    push(3, ["Xong", "Done"], [`Trả về <b>${B}</b>, sau ${calls} lần gọi.`, `Return <b>${Be}</b>, after ${calls} call${calls === 1 ? "" : "s"}.`], { ...end, lines: [7] });
    push(3, ["Chi phí", "Cost"], [`Mỗi lần gọi bỏ đi một nửa: thời gian <b>O(log n)</b>, ở đây nhiều nhất ${all} lần. Bộ nhớ <b>O(1)</b>.`, `Each call drops half: <b>O(log n)</b> time, here at most ${all} call${all === 1 ? "" : "s"}. Memory: <b>O(1)</b>.`], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Dãy dạng <b>tốt, tốt, hỏng, hỏng</b>? Tìm nhị phân điểm chuyển. Tính giữa bằng <b>lo + (hi − lo) // 2</b> để không tràn số.", "A row like <b>good, good, bad, bad</b>? Binary search the turning point. Take the middle as <b>lo + (hi − lo) // 2</b> so nothing overflows."], end);
    return { n, bad, answer: lo, steps };
  },

  draw(st, g, { n, bad }) {
    const { W } = g, y = 92, label = (v) => String(v);
    // Few versions: one box each. Many: a bar on which the range shrinks.
    if (n <= 16) {
      const pitch = Math.min(64, (W - 8) / Math.max(5, n)), c = Math.min(48, pitch - 3), X = (k) => W / 2 + (k - (n + 1) / 2) * pitch, h = 48;
      for (let k = 1; k <= n; k++) {
        const isBad = k >= bad, inside = k >= st.lo && k <= st.hi, known = st.show || k in st.tests || st.live && (k < st.lo || k >= st.hi && st.hi < n), end = st.found && k === bad;
        g.box("v" + k, X(k), y, c, h, { t: String(k), size: Math.min(20, c * .5), c: known ? isBad ? "red" : "g2" : "line", fill: known ? "tint" : "pane", on: end || st.mid === k, pop: st.mid === k, dim: st.live && !inside && .4 });
      }
      if (st.live) {
        const same = st.lo === st.hi;
        g.tag("lo", X(st.lo), y + h / 2 + 6, y + h / 2 + 40, same ? "lo = hi" : "lo", "g0");
        if (!same) g.tag("hi", X(st.hi), y + h / 2 + 6, y + h / 2 + 40, "hi", "g1");
        if (st.mid !== undefined) g.tag("mid", X(st.mid), y - h / 2 - 8, y - h / 2 - 42, "mid", "g3");
      }
    } else {
      const L = 14, R = W - 14, X = (k) => L + (k - 1) / (n - 1) * (R - L), a = X(st.lo), b = X(st.hi), w = Math.max(6, b - a);
      g.box("all", W / 2, y, R - L, 30, { fill: "pane", c: "line", r: 6 });
      if (st.show) { const p = X(bad); if (p - L > 4) g.box("good", (L + p) / 2, y, p - L, 30, { fill: "tint", c: "g2", r: 6 }); g.box("badly", (p + R) / 2, y, Math.max(4, R - p), 30, { fill: "tint", c: "red", r: 6 }); }
      else if (st.live) g.box("range", Math.min(R - w / 2, Math.max(L + w / 2, (a + b) / 2)), y, w, 30, { fill: "tint", c: "g0", on: true, r: 6 });
      if (st.mid !== undefined) g.line("m", X(st.mid), y - 26, X(st.mid), y + 26, { c: st.tests[st.mid] ? "red" : "g2", w: 4 });
      const t = st.live ? st.lo === st.hi ? `lo = hi = ${label(st.lo)}` : `lo = ${label(st.lo)}   hi = ${label(st.hi)}` : st.show ? `${label(bad)}` : "";
      g.text("t", W / 2, y + 52, t, { size: 17, bold: true, c: "ink" });
      if (st.mid !== undefined) g.text("mt", W / 2, y - 48, `mid = ${label(st.mid)}`, { size: 17, bold: true, c: st.tests[st.mid] ? "red" : "g2" });
    }
    g.text("key", W / 2, 184, ["xanh lá: tốt · đỏ: hỏng", "green: good · red: bad"], { size: 14 });
    g.text("floor", 0, 200, "");
  },
};
