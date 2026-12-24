const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4064, Longest Subarray Divisible by K with At Most One Negation II. Running remainders sit at the cuts between numbers, flipping a number removes twice its value, and only the first and last cut of each remainder need a look. Viewers play, pause, step or scrub, switch language, change speed and try random numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[6, 5, 2, 8, 6, 5, 1], 6] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[5, 3, 4], 7] },
    neg: { name: ["Có số âm", "With negatives"], input: [[-4, 2, -6, 1], 5] },
  },
  random() {
    const R = (n) => Math.floor(Math.random() * n);
    return [Array.from({ length: 5 + R(3) }, () => 1 + R(9)), 3 + R(4)];
  },
  code: [
    "for i, x in enumerate(nums):",
    ["    p = (p + x) % k                 # số dư dồn", "    p = (p + x) % k                 # running remainder"],
    ["    first[p], last[p] = ...         # chỗ đầu, chỗ cuối", "    first[p], last[p] = ...         # first and last cut"],
    ["best = max(last[v] - first[v])      # không đổi dấu", "best = max(last[v] - first[v])      # no flip"],
    "groups[2 * x % k].append(i)",
    "for c, places in groups.items():",
    "    for v in remainders:",
    "        l, r = first[v], last[(v + c) % k]",
    ["        if some place is in l..r-1:     # có số để đổi", "        if some place is in l..r-1:     # one to flip"],
    "            best = max(best, r - l)",
  ],

  record([nums, k]) {
    const n = nums.length, md = (x) => ((x % k) + k) % k, P = [0], steps = [], first = new Map(), last = new Map(), es = (x) => (x === 1 ? "" : "s");
    nums.forEach((x) => P.push(md(P[P.length - 1] + x)));
    P.forEach((p, i) => { if (!first.has(p)) first.set(p, i); last.set(p, i); });
    const seen = [...first.keys()].sort((a, b) => first.get(a) - first.get(b)), groups = new Map();
    nums.forEach((x, i) => { const c = md(2 * x); if (!groups.has(c)) groups.set(c, []); groups.get(c).push(i); });
    const flat = seen.map((v) => ({ v, w: v, l: first.get(v), r: last.get(v), ok: last.get(v) > first.get(v) })), top = (rows) => rows.reduce((b, x) => x.ok && x.r - x.l > (b ? b.r - b.l : 0) ? x : b, null);
    let best = top(flat) ? top(flat).r - top(flat).l : 0, win = top(flat) ? { ...top(flat), flip: -1 } : null;
    const base = best, rounds = [...groups].map(([c, at]) => {
      const rows = seen.filter((v) => last.has((v + c) % k)).map((v) => { const l = first.get(v), r = last.get((v + c) % k), m = at.find((i) => i >= l && i < r); return { v, w: (v + c) % k, l, r, m, ok: r > l && m !== undefined }; }).filter((x) => x.r > x.l), t = top(rows), was = best;
      if (t && t.r - t.l > best) { best = t.r - t.l; win = { ...t, flip: t.m }; }
      return { c, at, rows, t, best, better: best > was };
    });
    if (n <= 60) { let slow = 0; for (let l = 0; l < n; l++) for (let r = l, s = 0, set = new Set([0]); r < n; r++) { s = md(s + nums[r]); set.add(md(2 * nums[r])); if (set.has(s)) slow = Math.max(slow, r - l + 1); } if (slow !== best) throw new Error("first and last cuts miss a longer stretch"); }
    const answer = best, small = n <= 12 && k <= 12, push = (part, title, text, extra = {}) => { if (small || part !== 2 || steps.length < 8) steps.push({ part, title, text, ...extra }); }, chip = (v) => [{ c: "g2", t: [`Dài nhất: <strong>${v}</strong>`, `Longest: <strong>${v}</strong>`] }];
    const part = win ? nums.slice(win.l, win.r) : [], sum = part.reduce((a, b) => a + b, 0), after = win && win.flip >= 0 ? sum - 2 * nums[win.flip] : sum, look = win ? { win: [win.l, win.r], flip: win.flip } : {};

    push(0, [`Đoạn có tổng chia hết cho ${k}`, `A stretch whose sum ${k} divides`], win ? [`Tìm đoạn liền nhau dài nhất có tổng chia hết cho ${k}, được phép <b>đổi dấu nhiều nhất một số</b> trong đoạn. ${win.flip >= 0 ? `Ở đây đổi ${nums[win.flip]} thành ${-nums[win.flip]}: tổng ${sum} còn ${after}` : `Ở đây không cần đổi: tổng ${sum}`}, chia hết. Dài <b>${answer}</b>.`, `Find the longest stretch whose sum is divisible by ${k}, where <b>at most one number may change sign</b>. ${win.flip >= 0 ? `Here ${nums[win.flip]} becomes ${-nums[win.flip]}: the sum goes from ${sum} to ${after}` : `Here no change is needed: the sum is ${sum}`}, divisible. Length <b>${answer}</b>.`] : [`Tìm đoạn liền nhau dài nhất có tổng chia hết cho ${k}, được phép đổi dấu nhiều nhất một số. Ở đây không có đoạn nào: <b>0</b>.`, `Find the longest stretch whose sum is divisible by ${k}, where at most one number may change sign. Here there is none: <b>0</b>.`], look);
    push(0, ["Không đổi dấu thì sao?", "What without a flip?"], base < answer ? [`Nếu không đổi dấu số nào, đoạn dài nhất chỉ được <b>${base}</b>. Một lần đổi giúp thêm ${answer - base}.`, `Without any flip the longest is only <b>${base}</b>. One flip adds ${answer - base}.`] : [`Ở đây không đổi dấu cũng đã được <b>${base}</b>, đổi thêm không giúp gì.`, `Here no flip already gives <b>${base}</b>, and flipping does not help.`], base ? { win: [top(flat).l, top(flat).r], flip: -1 } : {});
    push(1, ["Thử mọi đoạn, mọi số để đổi?", "Try every stretch and every flip?"], ["Mảng có tới 100.000 số: khoảng <b>5 tỉ</b> đoạn, mỗi đoạn lại có nhiều số để đổi. Quá chậm. Nhưng k chỉ tới 3000.", "The array has up to 100,000 numbers: about <b>5 billion</b> stretches, each with many numbers to flip. Too slow. But k is at most 3000."]);
    push(2, ["Ghi số dư ở mỗi chỗ cắt", "Write a remainder at every cut"], [`Ô nhỏ là tổng từ đầu tới đó, chia ${k} lấy dư. Tổng một đoạn = số dư cuối − số dư đầu. Vậy hai chỗ cắt <b>cùng số dư</b> kẹp một đoạn chia hết.`, `Each small box is the sum so far, modulo ${k}. The sum of a stretch = remainder at its end − remainder at its start. So two cuts with <b>the same remainder</b> hold a divisible stretch.`], { cuts: true, lines: [0, 1, 2] });
    push(2, ["Không đổi dấu: chỗ đầu tới chỗ cuối", "No flip: first cut to last cut"], [`Với mỗi số dư, đoạn dài nhất đi từ <b>chỗ cắt đầu tiên</b> tới <b>chỗ cắt cuối cùng</b> mang số dư đó. Dài nhất: ${base}.`, `For each remainder, the longest stretch goes from the <b>first cut</b> to the <b>last cut</b> that carries it. The longest: ${base}.`], { cuts: true, rows: flat.filter((x) => x.ok), kind: "flat", calc: chip(base), lines: [3] });
    push(2, ["Ý chính: đổi dấu x là bớt đi 2x", "Key idea: flipping x removes 2x"], [`Đổi dấu x làm tổng giảm 2x. Vậy cần: số dư cuối − số dư đầu = <b>c</b>, với c = 2x chia ${k} lấy dư, và số x đó <b>phải nằm trong đoạn</b>. Các số cùng c gộp thành một nhóm.`, `Flipping x lowers the sum by 2x. So we need: end remainder − start remainder = <b>c</b>, where c = 2x modulo ${k}, and that x <b>must be inside</b>. Numbers with the same c form a group.`], { cuts: true, group: true, lines: [4] });
    push(2, ["Vẫn chỉ cần chỗ đầu và chỗ cuối", "First and last cuts are still enough"], ["Nới đoạn rộng ra thì vừa dài hơn, vừa <b>dễ chứa số cần đổi</b> hơn. Nên với mỗi số dư v chỉ thử một đoạn: từ chỗ đầu của v tới chỗ cuối của v + c.", "A wider stretch is longer and also <b>more likely to hold a number to flip</b>. So for each remainder v try one stretch: from the first cut of v to the last cut of v + c."], { cuts: true, group: true, lines: [5, 6, 7] });
    if (small) for (const e of rounds) {
      const names = e.at.map((i) => nums[i]).join(", "), fail = e.rows.filter((x) => !x.ok).sort((a, b) => b.r - b.l - a.r + a.l)[0], lose = fail && (!e.t || fail.r - fail.l > e.t.r - e.t.l);
      push(2, [`Nhóm c = ${e.c}: số ${names}`, `Group c = ${e.c}: number${es(e.at.length)} ${names}`], [`${e.t ? `Dài nhất có số để đổi: <b>${e.t.r - e.t.l}</b>, từ số dư ${e.t.v} tới ${e.t.w}.` : "Không đoạn nào dùng được."}${lose ? ` Đoạn dài ${fail.r - fail.l} (nét đứt) bị loại vì <b>không chứa số nào của nhóm</b>.` : ""}${e.better ? ` Kỷ lục mới: ${e.best}.` : ""}`, `${e.t ? `The longest with a number to flip: <b>${e.t.r - e.t.l}</b>, from remainder ${e.t.v} to ${e.t.w}.` : "No stretch works."}${lose ? ` The one of length ${fail.r - fail.l} (dashed) is out: it <b>holds no number of the group</b>.` : ""}${e.better ? ` A new best: ${e.best}.` : ""}`], { cuts: true, rows: e.rows, kind: "flip", c: e.c, mine: e.at, best: e.t && [e.t.l, e.t.r], calc: chip(e.best), lines: e.better ? [5, 6, 7, 8, 9] : [5, 6, 7, 8] });
    }
    push(3, [`Dài nhất: ${answer}`, `Longest: ${answer}`], win ? [win.flip >= 0 ? `Đổi dấu ${nums[win.flip]}, tổng thành ${after}, chia hết cho ${k}. Dài <b>${answer}</b>.` : `Tổng ${sum} chia hết cho ${k} mà không cần đổi dấu. Dài <b>${answer}</b>.`, win.flip >= 0 ? `Flip ${nums[win.flip]}, the sum becomes ${after}, divisible by ${k}. Length <b>${answer}</b>.` : `The sum ${sum} is divisible by ${k} without a flip. Length <b>${answer}</b>.`] : ["Không có đoạn nào, trả về <b>0</b>.", "There is no such stretch, so return <b>0</b>."], { ...look, cuts: true });
    push(3, ["Chi phí", "Cost"], ["Có nhiều nhất k nhóm, mỗi nhóm thử k số dư: <b>O(n + k²)</b> thời gian, khoảng 9 triệu phép thử. Bộ nhớ O(n + k).", "At most k groups, each trying k remainders: <b>O(n + k²)</b> time, about 9 million checks. O(n + k) memory."], { ...look, cuts: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Tổng đoạn chia hết cho k thì nghĩ tới <b>số dư dồn</b>. Khi đoạn rộng hơn luôn tốt hơn, mỗi số dư chỉ cần nhớ <b>chỗ đầu tiên và chỗ cuối cùng</b>.", "For stretches divisible by k, think of <b>running remainders</b>. When wider is always better, each remainder only needs its <b>first and last place</b>."], { ...look, cuts: true });
    return { nums, n, k, P, groupOf: nums.map((x) => [...groups.keys()].indexOf(md(2 * x))), cs: nums.map((x) => md(2 * x)), answer, steps, most: small ? Math.max(1, ...steps.map((s) => s.rows?.length || 0)) : 1 };
  },

  draw(st, g, { nums, n, P, groupOf, cs, most }) {
    const { W } = g, side = W >= 640, lab = side ? 100 : 52, c = Math.min(side ? 84 : 46, (W - lab - 30) / n), x0 = (W - lab - 30 - n * c) / 2 + lab, X = (i) => x0 + (i + .5) * c, C = (i) => x0 + i * c, y0 = 26, h = side ? 40 : 34, hue = (i) => "g" + groupOf[i] % 5;
    if (st.win) g.box("win", (C(st.win[0]) + C(st.win[1])) / 2, y0, (st.win[1] - st.win[0]) * c, h + 10, { layer: 0, c: "g2", fill: "none", edge: 2.5, r: 9 });
    nums.forEach((v, i) => {
      const mine = st.mine?.includes(i), flip = st.flip === i, out = st.win && (i < st.win[0] || i >= st.win[1]);
      g.box("n" + i, X(i), y0, c - 10, h - 4, { t: flip ? -v : v, size: Math.min(19, c * .42), c: flip ? "red" : st.group || mine ? hue(i) : "line", fill: flip || mine ? "solid" : st.group ? "tint" : "pane", on: flip, dim: out && .4 });
      if (st.group) g.text("g" + i, X(i), y0 + h / 2 + 70, `c ${cs[i]}`, { size: side ? 15 : 13, bold: true, c: hue(i) });
    });
    const y1 = y0 + h / 2 + 28;
    if (st.cuts) {
      g.text("pl", x0 - 18, y1, ["số dư", "mod k"], { a: "end", size: side ? 14 : 13 });
      P.forEach((p, i) => { const use = st.win?.includes(i), row = st.rows?.some((r) => r.l === i || r.r === i); g.line("t" + i, C(i), y0 + h / 2 - 4, C(i), y1 - 11, { c: "line", w: 1.5 }); g.box("p" + i, C(i), y1, 23, 23, { t: p, size: 14, c: use ? "g2" : row ? "ink" : "soft", fill: use ? "solid" : "pane", bold: row, r: 12 }); });
    }
    const y2 = y1 + 36, rh = 24;
    (st.rows || []).forEach((r, q) => {
      const y = y2 + q * rh, top = st.kind === "flat" ? r.r - r.l === Math.max(...st.rows.map((z) => z.r - z.l)) : st.best && r.ok && r.r - r.l === st.best[1] - st.best[0];
      g.text("rl" + q, x0 - 18, y, st.kind === "flat" ? `${r.v} … ${r.v}` : `${r.v} → ${r.w}`, { a: "end", size: 14, bold: top, c: top ? "g2" : "ink" });
      g.box(`r${st.kind}${r.v}`, (C(r.l) + C(r.r)) / 2, y, (r.r - r.l) * c - 4, 17, { c: r.ok ? "g2" : "red", fill: top ? "solid" : r.ok ? "tint" : "none", dash: !r.ok, r: 5 });
      g.text(`len${q}`, C(r.r) + 5, y, r.r - r.l, { a: "start", size: 14, bold: top, c: r.ok ? "g2" : "red" });
      if (r.ok && r.m !== undefined) g.box("k" + q, X(r.m), y, 9, 9, { c: "g1", fill: "solid", r: 5, layer: 2 });
    });
    const y3 = y2 + Math.max(most, 2) * rh + 4;
    if (st.kind === "flip") g.text("leg", W / 2, y3, ["chấm cam: số được đổi dấu, nét đứt: không có số nào", "orange dot: the one to flip, dashed: none inside"], { size: side ? 14 : 12 });
    g.text("floor", 0, y3 + 2, "");
  },
};
