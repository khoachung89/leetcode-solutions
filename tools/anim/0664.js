const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 664, Strange Printer. Every turn of the printer is a coloured strip, later strips cover earlier ones, and an interval table finds which equal letters can share one strip. Viewers play, pause, step or scrub, switch language, change speed and try random strings. It reads like an interval dynamic programming visualizer.",
  limit: 60,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["aabacbba"] },
    abab: { name: ["ababa", "ababa"], input: ["ababa"] },
    none: { name: ["Không tiết kiệm được", "Nothing to save"], input: ["abcd"] },
  },
  random() { return [Array.from({ length: 4 + Math.floor(Math.random() * 4) }, () => "abc"[Math.floor(Math.random() * 3)]).join("")]; },
  code: [
    ["t = collapse_runs(s)    # aabb thành ab", "t = collapse_runs(s)    # aabb becomes ab"],
    "for i in range(n - 1, -1, -1):",
    "    dp[i][i] = 1",
    "    for j in range(i + 1, n):",
    ["        best = dp[i][j - 1] + 1    # t[j] một lượt riêng", "        best = dp[i][j - 1] + 1    # t[j] has its own turn"],
    "        for k in range(i, j):",
    ["            if t[k] == t[j]:    # đi chung lượt với t[k]", "            if t[k] == t[j]:    # share the turn of t[k]"],
    "                inner = dp[k + 1][j - 1] if k + 1 < j else 0",
    "                best = min(best, dp[i][k] + inner)",
    "        dp[i][j] = best",
    "return dp[0][n - 1]",
  ],

  record([s]) {
    const steps = [], from = [], to = [];
    let t = "";
    [...s].forEach((c, i) => { if (c !== t[t.length - 1]) { t += c; from.push(i); } to[t.length - 1] = i; });
    const n = t.length, dp = t.split("").map(() => Array(n).fill(0)), pick = t.split("").map(() => Array(n).fill(-1));
    for (let i = n - 1; i >= 0; i--) {
      dp[i][i] = 1;
      for (let j = i + 1; j < n; j++) {
        dp[i][j] = dp[i][j - 1] + 1;
        for (let k = i; k < j; k++) if (t[k] === t[j]) { const v = dp[i][k] + (k + 1 < j ? dp[k + 1][j - 1] : 0); if (v < dp[i][j]) { dp[i][j] = v; pick[i][j] = k; } }
      }
    }
    // The turns behind a table cell, in printing order.
    const plan = (i, j) => {
      if (i > j) return [];
      if (i === j) return [{ l: i, r: i, c: t[i] }];
      const k = pick[i][j];
      if (k < 0) return [...plan(i, j - 1), { l: j, r: j, c: t[j] }];
      const a = plan(i, k), x = a.map((p) => p.l <= k && k <= p.r).lastIndexOf(true);
      a[x] = { ...a[x], r: j };
      return [...a, ...plan(k + 1, j - 1)];
    };
    const answer = dp[0][n - 1], whole = plan(0, n - 1), out = Array(n).fill("");
    for (const p of whole) for (let x = p.l; x <= p.r; x++) out[x] = p.c;
    if (out.join("") !== t || whole.length !== answer) throw new Error("the recorded turns do not print the string");
    const wide = whole.map((p) => ({ l: from[p.l], r: to[p.r], c: p.c })), turns = (v) => `${v} turn${v === 1 ? "" : "s"}`;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });
    const show = s.length > 14 ? s.slice(0, 13) + "…" : s;

    push(0, ["Chiếc máy in kỳ lạ", "A strange printer"], [`Mỗi lượt máy chỉ in được <b>một chữ</b>, lặp lại trên một đoạn liền nhau tùy ý. Cần in ra <b>${show}</b> với ít lượt nhất.`, `In one turn the printer prints <b>a single letter</b>, repeated over any stretch we like. We want <b>${show}</b> in as few turns as possible.`], { str: s });
    push(0, ["Lượt sau được in đè lượt trước", "A later turn may cover an earlier one"], [`Đây là một cách in với <b>${answer}</b> lượt. Chữ mờ là chữ đã bị in đè. Nhìn từ trên xuống, chữ còn lại ở mỗi cột chính là kết quả.`, `Here is a way with <b>${turns(answer)}</b>. Faded letters were printed over later. The letter that survives in each column is the result.`], { str: s, bars: wide });
    const naive = [...t].map((c, x) => ({ l: from[x], r: to[x], c }));
    push(1, ["In lần lượt từ trái sang?", "Print from left to right?"], n > answer ? [`Mỗi đoạn chữ giống nhau một lượt: tốn <b>${n}</b> lượt. Quá nhiều, vì ${answer} lượt là đủ khi biết in đè.`, `One turn for each run of equal letters costs <b>${turns(n)}</b>. Too many: ${answer} ${answer === 1 ? "is" : "are"} enough when we print over.`] : [`Mỗi đoạn chữ giống nhau một lượt: tốn <b>${n}</b> lượt. Ở đây không có chữ nào lặp lại để dùng chung, nhưng chuỗi khác thì cách này <b>phí lượt</b>.`, `One turn for each run of equal letters costs <b>${turns(n)}</b>. No letter comes back here, so nothing can be shared, but on other strings this <b>wastes turns</b>.`], { str: s, bars: naive });
    push(1, ["Hay mỗi chữ khác nhau một lượt?", "Or one turn per distinct letter?"], ["Thử <b>abab</b> với 2 lượt: a in từ cột 1 đến 3, rồi b từ cột 2 đến 4. Cột 3 bị b đè mất, <b>sai</b>. Thực ra cần 3 lượt.", "Try <b>abab</b> in 2 turns: a over columns 1 to 3, then b over 2 to 4. Column 3 is lost under b, <b>wrong</b>. It really takes 3 turns."], { str: "abab", bars: [{ l: 0, r: 2, c: "a" }, { l: 1, r: 3, c: "b" }], bad: 2 });
    push(2, ["Gộp các chữ liền nhau giống nhau", "Merge equal neighbours"], [n < s.length ? `Chúng luôn được in chung một lượt, nên chỉ cần giữ một chữ: <b>${n > 14 ? t.slice(0, 13) + "…" : t}</b>.` : "Chúng luôn được in chung một lượt. Chuỗi này không có hai chữ liền nhau giống nhau nên giữ nguyên.", n < s.length ? `They are always printed together, so keep one of each: <b>${n > 14 ? t.slice(0, 13) + "…" : t}</b>.` : "They are always printed together. This string has no equal neighbours, so it stays as it is."], { str: t, table: true, row: n, lines: [0] });
    push(2, ["Hỏi về chữ cuối cùng", "Ask about the last letter"], ["Nó hoặc tốn <b>một lượt riêng</b>, hoặc <b>đi chung lượt</b> với một chữ giống nó. Như <b>abca</b>: a cuối đi chung với a đầu, còn bc ở giữa in đè lên sau.", "It either takes <b>its own turn</b>, or <b>shares the turn</b> of an equal letter. As in <b>abca</b>: the last a shares with the first, and bc is printed on top in between."], { str: "abca", bars: [{ l: 0, r: 3, c: "a" }, { l: 1, r: 1, c: "b" }, { l: 2, r: 2, c: "c" }], lines: [4, 5, 6] });
    push(2, ["Bảng dp[i][j]", "The table dp[i][j]"], [`dp[i][j] là số lượt ít nhất để in đoạn từ i đến j. Một chữ thì cần <b>1</b> lượt.${n > 1 ? " Điền từ hàng dưới lên để đoạn ngắn có trước." : ""}`, `dp[i][j] is the fewest turns for the stretch from i to j. A single letter takes <b>1</b> turn.${n > 1 ? " Fill the rows from the bottom up, so shorter stretches come first." : ""}`], { str: t, table: true, row: n, diag: true, lines: [1, 2] });
    for (let i = n - 2; i >= 0; i--) for (let j = i + 1; j < n; j++) {
      const own = dp[i][j - 1] + 1, k = pick[i][j], v = dp[i][j], same = [];
      for (let x = i; x < j; x++) if (t[x] === t[j]) same.push([x, dp[i][x] + (x + 1 < j ? dp[x + 1][j - 1] : 0)]);
      const x = k >= 0 ? k : same.length ? same.reduce((a, b) => b[1] < a[1] ? b : a)[0] : -1, ride = same.find((q) => q[0] === x)?.[1];
      const calc = [{ c: k < 0 ? "red" : "soft", t: [`Riêng: ${own - 1} + 1 = <strong>${own}</strong>`, `Own: ${own - 1} + 1 = <strong>${own}</strong>`] }];
      if (x >= 0) calc.push({ c: k < 0 ? "soft" : "red", t: [`Chung k = ${x}: ${dp[i][x]} + ${ride - dp[i][x]} = <strong>${ride}</strong>`, `Share k = ${x}: ${dp[i][x]} + ${ride - dp[i][x]} = <strong>${ride}</strong>`] });
      const g = t.slice(i, j + 1), G = g.length > 14 ? g.slice(0, 13) + "…" : g, mid = t.slice(x + 1, j), M = mid.length > 10 ? mid.slice(0, 9) + "…" : mid;
      push(2, [`Đoạn ${G}: ${v} lượt`, `Stretch ${G}: ${turns(v)}`], x < 0 ? [`Trước đó trong đoạn không có chữ <b>${t[j]}</b> nào, nên ${t[j]} phải có lượt riêng.`, `No earlier <b>${t[j]}</b> in this stretch, so ${t[j]} needs a turn of its own.`]
        : k >= 0 ? [`Kéo dài lượt in <b>${t[j]}</b> ở vị trí ${x} tới tận ${j}, rồi in <b>${M}</b> đè lên giữa. Chữ cuối được <b>miễn phí</b>.`, `Stretch the turn that prints <b>${t[j]}</b> at ${x} all the way to ${j}, then print <b>${M}</b> on top in between. The last letter is <b>free</b>.`]
        : [`Có chữ ${t[j]} ở vị trí ${x}, nhưng đi chung <b>không rẻ hơn</b>, nên cứ dùng lượt riêng.`, `There is a ${t[j]} at ${x}, but sharing its turn is <b>no cheaper</b>, so use an own turn.`],
      { str: t, table: true, row: i, col: j, k: k >= 0 ? k : -1, diag: true, calc, lines: k >= 0 ? [3, 5, 6, 7, 8, 9] : x >= 0 ? [3, 4, 5, 6, 7, 8, 9] : [3, 4, 5, 9] });
    }
    const end = { str: t, table: true, row: 0, col: n - 1, diag: true, k: -1, final: true };
    push(3, [`Kết quả: ${answer} lượt`, `Result: ${turns(answer)}`], [`dp[0][${n - 1}] = <b>${answer}</b>.${answer < n ? ` Nhờ dùng chung lượt, bớt được ${n - answer} lượt so với in từng đoạn.` : " Không có lượt nào dùng chung được."}`, `dp[0][${n - 1}] = <b>${answer}</b>.${answer < n ? ` Sharing saved ${turns(n - answer)} compared with one turn per run.` : " No turn could be shared."}`], { ...end, lines: [10] });
    push(3, ["Chi phí", "Cost"], ["Có khoảng n²/2 đoạn, mỗi đoạn thử mọi vị trí k: thời gian <b>O(n³)</b>, bộ nhớ <b>O(n²)</b>.", "There are about n²/2 stretches, and each tries every position k: <b>O(n³)</b> time and <b>O(n²)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi thao tác được phép <b>đè lên nhau</b>, hãy nghĩ theo <b>đoạn</b>: chữ cuối ghép với chữ nào thì phần giữa tách ra thành bài toán riêng.", "When actions may <b>cover each other</b>, think in <b>intervals</b>: once the last letter is paired, the part in between is a separate problem."], end);
    return { s, t, n, dp, plan, answer, steps };
  },

  draw(st, g, { s, t, n, dp, plan, answer }) {
    const { W } = g, side = W > 700, S = st.str, len = S.length, hues = [...new Set(s + "abcd")], hue = (c) => "g" + hues.indexOf(c) % 4;
    if (Math.max(n, len) > 20) { g.text("floor", 0, 300, ""); return; }
    const half = side ? (st.table ? W * .52 : W) : W, lab = 58, most = Math.max(answer, st.table ? 0 : st.bars?.length || 0), barH = 28;
    const c = Math.min(side ? 52 : 44, (half - lab - 6) / len), x0 = (half - lab - c * len) / 2 + lab, X = (i) => x0 + (i + .5) * c;
    const cur = st.table && st.col !== undefined, bars = st.bars || (cur ? plan(st.row, st.col) : []), rows = Math.max(bars.length, most), top = 18;
    // One strip per turn, first turn on top; the string itself is the last row.
    bars.forEach((b, r) => {
      const y = top + r * barH;
      g.text("t" + r, x0 - 8, y, [`lượt ${r + 1}`, `turn ${r + 1}`], { a: "end", size: 14, c: "ink" });
      g.box("b" + r, (X(b.l) + X(b.r)) / 2, y, (b.r - b.l + 1) * c - 4, barH - 5, { c: hue(b.c), fill: "tint", edge: 2, layer: 0 });
      for (let x = b.l; x <= b.r; x++) g.text(`c${r}-${x}`, X(x), y, b.c, { size: 16, bold: true, c: "ink", layer: 2, dim: bars.slice(r + 1).some((q) => q.l <= x && x <= q.r) ? .3 : 0 });
    });
    const ys = top + rows * barH + 14;
    g.text("ls", x0 - 8, ys, st.table ? "t" : "s", { a: "end", size: 18, bold: true, c: "ink" });
    [...S].forEach((ch, x) => {
      const inside = cur && x >= st.row && x <= st.col, last = cur && !st.final && x === st.col, mate = st.k >= 0 && x === st.k, done = !st.table && st.bars, bad = st.bad === x;
      g.box("s" + x, X(x), ys, c - 4, 36, { t: ch, size: 19, c: bad || last || mate ? "red" : done || inside ? hue(ch) : "line", fill: bad || done || inside ? "tint" : "pane", on: last || mate || bad, dim: cur && !inside ? .45 : 0 });
      if (st.table) g.text("ix" + x, X(x), ys + 29, String(x), { size: 13 });
      if (bad) g.text("badt", X(x), ys + 32, ["cần a, ra b", "needs a, got b"], { size: 14, c: "red", bold: true });
    });
    const base = top + most * barH + 14 + 44;
    // dp[i][j] over the stretches of t.
    const tw = side ? W * .44 : W, tl = side ? W * .56 : 0, cw = Math.min(side ? 54 : 46, (tw - 40) / n), ch = Math.min(side ? 34 : 31, 220 / n), y0 = side ? 40 : base + 26, tx = tl + (tw - 34 - cw * n) / 2 + 34, TX = (j) => tx + (j + .5) * cw, TY = (i) => y0 + (i + .5) * ch;
    if (st.table) {
      g.text("tj", tx - 8, y0 - 12, "i \\ j", { a: "end", size: 13 });
      for (let j = 0; j < n; j++) g.text("h" + j, TX(j), y0 - 12, `${j} ${t[j]}`, { size: 14, bold: cur && j === st.col, c: cur && j === st.col ? "red" : "soft" });
      for (let i = 0; i < n; i++) {
        g.text("v" + i, tx - 8, TY(i), `${i} ${t[i]}`, { a: "end", size: 14, bold: cur && i === st.row, c: cur && i === st.row ? "red" : "soft" });
        for (let j = i; j < n; j++) {
          const known = i > st.row || cur && i === st.row && j <= st.col || st.diag && i === j, now = cur && i === st.row && j === st.col;
          const used = cur && !st.final && (st.k >= 0 ? i === st.row && j === st.k || i === st.k + 1 && j === st.col - 1 : i === st.row && j === st.col - 1);
          g.box(`d${i}-${j}`, TX(j), TY(i), cw - 4, ch - 4, { t: known ? dp[i][j] : "", size: Math.min(17, ch * .55), c: now ? "red" : used ? "g4" : "line", fill: now || used ? "tint" : "pane", on: now, edge: used ? 3 : 1 });
        }
      }
    }
    g.text("floor", 0, st.table ? Math.max(base, y0 + ch * n + 2) : ys + 40, "");
  },
};
