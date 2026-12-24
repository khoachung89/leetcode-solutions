const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 878, Nth Magical Number. Multiples of a and of b sit on two tracks, the shared multiples on a third, and a sliding line x counts all three while a binary search closes in on the answer. Viewers play, pause, step or scrub, switch language, change speed and try random numbers. It reads like an inclusion-exclusion and binary search visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [7, 4, 6] },
    apart: { name: ["Ít bội chung", "Few shared multiples"], input: [8, 3, 7] },
    inside: { name: ["a chia hết b", "a divides b"], input: [5, 2, 4] },
  },
  random() {
    const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), a = R(2, 8), b = R(2, 9);
    return [R(2, Math.min(9, Math.floor(30 / Math.min(a, b)))), a, b];
  },
  code: [
    "lcm = a // gcd(a, b) * b",
    "def count(x):",
    ["    # bội của cả hai bị đếm hai lần, nên trừ đi", "    # multiples of both are counted twice, so subtract"],
    "    return x // a + x // b - x // lcm",
    "lo, hi = min(a, b), n * min(a, b)",
    "while lo < hi:",
    "    mid = (lo + hi) // 2",
    "    if count(mid) >= n: hi = mid",
    "    else: lo = mid + 1",
    "return lo % (10**9 + 7)",
  ],

  record([n, a, b]) {
    const steps = [], MOD = 1e9 + 7, gcd = (x, y) => y ? gcd(y, x % y) : x, lcm = a / gcd(a, b) * b, low = Math.min(a, b), top = n * low, small = top <= 400;
    const f = Math.floor, parts = (x) => [f(x / a), f(x / b), f(x / lcm)], count = (x) => f(x / a) + f(x / b) - f(x / lcm);
    const ord = (v) => v + (v % 100 > 10 && v % 100 < 14 ? "th" : ["th", "st", "nd", "rd"][v % 10] || "th"), num = (v, w) => `${v} ${w}${v === 1 ? "" : "s"}`;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });
    let lo = low, hi = top, rounds = 0;
    const search = [];
    while (lo < hi) {
      const mid = f((lo + hi) / 2), [p, q, r] = parts(mid), c = p + q - r, ok = c >= n;
      rounds++;
      const calc = [{ c: "red", t: `count(${mid}) = ${p} + ${q} − ${r} = <strong>${c}</strong>` }, { c: "g2", t: `n = <strong>${n}</strong>` }];
      const say1 = [`Kẻ vạch ở <b>${mid}</b>, chính giữa ${lo} và ${hi}. Tính tới vạch có ${p} bội của ${a} và ${q} bội của ${b}, trong đó ${r} số bị đếm hai lần. Vậy có <b>${c}</b> số.`, `Draw the line at <b>${mid}</b>, midway between ${lo} and ${hi}. Up to it there ${p === 1 ? "is" : "are"} ${num(p, "multiple")} of ${a} and ${q} of ${b}, with ${num(r, "number")} counted twice. That leaves <b>${c}</b>.`];
      search.push([[`Đếm tới ${mid}: được ${c}`, `Count up to ${mid}: ${c}`], say1, { lo, hi, x: mid, mid, calc, lines: [5, 6, 3] }]);
      if (ok) hi = mid; else lo = mid + 1;
      search.push([ok ? [`${c} ≥ ${n}: đáp án ≤ ${mid}`, `${c} ≥ ${n}: the answer is ≤ ${mid}`] : [`${c} < ${n}: đáp án > ${mid}`, `${c} < ${n}: the answer is > ${mid}`], ok ? [`Tới ${mid} đã đủ ${n} số, nên số thứ ${n} là ${mid} hoặc nhỏ hơn. Bỏ mọi số lớn hơn: <b>hi = ${mid}</b>.`, `Up to ${mid} there are already ${n}, so the ${ord(n)} is ${mid} or smaller. Drop everything above: <b>hi = ${mid}</b>.`] : [`Tới ${mid} vẫn chưa đủ ${n} số, nên số thứ ${n} nằm sau vạch. Bỏ ${mid} và mọi số nhỏ hơn: <b>lo = ${mid + 1}</b>.`, `Up to ${mid} there are fewer than ${n}, so the ${ord(n)} lies beyond the line. Drop ${mid} and everything below: <b>lo = ${mid + 1}</b>.`], { lo, hi, x: mid, mid, calc, lines: [ok ? 7 : 8] }]);
    }
    const ans = lo, list = [];
    if (small) {
      for (let v = 1; list.length < n; v++) if (v % a === 0 || v % b === 0) list.push(v);
      if (list[n - 1] !== ans) throw new Error("binary search differs from listing the magical numbers");
    }
    const [pa, qa, ra] = parts(ans), other = Math.max(a, b);

    push(0, [`Số “kỳ diệu” với ${a} và ${b}`, `Magical numbers for ${a} and ${b}`], [`Một số là kỳ diệu nếu nó <b>chia hết cho ${a} hoặc cho ${b}</b>. Hàng trên là các bội của ${a}, hàng dưới là các bội của ${b}.`, `A number is magical if it is <b>divisible by ${a} or by ${b}</b>. The top track holds multiples of ${a}, the lower one multiples of ${b}.`], { rows: 2 });
    push(0, [`Số kỳ diệu thứ ${n} là số nào?`, `Which is the ${ord(n)} magical number?`], small && ra ? [`Gộp hai hàng theo thứ tự tăng dần. ${lcm} có ở cả hai hàng nhưng <b>chỉ tính một lần</b>. Số thứ ${n} là <b>${ans}</b>.`, `Merge both tracks in ascending order. ${lcm} is on both tracks but <b>counts only once</b>. The ${ord(n)} is <b>${ans}</b>.`] : [`Gộp hai hàng theo thứ tự tăng dần. Số đứng thứ ${n} là <b>${ans}</b>.`, `Merge both tracks in ascending order. The one in place ${n} is <b>${ans}</b>.`], { rows: 2, list: true });

    push(1, ["Cứ liệt kê từng số?", "Just list them one by one?"], [`Ở đây chỉ cần đi qua ${n} số. Nhưng n có thể tới <b>1 000 000 000</b>, tức là một tỷ bước.`, `Here that is only ${num(n, "number")}. But n can be as large as <b>1,000,000,000</b>: a billion steps.`], { rows: 2, list: true });
    let wrong = low;
    if (small) while (f(wrong / a) + f(wrong / b) < n) wrong++;
    push(1, ["Đếm bằng phép chia, nhưng coi chừng", "Count by dividing, but beware"], small && wrong !== ans ? [`Tới x có x // ${a} bội của ${a} và x // ${b} bội của ${b}. Chỉ cộng lại thì x = ${wrong} đã ra ${f(wrong / a) + f(wrong / b)}, vì ${lcm} <b>bị đếm hai lần</b>. Đáp án sẽ sai.`, `Up to x there are x // ${a} multiples of ${a} and x // ${b} of ${b}. Just adding them gives ${f(wrong / a) + f(wrong / b)} at x = ${wrong} already, because ${lcm} is <b>counted twice</b>. That answer is wrong.`] : [`Tới x có x // ${a} bội của ${a} và x // ${b} bội của ${b}. Nhưng cộng lại thì mọi bội của ${lcm} <b>bị đếm hai lần</b>. Với n lớn hơn, đáp án sẽ sai.`, `Up to x there are x // ${a} multiples of ${a} and x // ${b} of ${b}. But the sum counts every multiple of ${lcm} <b>twice</b>. For a larger n the answer goes wrong.`], { rows: 2, x: small ? wrong : ans, twins: true });

    push(2, ["Trừ đi phần đếm trùng", "Take the doubles away"], [`Số nằm trên cả hai hàng là bội của <b>${lcm}</b>, bội chung nhỏ nhất. Trừ chúng một lần: <b>count(x) = x // ${a} + x // ${b} − x // ${lcm}</b>.`, `Numbers on both tracks are the multiples of <b>${lcm}</b>, the least common multiple. Subtract them once: <b>count(x) = x // ${a} + x // ${b} − x // ${lcm}</b>.`], { x: top, twins: true, lines: [0, 1, 2, 3] });
    push(2, ["Tìm x nhỏ nhất có đủ n số", "Find the smallest x with n numbers"], n === 1 ? [`Vạch x càng xa thì count(x) không bao giờ giảm. Với n = 1, khoảng tìm chỉ có một số: <b>${low}</b>.`, `As x moves right, count(x) never drops. For n = 1 the range holds a single number: <b>${low}</b>.`] : [`x càng lớn, count(x) <b>không bao giờ giảm</b>, nên tìm nhị phân được. Số đầu tiên là ${low}. Riêng bội của ${low} tới ${top} đã đủ ${n} số, nên tìm từ ${low} đến ${top}.`, `As x grows, count(x) <b>never drops</b>, so binary search works. The first one is ${low}. Multiples of ${low} alone reach ${n} by ${top}, so search from ${low} to ${top}.`], { lo: low, hi: top, lines: [4] });
    for (const [title, text, extra] of search) push(2, title, text, extra);
    push(2, [`lo = hi = ${ans}: dừng`, `lo = hi = ${ans}: stop`], [`Tới ${ans} có đúng ${count(ans)} số, tới ${ans - 1} chỉ có ${count(ans - 1)}. Số đếm vừa tăng ở ${ans}, nên <b>${ans} chính là số kỳ diệu</b>.`, `Up to ${ans} there ${n === 1 ? "is" : "are"} exactly ${count(ans)}, up to ${ans - 1} only ${count(ans - 1)}. The count rose right at ${ans}, so <b>${ans} itself is magical</b>.`], { lo, hi, x: ans, end: true, calc: [{ c: "red", t: `count(${ans}) = ${pa} + ${qa} − ${ra} = <strong>${n}</strong>` }], lines: [5, 9] });

    const end = { rows: 2, list: true, x: ans };
    push(3, [`Đáp án: ${ans % MOD}`, `The answer: ${ans % MOD}`], [`Số kỳ diệu thứ ${n} là <b>${ans}</b>, tìm ra sau ${rounds} lần đếm. Đề yêu cầu lấy dư cho 1 000 000 007${ans < MOD ? ", số này nhỏ hơn nên giữ nguyên" : `, còn <b>${ans % MOD}</b>`}.`, `The ${ord(n)} magical number is <b>${ans}</b>, found with ${num(rounds, "count")}. The problem wants the remainder modulo 1,000,000,007${ans < MOD ? "; this one is smaller, so it stays" : `: <b>${ans % MOD}</b>`}.`], { ...end, lines: [9] });
    push(3, ["Chi phí", "Cost"], ["Mỗi lần đếm chỉ có ba phép chia, và khoảng tìm giảm một nửa sau mỗi lần: <b>O(log(n · min(a, b)))</b>. Với giới hạn lớn nhất, chỉ khoảng 45 lần. Bộ nhớ <b>O(1)</b>.", "Each count is just three divisions, and the range halves every time: <b>O(log(n · min(a, b)))</b>. At the largest limits that is about 45 counts. Memory is <b>O(1)</b>."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Muốn tìm số thứ n mà <b>đếm dễ hơn liệt kê</b>, hãy tìm nhị phân trên giá trị. Khi đếm hai nhóm có phần chung, <b>nhớ trừ phần chung một lần</b>.", "To find the n-th number when <b>counting is easier than listing</b>, binary search on the value. When two groups overlap, <b>subtract the overlap once</b>."], end);
    return { n, a, b, lcm, low, top, list, ans, answer: ans % MOD, steps };
  },

  draw(st, g, { n, a, b, lcm, low, top, list, ans }) {
    const { W } = g;
    if (top > 400) return;
    const wide = W >= 640, side = wide ? 150 : 0, L = side + (wide ? 10 : 6), R = W - side - 18, unit = (R - L) / top, X = (v) => L + v * unit;
    const bw = Math.min(wide ? 46 : 30, unit * low - 3), bh = wide ? 38 : 32, gap = wide ? 76 : 74, Y = (r) => (wide ? 42 : 46) + r * gap;
    const rows = [[a, "g0"], [b, "g1"], [lcm, "g3"]], shown = st.rows || 3, x = st.x;
    rows.forEach(([d, c], r) => {
      if (r >= shown) return;
      const y = Y(r), name = r < 2 ? [`bội của ${d}`, `multiples of ${d}`] : [`cả hai: bội của ${d}`, `both: multiples of ${d}`], name2 = r < 2 ? name : [`cả hai (${d})`, `both (${d})`];
      if (wide) g.text("n" + r, L - 14, y, name2, { a: "end", size: 16, c, bold: true }); else g.text("n" + r, 2, y - 30, name, { a: "start", size: 15, c, bold: true });
      g.line("t" + r, L, y, X(top) + bw / 2, y, { c: "line", w: 2 });
      for (let v = d; v <= top; v += d) {
        const on = x === undefined || v <= x, twin = st.twins && v % lcm === 0 && on;
        g.box(`v${r}-${v}`, X(v), y, bw, bh, { t: String(v), size: Math.min(wide ? 19 : 16, bw * .62), c: on ? c : "line", fill: on ? "tint" : "pane", on: twin, edge: on ? 1.8 : 1 });
      }
      if (x !== undefined && (!st.list)) {
        const cnt = `${r === 2 ? "− " : ""}${x} // ${d} = ${Math.floor(x / d)}`;
        if (wide) g.text("c" + r, X(top) + 34, y, cnt, { a: "start", size: 16, c, bold: true }); else g.text("c" + r, W - 2, y - 30, cnt, { a: "end", size: 15, c, bold: true });
      }
    });
    // The same number on both tracks, tied together.
    if (st.twins) for (let v = lcm; v <= Math.min(x, top); v += lcm) g.line("w" + v, X(v), Y(0) + bh / 2 + 2, X(v), Y(0) + bh / 2 + (wide ? gap - bh - 4 : 6), { c: "g3", w: 3 });
    const base = Y(2) + (wide ? 78 : 64);
    if (st.list) {
      const m = list.length, cw = Math.min(wide ? 64 : 42, (W - 4) / m), x0 = (W - cw * m) / 2;
      g.text("lt", W / 2, Y(2) - 14, ["số kỳ diệu, từ nhỏ tới lớn", "magical numbers, in ascending order"], { size: 15 });
      list.forEach((v, i) => {
        const hit = i === n - 1, c = v % lcm === 0 ? "g3" : v % a === 0 ? "g0" : "g1";
        g.box("m" + v, x0 + (i + .5) * cw, Y(2) + 18, cw - 4, 34, { t: String(v), size: Math.min(18, cw * .5), c: hit ? "red" : c, fill: "tint", on: hit, from: [X(v), Y(v % a === 0 ? 0 : 1)] });
        g.text("r" + v, x0 + (i + .5) * cw, Y(2) + 48, String(i + 1), { size: 14, c: hit ? "red" : "soft", bold: hit });
      });
      return;
    }
    // The line x runs behind the boxes; the painted ones are those it has reached.
    if (x !== undefined) for (let r = 0; r < shown; r++) g.line("x" + r, X(x), Y(r) - bh / 2 - (wide ? 19 : 3), X(x), Y(r) + bh / 2 + (wide ? 19 : 7), { c: "red", w: 3 });
    if (x !== undefined && st.lo === undefined) g.text("xt", Math.max(24, Math.min(W - 24, X(x))), Y(shown - 1) + bh / 2 + (wide ? 32 : 20), `x = ${x}`, { c: "red", size: 15, bold: true });
    if (st.lo !== undefined) {
      const P = X, same = st.lo === st.hi, near = P(st.hi) - P(st.lo) < 76, clip = (v) => Math.max(28, Math.min(W - 28, P(v)));
      g.line("all", P(low), base, P(top), base, { c: "line", w: 6 });
      g.line("seg", P(st.lo), base, P(st.hi) + .1, base, { c: "g2", w: 8, layer: 1 });
      if (st.mid !== undefined) { g.box("mid", P(st.mid), base, 14, 14, { c: "red", fill: "solid", r: 7, layer: 2 }); g.text("midt", clip(st.mid), base - 20, `mid ${st.mid}`, { c: "red", bold: true, size: 15 }); }
      g.box("lo", P(st.lo), base, 8, 22, { c: "g2", fill: "solid", r: 3 });
      g.box("hi", P(st.hi), base, 8, 22, { c: "g2", fill: "solid", r: 3 });
      if (same) g.text("lot", Math.max(44, Math.min(W - 44, P(st.lo))), base + 25, `lo = hi = ${st.lo}`, { c: "g2", bold: true, size: 15 });
      else { g.text("lot", clip(st.lo), base + 25, `lo ${st.lo}`, { c: "g2", bold: true, size: 15 }); g.text("hit", clip(st.hi), base + (near ? 44 : 25), `hi ${st.hi}`, { c: "g2", bold: true, size: 15 }); }
    }
    g.text("floor", 0, base + 48, "");
  },
};
