const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 87, Scramble String. Two strings are cut into matching pieces, kept in order or swapped, while small tables, one for each length, fill with answers that longer pieces reuse. Viewers play, pause, step or scrub, switch language, change speed and try random strings. It reads like an interval dynamic programming visualizer.",
  limit: 80,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["great", "rgeat"] },
    no: { name: ["Không được", "Not possible"], input: ["abcde", "caebd"] },
    four: { name: ["Đảo hai lần", "Swapped twice"], input: ["abcd", "dcab"] },
  },
  random() {
    const n = 3 + Math.floor(Math.random() * 3), a = Array.from({ length: n }, () => "abc"[Math.floor(Math.random() * 3)]).join("");
    const mix = (s) => { if (s.length < 2) return s; const k = 1 + Math.floor(Math.random() * (s.length - 1)), x = mix(s.slice(0, k)), y = mix(s.slice(k)); return Math.random() < .5 ? x + y : y + x; };
    return [a, Math.random() < .5 ? mix(a) : [...a].map((c) => [Math.random(), c]).sort((x, y) => x[0] - y[0]).map((x) => x[1]).join("")];
  },
  code: [
    ["# dp[L][i][j]: s1[i:i+L] trộn được thành s2[j:j+L]?", "# dp[L][i][j]: can s1[i:i+L] scramble into s2[j:j+L]?"],
    "for i in range(n):",
    "    for j in range(n):",
    "        dp[1][i][j] = s1[i] == s2[j]",
    "for L in range(2, n + 1):",
    "    for i in range(n - L + 1):",
    "        for j in range(n - L + 1):",
    "            for k in range(1, L):",
    "                same = dp[k][i][j] and dp[L-k][i+k][j+k]",
    "                swap = dp[k][i][j+L-k] and dp[L-k][i+k][j]",
    "                if same or swap:",
    "                    dp[L][i][j] = True; break",
    "return dp[n][0][0]",
  ],

  record([s1, s2]) {
    const n = s1.length, steps = [], dp = [null];
    for (let L = 1; L <= n; L++) dp[L] = Array.from({ length: n - L + 1 }, (_, i) => Array.from({ length: n - L + 1 }, (_, j) => L === 1 ? s1[i] === s2[j] : null));
    // One cut of one question: [pieces kept in order, pieces swapped], each as [first piece fits, second piece fits].
    const cut = (L, i, j, k) => [[dp[k][i][j], dp[L - k][i + k][j + k]], [dp[k][i][j + L - k], dp[L - k][i + k][j]]];
    const won = {};
    for (let L = 2; L <= n; L++) for (let i = 0; i <= n - L; i++) for (let j = 0; j <= n - L; j++) {
      dp[L][i][j] = false;
      for (let k = 1; k < L; k++) {
        const way = cut(L, i, j, k).findIndex(([a, b]) => a && b);
        if (way >= 0) { dp[L][i][j] = true; won[[L, i, j]] = [k, way]; break; }
      }
    }
    const answer = dp[n][0][0];
    // Independent check for short strings: recursion on the letters themselves.
    const memo = new Map(), brute = (a, b) => {
      if (a === b) return true;
      if ([...a].sort().join() !== [...b].sort().join()) return false;
      const key = a + "|" + b;
      if (!memo.has(key)) { let ok = false; for (let k = 1; k < a.length && !ok; k++) ok = brute(a.slice(0, k), b.slice(0, k)) && brute(a.slice(k), b.slice(k)) || brute(a.slice(0, k), b.slice(-k)) && brute(a.slice(k), b.slice(0, -k)); memo.set(key, ok); }
      return memo.get(key);
    };
    if (n <= 8 && brute(s1, s2) !== answer) throw new Error("recorded run differs from plain recursion");
    // Where every letter of s1 lands, following the winning cuts.
    const links = [], land = (L, i, j, c) => {
      if (L === 1) { links.push([i, j, c]); return; }
      const [k, way] = won[[L, i, j]];
      land(k, i, way ? j + L - k : j, c ?? 0); land(L - k, i + k, way ? j : j + k, c ?? 1);
    };
    if (answer) land(n, 0, 0, null);

    const num = (x, k) => x.toLocaleString(k ? "en" : "vi"), states = Array.from({ length: n }, (_, x) => (x + 1) ** 2).reduce((a, b) => a + b, 0), calls = 5 ** (n - 1);
    let known = 0, open = [];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, known, open: [...open], ...extra });
    const full = (a, b, l, extra) => ({ full: { a, b, links: l, ...extra } });
    push(0, ["Trộn chuỗi là gì?", "What is scrambling?"], [`Hỏi: <b>${s1}</b> có trộn được thành <b>${s2}</b> không? Trộn: cắt chuỗi làm hai, đổi chỗ hai phần hoặc không, rồi làm tiếp với từng phần.`, `Can <b>${s1}</b> be scrambled into <b>${s2}</b>? To scramble: cut in two, swap the two parts or not, then do the same to each part.`], full(s1, s2, []));
    if (n > 1) { const k = Math.floor(n / 2); push(0, ["Một lần cắt và đổi chỗ", "One cut and one swap"], [`Cắt “${s1}” thành <b>${s1.slice(0, k)}</b> và <b>${s1.slice(k)}</b>, đổi chỗ được “${s1.slice(k) + s1.slice(0, k)}”. Mỗi phần lại được cắt tiếp, tới khi còn một chữ.`, `Cut “${s1}” into <b>${s1.slice(0, k)}</b> and <b>${s1.slice(k)}</b>, swap them to get “${s1.slice(k) + s1.slice(0, k)}”. Each part may be cut again, down to one letter.`], full(s1, s1.slice(k) + s1.slice(0, k), [...s1].map((_, i) => i < k ? [i, i + n - k, 0] : [i, i - k, 1]), { free: true })); }
    push(0, answer ? ["Ở đây thì được", "Here it can be done"] : ["Ở đây thì không được", "Here it cannot"], answer ? [`Các đường cho thấy mỗi chữ của s1 đi đâu trong s2. Ta cần biết <b>có hay không</b>, không cần chỉ ra cách.`, `The lines show where each letter of s1 lands in s2. We only need <b>yes or no</b>, not the way itself.`] : ["Không cách cắt và đổi chỗ nào dẫn tới s2. Làm sao chắc chắn được điều đó?", "No choice of cuts and swaps leads to s2. How can we be sure?"], full(s1, s2, links, { verdict: answer }));

    push(1, ["Cùng bộ chữ cái là đủ?", "Same letters, so yes?"], ["Chưa đủ. “abcd” và “bdac” cùng bốn chữ, nhưng cắt “abcd” ở đâu thì hai phần cũng <b>không chia được</b> “bdac” thành một đoạn trái và một đoạn phải.", "Not enough. “abcd” and “bdac” share four letters, but wherever “abcd” is cut, its two parts <b>never split</b> “bdac” into a left piece and a right piece."], full("abcd", "bdac", [[0, 2, 0], [1, 0, 0], [2, 3, 1], [3, 1, 1]], { verdict: false }));
    push(1, ["Thử mọi cách cắt thì quá nhiều", "Trying all cuts is too much"], [`Đệ quy thử hết mọi chỗ cắt cần 5ⁿ⁻¹ lời gọi: với n = ${n} là <b>${num(calls, 0)}</b>, với n = 30 là hơn 10²⁰. Nhưng chỉ có <b>${states}</b> câu hỏi khác nhau.`, `Recursion over every cut makes 5ⁿ⁻¹ calls: <b>${num(calls, 1)}</b> for n = ${n}, over 10²⁰ for n = 30. Yet there ${states === 1 ? "is only <b>1</b> different question" : `are only <b>${states}</b> different questions`}.`], { tables: true, calls: num(calls, 0), callsEn: num(calls, 1), states });

    if (n > 1) push(2, ["Chỉ xét lần cắt đầu tiên", "Look only at the first cut"], ["Phần đầu của s1 (xanh) hoặc <b>giữ chỗ</b>, hoặc <b>đổi</b> xuống cuối s2. Mỗi cách để lại hai câu hỏi y hệt, với <b>chuỗi ngắn hơn</b>.", "The first part of s1 (blue) either <b>stays</b> or <b>swaps</b> to the end of s2. Either way two questions of the same kind remain, on <b>shorter strings</b>."], { cut: { L: n, i: 0, j: 0, k: Math.max(1, Math.floor(n / 2)), plan: true }, lines: [7, 8, 9] });
    known = 1;
    const ones = dp[1].flat().filter(Boolean).length;
    push(2, ["Độ dài 1: so từng cặp chữ", "Length 1: compare letters"], [`Hàng là chữ của s1, cột là chữ của s2. Ô có dấu ✓ khi hai chữ giống nhau: ${ones} ô. Mỗi độ dài có một bảng riêng, tính từ ngắn tới dài.`, `Rows are letters of s1, columns letters of s2. A cell gets ✓ when they are equal: ${ones} cell${ones === 1 ? "" : "s"}. Each length has its own table, filled from short to long.`], { tables: true, lines: [0, 1, 2, 3], full: { a: s1, b: s2, links: [] } });
    const sub = (L, i, j) => [s1.slice(i, i + L), s2.slice(j, j + L)];
    for (let L = 2; L <= n; L++) {
      const cells = [];
      for (let i = 0; i <= n - L; i++) for (let j = 0; j <= n - L; j++) cells.push([i, j]);
      if (L < n) {
        const near = ([i, j]) => Array.from({ length: L - 1 }, (_, x) => cut(L, i, j, x + 1).flat().filter(Boolean).length).reduce((a, b) => Math.max(a, b), 0);
        const yes = cells.filter(([i, j]) => dp[L][i][j]).sort((a, b) => won[[L, ...b]][1] - won[[L, ...a]][1])[0], no = cells.filter(([i, j]) => !dp[L][i][j]).sort((a, b) => near(b) - near(a))[0];
        open = [];
        if (yes) {
          const [i, j] = yes, [k, way] = won[[L, i, j]], [a, b] = sub(L, i, j);
          open.push(`${L},${i},${j}`);
          push(2, [`Dài ${L}: “${a}” thành “${b}”: được`, `Length ${L}: “${a}” to “${b}”: yes`], [`Cắt sau ${k} chữ rồi <b>${way ? "đổi chỗ" : "giữ nguyên"}</b>: “${a.slice(0, k)}” và “${a.slice(k)}” đều khớp. Hai câu trả lời này <b>đã có sẵn</b> trong bảng ngắn hơn.`, `Cut after ${k} letter${k === 1 ? "" : "s"} and <b>${way ? "swap" : "keep the order"}</b>: “${a.slice(0, k)}” and “${a.slice(k)}” both fit. Those two answers are <b>already</b> in the shorter tables.`], { tables: true, cut: { L, i, j, k, res: cut(L, i, j, k) }, lines: [4, 5, 6, 7, 8, 9, 10, 11] });
        }
        if (no) {
          const [i, j] = no, [a, b] = sub(L, i, j);
          let k = 1;
          for (let x = 1; x < L; x++) if (cut(L, i, j, x).flat().filter(Boolean).length > cut(L, i, j, k).flat().filter(Boolean).length) k = x;
          open.push(`${L},${i},${j}`);
          push(2, [`Dài ${L}: “${a}” thành “${b}”: không`, `Length ${L}: “${a}” to “${b}”: no`], [L === 2 ? "Chỉ có một chỗ cắt. Giữ nguyên hay đổi chỗ thì <b>vẫn có một phần không khớp</b>." : `Hình vẽ chỗ cắt sau ${k} chữ. Cả ${L - 1} chỗ cắt đều hỏng: cách nào cũng <b>có một phần không khớp</b>.`, L === 2 ? "There is only one place to cut. Kept or swapped, <b>some part does not fit</b>." : `The picture shows the cut after ${k} letter${k === 1 ? "" : "s"}. All ${L - 1} cuts fail: each way, <b>some part does not fit</b>.`], { tables: true, cut: { L, i, j, k, res: cut(L, i, j, k) }, lines: [7, 8, 9, 10] });
        }
        const rest = cells.length - open.length, good = cells.filter(([i, j]) => dp[L][i][j]).length;
        known = L; open = [];
        const where = L === 2 ? ["Hàng và cột là chỗ bắt đầu trong s1 và s2. ", "Row and column are the starts in s1 and s2. "] : ["", ""];
        if (rest) push(2, [`Điền nốt bảng độ dài ${L}`, `Fill the rest of length ${L}`], [`${rest} ô còn lại làm y như vậy. ${where[0]}Bảng này có <b>${good}</b> ô được, sẵn sàng cho các độ dài lớn hơn.`, `The other ${rest} cell${rest === 1 ? " goes" : "s go"} the same way. ${where[1]}This table has <b>${good}</b> yes cell${good === 1 ? "" : "s"}, ready for longer pieces.`], { tables: true, whole: L, full: { a: s1, b: s2, links: [] }, lines: [4, 5, 6] });
      } else {
        const last = answer ? won[[n, 0, 0]][0] : n - 1;
        for (let k = 1; k <= last; k++) {
          const res = cut(n, 0, 0, k), way = res.findIndex(([a, b]) => a && b);
          if (way >= 0) open = [`${n},0,0`]; else if (k === n - 1) open = [`${n},0,0`];
          push(2, way >= 0 ? [`Cả chuỗi, cắt sau ${k} chữ: được!`, `Whole string, cut after ${k}: yes!`] : [`Cả chuỗi, cắt sau ${k} chữ: hỏng`, `Whole string, cut after ${k}: fails`], way >= 0 ? [`<b>${way ? "Đổi chỗ" : "Giữ nguyên"}</b> thì “${s1.slice(0, k)}” và “${s1.slice(k)}” đều khớp phần của mình. Chỉ cần một cách, dừng luôn.`, `<b>${way ? "Swapped" : "In order"}</b>, “${s1.slice(0, k)}” and “${s1.slice(k)}” both fit their parts. One way is enough, so stop.`]
            : [`“${s1.slice(0, k)}” và “${s1.slice(k)}”: giữ nguyên hay đổi chỗ đều có phần không khớp. ${k < last ? "Thử chỗ cắt sau." : "<b>Hết chỗ cắt</b>, vậy là không được."}`, `“${s1.slice(0, k)}” and “${s1.slice(k)}”: kept or swapped, some part does not fit. ${k < last ? "Try the next cut." : "<b>No cut is left</b>, so the answer is no."}`], { tables: true, cut: { L: n, i: 0, j: 0, k, res }, lines: way >= 0 ? [7, 8, 9, 10, 11] : [7, 8, 9, 10] });
        }
        known = n; open = [];
      }
    }
    const look = { ...full(s1, s2, links, { verdict: answer }), tables: true };
    push(3, answer ? ["Kết quả: trộn được", "Result: yes"] : ["Kết quả: không trộn được", "Result: no"], answer ? [`Ô cuối cùng, độ dài ${n}, là ✓. Lần theo các chỗ cắt đã chọn thì biết từng chữ đi đâu.`, `The last cell, length ${n}, is ✓. Following the chosen cuts tells where each letter goes.`] : [`Ô cuối cùng, độ dài ${n}, không có dấu ✓. Mọi chỗ cắt đều đã được xét, nên <b>chắc chắn</b> là không.`, `The last cell, length ${n}, has no ✓. Every cut was considered, so the answer is <b>certainly</b> no.`], { ...look, lines: [12] });
    push(3, ["Chi phí", "Cost"], ["Khoảng n³/3 câu hỏi, mỗi câu thử tối đa n − 1 chỗ cắt: <b>O(n⁴)</b>. Với n = 30 vẫn dưới một triệu bước. Bộ nhớ <b>O(n³)</b>.", "About n³/3 questions, each trying at most n − 1 cuts: <b>O(n⁴)</b>. For n = 30 that is under a million steps. <b>O(n³)</b> memory."], look);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi một thứ được cắt đôi rồi lại cắt đôi, hãy chỉ hỏi về <b>lần cắt đầu tiên</b>, rồi giải các đoạn <b>từ ngắn tới dài</b>.", "When something is cut in two again and again, ask only about the <b>first cut</b>, and solve the pieces <b>from short to long</b>."], look);
    return { s1, s2, n, dp, answer, steps };
  },

  draw(st, g, { s1, s2, n, dp }) {
    const { W } = g, side = W >= 640, P = ["g0", "g1"], topH = side ? 218 : 202;
    if (st.full) {
      const { a, b, links, verdict } = st.full, m = a.length, c = Math.min(side ? 56 : 46, (W - 44) / m), x0 = (W - c * m) / 2 + 12, X = (i) => x0 + (i + .5) * c, y1 = 30, y2 = 30 + (side ? 122 : 110), h = Math.min(c - 4, 42);
      g.text("n1", x0 - 18, y1, "s1", { size: 16, c: "ink", bold: true });
      g.text("n2", x0 - 18, y2, st.full.free ? "→" : "s2", { size: 16, c: "ink", bold: true });
      const of = (k, i) => links.find((l) => l[k] === i)?.[2];
      for (const [i, j, col] of links) g.line("k" + i, X(i), y1 + h / 2 + 2, X(j), y2 - h / 2 - 2, { c: P[col ?? 0], w: 3 });
      [...a].forEach((ch, i) => { const o = of(0, i); g.box("a" + i, X(i), y1, c - 4, h, { t: ch, size: 21, c: links.length ? P[o ?? 0] : "soft", fill: links.length ? "tint" : "pane" }); });
      [...b].forEach((ch, i) => { const o = of(1, i); g.box("b" + i, X(i), y2, c - 4, h, { t: ch, size: 21, c: links.length ? P[o ?? 0] : "soft", fill: links.length ? "tint" : "pane" }); });
      if (verdict !== undefined) g.text("vd", W / 2, y2 + h / 2 + 20, verdict ? ["✓ trộn được", "✓ can be scrambled"] : ["✗ không trộn được", "✗ cannot be scrambled"], { size: 17, c: verdict ? "g2" : "red", bold: true });
    }
    if (st.cut) {
      // The same cut twice: pieces kept in order on the left, swapped on the right.
      const { L, i, j, k, res, plan } = st.cut, half = Math.min(W / 2, 330), c = Math.min(46, (half - 16) / L), h = Math.min(36, c + 4), y1 = 57, y2 = y1 + (side ? 96 : 84);
      [0, 1].forEach((way) => {
        const mid = W / 2 + (way ? .5 : -.5) * half, X = (q) => mid + (q + .5 - L / 2) * c, win = res && res[way][0] && res[way][1];
        g.text("wt" + way, mid, 14, way ? ["đổi chỗ", "swapped"] : ["giữ nguyên", "in order"], { size: 16, c: win ? "g2" : "ink", bold: true });
        const span = (from, len) => (X(from) + X(from + len - 1)) / 2, to = way ? [L - k, 0] : [0, k];
        for (let q = 0; q < L; q++) {
          const p1 = q < k ? 0 : 1, p2 = way ? (q < L - k ? 1 : 0) : q < k ? 0 : 1;
          g.box(`u${way}-${q}`, X(q), y1, c - 3, h, { t: s1[i + q], size: Math.min(20, c * .6), c: P[p1], fill: "tint" });
          g.box(`v${way}-${q}`, X(q), y2, c - 3, h, { t: s2[j + q], size: Math.min(20, c * .6), c: P[p2], fill: "tint" });
        }
        g.line("cut" + way, X(k) - c / 2, y1 - h / 2 - 5, X(k) - c / 2, y1 + h / 2 + 5, { c: "red", w: 3, layer: 2 });
        [0, 1].forEach((p) => {
          const xa = span(p ? k : 0, p ? L - k : k), xb = span(to[p], p ? L - k : k), ok = res?.[way][p], ya = y1 + h / 2 + 3, yb = y2 - h / 2 - 3, f = way ? .22 : .5;
          g.line(`pl${way}${p}`, xa, ya, xb, yb, { c: P[p], w: 4, dash: res && !ok });
          if (!plan) g.box(`pm${way}${p}`, xa + (xb - xa) * f, ya + (yb - ya) * f, 22, 22, { t: ok ? "✓" : "✗", size: 15, c: ok ? "g2" : "red", fill: "solid", r: 11, layer: 2 });
        });
        if (!plan) g.text("wv" + way, mid, y2 + h / 2 + 18, win ? ["✓ cả hai phần khớp", "✓ both parts fit"] : ["✗ có phần không khớp", "✗ some part does not fit"], { size: 14, c: win ? "g2" : "red", bold: true });
      });
    }
    if (!st.tables) { g.text("floor", 0, topH, ""); return; }
    if (st.calls) {
      g.text("ca", W / 2, 60, [`${st.calls} lời gọi`, `${st.callsEn} call${st.callsEn === "1" ? "" : "s"}`], { size: 26, c: "red", bold: true });
      g.line("cl", W / 2, 80, W / 2, 112, { c: "soft", arrow: true });
      g.text("cb", W / 2, 134, [`chỉ ${st.states} câu hỏi khác nhau`, `only ${st.states} different question${st.states === 1 ? "" : "s"}`], { size: 19, c: "g2", bold: true });
      g.text("cc", W / 2, 164, ["mỗi ô bên dưới là một câu hỏi", "each cell below is one question"], { size: 15 });
    }
    // One table per length; row = start in s1, column = start in s2.
    const cells = n * (n + 1) / 2, gap = side ? 30 : 11, c = Math.min(side ? 32 : 26, (W - 24 - gap * (n - 1)) / cells), top = topH + 44, all = cells * c + gap * (n - 1) + 18;
    let x = (W - all) / 2 + 18;
    const ref = {};
    if (st.cut) { const { L, i, j, k } = st.cut; ref[[k, i, j]] = 0; ref[[L - k, i + k, j + k]] = 1; ref[[k, i, j + L - k]] = 0; ref[[L - k, i + k, j]] = 1; }
    for (let L = 1; L <= n; L++) {
      const m = n - L + 1, hot = st.cut?.L === L || st.whole === L;
      g.text("tl" + L, x + m * c / 2, top - (L === 1 ? 32 : 14), side ? [`dài ${L}`, `length ${L}`] : L === 1 ? ["dài 1", "length 1"] : String(L), { size: 14, c: hot ? "red" : "soft", bold: hot });
      for (let i = 0; i < m; i++) {
        if (L === 1) { g.text("tr" + i, x - 9, top + (i + .5) * c, s1[i], { size: 14, c: "ink" }); g.text("tc" + i, x + (i + .5) * c, top - 12, s2[i], { size: 14, c: "ink" }); }
        for (let j = 0; j < m; j++) {
          const me = st.cut && st.cut.L === L && st.cut.i === i && st.cut.j === j && !st.cut.plan, shown = L <= st.known || st.open.includes(`${L},${i},${j}`), v = shown && dp[L][i][j], piece = ref[[L, i, j]];
          g.box(`t${L}-${i}-${j}`, x + (j + .5) * c, top + (i + .5) * c, c - 2, c - 2, { t: v ? "✓" : "", size: c * .62, r: 3, c: me ? "red" : piece !== undefined ? P[piece] : v ? "g2" : "line", fill: v ? "tint" : shown ? "pane" : "none", dash: !shown, on: me || piece !== undefined });
        }
      }
      x += m * c + gap;
    }
    g.text("floor", 0, top + n * c, "");
  },
};
