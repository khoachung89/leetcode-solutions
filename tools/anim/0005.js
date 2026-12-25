const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 5, Longest Palindromic Substring. From every centre, a letter or the gap between two letters, two pointers open outwards while arcs join the matching pairs, and a small chart records how far each centre got. Viewers play, pause, step or scrub, switch language, change speed and try random strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["babad"] },
    even: { name: ["Độ dài chẵn", "Even length"], input: ["xabbay"] },
    trick: { name: ["Chuỗi dài hơn", "A longer string"], input: ["abacdgdcaxb"] },
  },
  random() {
    const bag = "abc".slice(0, 2 + Math.floor(Math.random() * 2));
    return [Array.from({ length: 4 + Math.floor(Math.random() * 4) }, () => bag[Math.floor(Math.random() * bag.length)]).join("")];
  },
  code: [
    "start, length = 0, 0",
    "def expand(lo, hi):",
    "    while lo >= 0 and hi < n and s[lo] == s[hi]:",
    "        lo -= 1; hi += 1",
    "    if hi - lo - 1 > length:",
    "        start, length = lo + 1, hi - lo - 1",
    "for c in range(n):",
    ["    expand(c, c)      # tâm là một chữ", "    expand(c, c)      # centre on a letter"],
    ["    expand(c, c + 1)  # tâm là khe giữa", "    expand(c, c + 1)  # centre on a gap"],
    "return s[start:start + length]",
  ],

  record([s]) {
    const n = s.length, steps = [], sizes = Array(2 * n - 1).fill(null);
    let best = [0, 0];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, best: [...best], sizes: [...sizes], arcs: [], ...extra });
    // Check every substring directly: the introduction uses it, and it verifies the recorded run.
    let top = [0, 0];
    for (let len = n; len && !top[1]; len--) for (let i = 0; i + len <= n; i++) { const p = s.slice(i, i + len); if (p === [...p].reverse().join("")) { top = [i, len]; break; } }
    const word = s.slice(top[0], top[0] + top[1]), pairs = (a, len) => Array.from({ length: Math.floor(len / 2) }, (_, k) => [a + k, a + len - 1 - k]);
    const answer = { best: top, arcs: pairs(...top), result: true };

    push(0, ["Tìm đoạn đọc xuôi ngược như nhau", "Find a stretch that mirrors itself"], [`Trong “${s}”, tìm đoạn <b>liền nhau</b> dài nhất mà đọc xuôi hay đọc ngược đều giống nhau (palindrome).`, `In “${s}”, find the longest <b>unbroken</b> stretch that reads the same forwards and backwards: a palindrome.`]);
    push(0, [`Đáp án ở đây: “${word}”`, `The answer here: “${word}”`], top[1] > 1 ? [`Dài <b>${top[1]}</b>. Các chữ đối xứng từng cặp qua <b>chính giữa</b>. Nếu có nhiều đoạn dài bằng nhau thì trả về đoạn nào cũng được.`, `Its length is <b>${top[1]}</b>. The letters pair up around the <b>middle</b>. If several are equally long, any of them will do.`] : ["Không có đoạn nào từ 2 chữ trở lên đối xứng, nên một chữ bất kỳ là đáp án.", "No stretch of 2 or more letters mirrors itself, so any single letter is an answer."], answer);

    const all = n * (n + 1) / 2, reads = n * (n + 1) * (n + 2) / 6;
    push(1, ["Cách dễ nghĩ: thử mọi đoạn", "The obvious way: try every stretch"], [`Mỗi ô là một đoạn: dòng là chữ đầu, cột là chữ cuối. Có <b>${all}</b> đoạn, đọc hết là ${reads} chữ. Với chuỗi 1000 chữ, con số đó là hơn <b>167 triệu</b>.`, `Each cell is one stretch: its row is the first letter, its column the last. That is <b>${all}</b> in all, ${reads} letters to read. For 1000 letters it is over <b>167 million</b>.`], { grid: true });
    const mid = n - 1, lo0 = mid >> 1, hi0 = lo0 + (mid & 1), nest = [];
    for (let a = lo0, b = hi0; a >= 0 && b < n; a--, b++) nest.push([a, b]);
    push(1, ["Các đoạn lồng vào nhau", "The stretches are nested"], nest.length > 1 ? [`${nest.length} đoạn này có chung một tâm. Đoạn trong mà không đối xứng thì các đoạn ngoài cũng hỏng. Cách trên lại <b>kiểm tra từng đoạn từ đầu</b>.`, `These ${nest.length} stretches share one centre. If an inner one is not a mirror, none of the outer ones is. Yet the method above <b>checks each from scratch</b>.`] : ["Chuỗi này quá ngắn để thấy. Ở chuỗi dài, nhiều đoạn chung một tâm, và cách trên kiểm tra từng đoạn lại từ đầu.", "This string is too short to show it. In a long one, many stretches share one centre, and the method above checks each from scratch."], { nest });

    push(2, ["Đi từ tâm mở ra", "Open out from the centre"], [`Thử từng <b>tâm</b> thay vì từng đoạn. Tâm là một chữ (độ dài lẻ) hoặc <b>khe giữa hai chữ</b> (độ dài chẵn). ${n > 1 ? `${n} chữ và ${n - 1} khe` : "Ở đây chỉ có 1 chữ"}: ${2 * n - 1} tâm.`, `Try each <b>centre</b> instead of each stretch. A centre is a letter (odd length) or the <b>gap between two letters</b> (even length). ${n > 1 ? `${n} letters and ${n - 1} gap${n > 2 ? "s" : ""}` : "Just 1 letter here"}: ${2 * n - 1} centre${n > 1 ? "s" : ""}.`], { centres: true, lines: [0, 6, 7, 8] });
    const where = (k) => k & 1 ? [`khe ${k >> 1}|${(k >> 1) + 1}`, `gap ${k >> 1}|${(k >> 1) + 1}`] : [`chữ “${s[k >> 1]}” ở ${k >> 1}`, `“${s[k >> 1]}” at ${k >> 1}`];
    const lift = (x) => x[0].toUpperCase() + x.slice(1);
    // Centres that do not open at all are shown together.
    let dull = [];
    const flush = () => {
      if (!dull.length) return;
      const a = dull[0], z = dull[dull.length - 1], w = where(a), first = !steps.some((x) => x.quick), extra = { quick: [a, z], lines: [2, 4, ...(a === 0 ? [5] : []), 6, 7, 8] };
      const lead = first && a === 0 ? [`Có ngay kỷ lục dài 1: “${s[0]}”. `, `We already have a best of length 1: “${s[0]}”. `] : ["", ""];
      if (a === z) {
        const lo = (a >> 1) - (a & 1 ? 0 : 1), hi = (a >> 1) + 1, edge = lo < 0 || hi >= n;
        push(2, [`${lift(w[0])}: không mở được`, `${lift(w[1])}: cannot open`], [lead[0] + (edge ? "Một bên đã là mép chuỗi." : `Hai bên là “${s[lo]}” và “${s[hi]}”, <b>khác nhau</b>. Dừng ngay.`), lead[1] + (edge ? "One side is already the end of the string." : `The two sides are “${s[lo]}” and “${s[hi]}”, which <b>differ</b>. Stop at once.`)], extra);
      } else push(2, [`${dull.length} tâm liền không mở được`, `${dull.length} centres in a row cannot open`], [`${lead[0]}Xem nhanh: từ ${w[0]} tới ${where(z)[0]}, hai bên khác nhau hoặc đã chạm mép chuỗi.`, `${lead[1]}Fast forward: from ${w[1]} to ${where(z)[1]}, the two sides differ or the string ends.`], extra);
      dull = [];
    };
    for (let k = 0; k < 2 * n - 1; k++) {
      let lo = k >> 1, hi = lo + (k & 1);
      const odd = !(k & 1), fits = () => lo >= 0 && hi < n && s[lo] === s[hi], w = where(k), arcs = [], line = odd ? 7 : 8;
      const grows = odd ? lo > 0 && hi + 1 < n && s[lo - 1] === s[hi + 1] : fits();
      if (!grows) {
        const size = odd ? 1 : 0;
        if (size > best[1]) best = [lo, size];
        sizes[k] = size; dull.push(k);
        continue;
      }
      flush();
      if (odd) { push(2, [`Tâm: ${w[0]}`, `Centre: ${w[1]}`], ["Một chữ thì luôn đối xứng. lo và hi cùng đứng ở đây, rồi mỗi con trỏ đi về một phía.", "One letter always mirrors itself. lo and hi both stand here, then each moves its own way."], { lo, hi, mid: k, lines: [6, line, 1] }); lo--; hi++; }
      let count = 0;
      while (fits()) {
        const from = arcs.length;
        // After two pairs shown one by one, the rest open in a single step.
        do { arcs.push([lo, hi]); lo--; hi++; } while (count >= 2 && fits());
        count++;
        const more = arcs.length - from, [a, b] = arcs[arcs.length - 1], open = [a, b];
        push(2, more > 1 ? [`Mở tiếp ${more} cặp`, `Open ${more} more pairs`] : !odd && from === 0 ? [`Tâm: ${w[0]}, có đôi “${s[a]}${s[b]}”`, `Centre: ${w[1]}, a pair “${s[a]}${s[b]}”`] : [`“${s[a]}” khớp “${s[b]}”: mở rộng`, `“${s[a]}” matches “${s[b]}”: open wider`],
          [`s[${a}] = s[${b}], bên trong đã đối xứng, nên “<b>${s.slice(a, b + 1)}</b>” cũng đối xứng. Chỉ phải so <b>${more > 1 ? more + " cặp" : "một cặp"}</b>.`, `s[${a}] = s[${b}] and the inside already mirrors, so “<b>${s.slice(a, b + 1)}</b>” mirrors too. That took just <b>${more > 1 ? more + " comparisons" : "one comparison"}</b>.`], { lo: a, hi: b, arcs: [...arcs], mid: k, open, lines: !odd && from === 0 ? [8, 1, 2, 3] : [2, 3] });
      }
      const len = hi - lo - 1, up = len > best[1], was = best[1], edge = lo < 0 || hi >= n;
      sizes[k] = len;
      if (up) best = [lo + 1, len];
      push(2, edge ? ["Chạm mép chuỗi: dừng", "The string ends: stop"] : [`“${s[lo]}” khác “${s[hi]}”: dừng`, `“${s[lo]}” differs from “${s[hi]}”: stop`], [
        `Tâm này cho “${s.slice(lo + 1, hi)}”, dài ${len}. ` + (up ? `Hơn ${was}, nên là <b>kỷ lục mới</b>.` : `Không hơn kỷ lục ${was}.`),
        `This centre gives “${s.slice(lo + 1, hi)}”, length ${len}. ` + (up ? `More than ${was}, so it is the <b>new best</b>.` : `Not more than the best, ${was}.`)], { lo, hi, arcs: [...arcs], mid: k, open: [lo + 1, hi - 1], miss: !edge, lines: up ? [2, 4, 5] : [2, 4] });
    }
    flush();
    if (best[1] !== top[1]) throw new Error("recorded run differs from checking every substring");
    const end = { arcs: pairs(...best), result: true }, out = s.slice(best[0], best[0] + best[1]);
    push(3, [`Đáp án: “${out}”`, `Answer: “${out}”`], [`Đã thử ${2 * n - 1} tâm. Đoạn dài nhất bắt đầu ở ${best[0]}, dài <b>${best[1]}</b>.`, `${2 * n - 1} centre${n > 1 ? "s" : ""} tried. The longest stretch starts at ${best[0]} and has length <b>${best[1]}</b>.`], { ...end, lines: [9] });
    push(3, ["Chi phí", "Cost"], ["Mỗi tâm mở ra tối đa O(n) bước: thời gian <b>O(n²)</b>, bộ nhớ thêm O(1). Chuỗi 1000 chữ giống hệt nhau chỉ mất khoảng nửa triệu phép so, thay vì hơn 167 triệu.", "Each centre opens at most O(n) steps: <b>O(n²)</b> time, O(1) extra memory. For 1000 equal letters that is about half a million comparisons, not over 167 million."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Palindrome đối xứng qua tâm, nên hãy <b>đi từ tâm ra ngoài</b>. Nhớ thử cả <b>khe giữa hai chữ</b>, nếu không sẽ sót những đoạn dài chẵn như “bb”.", "A palindrome mirrors around its centre, so <b>grow it from the middle</b>. Also try the <b>gaps between letters</b>, or you miss even lengths such as “bb”."], end);
    return { s, n, answer: out, steps };
  },

  draw(st, g, { s, n }) {
    const { W } = g, cw = Math.min(84, (W - 4) / (n + 1.1)), x0 = (W - cw * n) / 2, h = Math.min(52, cw * 1.05), y = 92, X = (i) => x0 + (i + .5) * cw, bottom = y + h / 2;
    const open = st.open || (st.result && st.best[1] ? [st.best[0], st.best[0] + st.best[1] - 1] : st.lo !== undefined ? [st.lo, st.hi] : null), tone = st.result ? "g2" : "g0";
    [...s].forEach((ch, i) => {
      const in_ = open && i >= open[0] && i <= open[1], bad = st.miss && (i === st.lo || i === st.hi);
      g.box("c" + i, X(i), y, cw - Math.min(10, cw * .2), h, { t: ch, size: Math.min(26, cw * .52), c: bad ? "red" : in_ ? tone : "line", fill: in_ ? "tint" : bad ? "tint" : "pane", on: bad || in_ && (i === st.lo || i === st.hi), dim: open && !in_ && !bad ? .55 : false });
      g.text("i" + i, X(i), bottom + 13, String(i), { size: 13 });
    });
    st.arcs.forEach(([a, b]) => g.line(`a${a}-${b}`, X(a), y - h / 2 - 3, X(b), y - h / 2 - 3, { c: tone, w: 2.5, bend: Math.min(33, 8 + (b - a) * 6) }));
    if (st.miss) g.text("ne", (X(st.lo) + X(st.hi)) / 2, 13, `${s[st.lo]} ≠ ${s[st.hi]}`, { c: "red", bold: true, size: 16 });
    if (st.grid) {
      const rh = Math.min(26, 170 / n), gy = bottom + 48;
      g.text("gt", W / 2, bottom + 32, ["dòng: chữ đầu, cột: chữ cuối", "row: first letter, column: last letter"], { size: 14 });
      for (let i = 0; i < n; i++) for (let j = i; j < n; j++) g.box(`g${i}-${j}`, X(j), gy + (i + .5) * rh, cw - 5, rh - 4, { c: "g1", fill: "tint", r: 3 });
      return;
    }
    if (st.nest) {
      st.nest.forEach(([a, b], k) => { const yy = bottom + 40 + k * 24; g.box("n" + k, (X(a) + X(b)) / 2, yy, (b - a + 1) * cw - 8, 16, { c: "g1", fill: k ? "tint" : "solid", r: 5 }); });
      const [a, b] = st.nest[0]; g.line("axis", (X(a) + X(b)) / 2, bottom + 26, (X(a) + X(b)) / 2, bottom + 40 + st.nest.length * 24, { c: "red", dash: true, layer: 2 });
      g.text("ax", (X(a) + X(b)) / 2, bottom + 54 + st.nest.length * 24, ["cùng một tâm", "one shared centre"], { c: "red", bold: true, size: 14 });
      return;
    }
    if (st.part < 2) return;
    if (st.lo !== undefined) {
      if (st.lo === st.hi) g.tag("lo", X(st.lo), bottom + 24, bottom + 46, "lo = hi", "red");
      else for (const [k, v] of [["lo", st.lo], ["hi", st.hi]]) g.tag(k, X(v), bottom + 24, bottom + 46, k, "red");
    }
    // One column per centre: how long its palindrome is. Letters are round, gaps are thin.
    const base = bottom + 142, unit = Math.min(13, 62 / Math.max(...st.sizes.map((v) => v || 0), st.best[1], 4)), C = (k) => (X(k >> 1) + X((k >> 1) + (k & 1))) / 2;
    g.line("base", X(0) - cw / 2, base, X(n - 1) + cw / 2, base, { c: "line" });
    st.sizes.forEach((v, k) => {
      const now = st.mid === k || st.quick && k >= st.quick[0] && k <= st.quick[1], win = v && 2 * st.best[0] + st.best[1] - 1 === k, c = now ? "red" : win ? "g2" : v === null ? "line" : "g3", bw = Math.min(16, cw * .36);
      if (v) { g.box("v" + k, C(k), base - v * unit / 2 - 1, bw, v * unit, { c: win ? "g2" : "g3", fill: "solid", r: 3 }); if (v > 1 || win) g.text("vt" + k, C(k), base - v * unit - 11, String(v), { c: win ? "g2" : "g3", bold: win, size: 14 }); }
      g.box("m" + k, C(k), base + 14, k & 1 ? 5 : 13, 13, { r: k & 1 ? 2 : 7, c, fill: now || v !== null || st.centres ? "solid" : "pane", on: now, layer: 2, ...(st.centres ? { c: k & 1 ? "g1" : "g0" } : {}) });
    });
    g.text("cap", W / 2, base + 38, st.centres ? ["tròn: tâm là chữ, vạch: tâm là khe", "round: letter centres, bar: gap centres"] : ["độ dài tìm được từ mỗi tâm", "length found from each centre"], { size: 14 });
  },
};
