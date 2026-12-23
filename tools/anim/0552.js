const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 552, Student Attendance Record II. Six counters, one per state, pass their numbers along arrows for P, L and A from one day to the next. Viewers play, pause, step or scrub, switch language, change speed and try random lengths. It reads like a state machine dynamic programming visualizer.",
  samples: {
    main: { name: ["Ví dụ chính: n = 4", "Main example: n = 4"], input: [4] },
    two: { name: ["n = 2", "n = 2"], input: [2] },
    long: { name: ["n = 12", "n = 12"], input: [12] },
  },
  random() { return [1 + Math.floor(Math.random() * 12)]; },
  code: [
    ["# dp[a][l]: a ngày vắng, l ngày trễ liền ở cuối", "# dp[a][l]: a absences, l lates at the end"],
    "dp = [[1, 0, 0], [0, 0, 0]]",
    "for _ in range(n):",
    "    nxt = [[0, 0, 0], [0, 0, 0]]",
    "    for a in range(2):",
    "        for l in range(3):",
    "            nxt[a][0] += dp[a][l]                 # P",
    "            if l < 2: nxt[a][l + 1] += dp[a][l]   # L",
    "            if a == 0: nxt[1][0] += dp[a][l]      # A",
    ["    dp = nxt  # lấy dư cho 10**9 + 7", "    dp = nxt  # taken modulo 10**9 + 7"],
    "return sum(map(sum, dp)) % MOD",
  ],

  record([n]) {
    const MOD = 1000000007, steps = [], add = (a, b) => (a + b) % MOD, sum = (d) => d.reduce(add, 0);
    // States 0..5: a * 3 + l. An edge is [from, to, letter].
    const edges = { P: [0, 1, 2, 3, 4, 5].map((s) => [s, s < 3 ? 0 : 3]), L: [0, 1, 3, 4].map((s) => [s, s + 1]), A: [0, 1, 2].map((s) => [s, 3]) };
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });
    const ok = (r) => r.split("A").length < 3 && !r.includes("LLL");
    const all = (len) => len ? all(len - 1).flatMap((r) => ["P", "L", "A"].map((c) => r + c)) : [""];
    // Which letters can follow a record.
    const next = (r) => ["P", "L", "A"].map((c) => [c, ok(r + c)]);

    // The answer first, then the same run again step by step.
    const table = [[1, 0, 0, 0, 0, 0]];
    let d = table[0];
    for (let i = 0; i < n; i++) {
      const t = [0, 0, 0, 0, 0, 0];
      for (const c in edges) for (const [s, e] of edges[c]) t[e] = add(t[e], d[s]);
      d = t;
      if (i < 40) table.push(t);
    }
    const answer = sum(d), len = Math.min(n, 3), list = all(len), good = list.filter(ok).length;
    push(0, ["Điểm danh n ngày", "Attendance for n days"], ["Mỗi ngày ghi một chữ: <b>P</b> có mặt, <b>L</b> đi trễ, <b>A</b> vắng. Bản ghi được thưởng nếu có <b>ít hơn 2 chữ A</b> và <b>không có 3 chữ L liền nhau</b>.", "Each day is one letter: <b>P</b> present, <b>L</b> late, <b>A</b> absent. A record is good with <b>fewer than 2 A</b> and <b>never 3 L in a row</b>."], { chips: list, mark: false, len });
    push(0, [`Dài ${len}: ${good} trên ${list.length} bản ghi hợp lệ`, `Length ${len}: ${good} of ${list.length} are good`], n > len ? [`Hình vẽ độ dài ${len} cho dễ nhìn, các bản ghi hỏng bị gạch đỏ. Với <b>n = ${n}</b>, đáp án là <b>${answer}</b>.`, `The picture uses length ${len} to stay readable, with bad records crossed out in red. For <b>n = ${n}</b> the answer is <b>${answer}</b>.`] : [`Các bản ghi hỏng bị gạch đỏ. Còn lại <b>${answer}</b> bản ghi hợp lệ, đó là đáp án.`, `Bad records are crossed out in red. The <b>${answer}</b> left are good, and that is the answer.`], { chips: list, mark: true, len });
    push(1, ["Viết ra hết rồi đếm?", "Write them all and count?"], [`Có 3ⁿ bản ghi, với n = ${n} là <b>${n <= 30 ? 3 ** n : "3ⁿ"}</b>. n có thể tới 100 000: con số đó dài hơn <b>47 000 chữ số</b>, không máy nào liệt kê nổi.`, `There are 3ⁿ records, <b>${n <= 30 ? 3 ** n : "3ⁿ"}</b> for n = ${n}. n can reach 100,000: that number has more than <b>47,000 digits</b>, impossible to list.`], { chips: list, mark: true, len });
    push(1, ["Chỉ nhớ tổng số thì không đủ", "The total alone is not enough"], ["Muốn thêm một ngày, phải biết bản ghi nào còn thêm được chữ gì. Ba bản ghi này dài bằng nhau nhưng <b>tương lai khác nhau</b>.", "To add a day we must know which letters each record still accepts. These three have the same length but <b>different futures</b>."], { rows: ["PP", "LL", "AP"].map((r) => ({ r, next: next(r) })) });
    push(2, ["Hai điều quyết định tất cả", "Two facts decide everything"], ["Chỉ cần biết <b>có mấy chữ A</b> (0 hoặc 1) và <b>cuối bản ghi có mấy chữ L liền</b> (0, 1, 2). Ba bản ghi này khác nhau nhưng cùng trạng thái, nên tương lai <b>giống hệt</b>.", "All that matters is <b>how many A</b> (0 or 1) and <b>how many L at the end</b> (0, 1, 2). These three differ but share a state, so their futures are <b>identical</b>."], { rows: ["PAL", "APL", "LAL"].map((r) => ({ r, next: next(r) })), lines: [0] });
    push(2, ["Sáu bộ đếm", "Six counters"], ["2 × 3 = <b>6 trạng thái</b>. Mỗi ô đếm số bản ghi đang ở trạng thái đó. Ban đầu chỉ có một bản ghi rỗng: chưa có A, cuối không có L.", "2 × 3 = <b>6 states</b>. Each cell counts the records in that state. At first there is only the empty record: no A, no L at the end."], { day: 0, now: table[0], lines: [0, 1] });
    const words = {
      P: [["Thêm P: đuôi L bị cắt", "Add P: the L run ends"], ["P luôn được phép. Đuôi L về 0, số chữ A giữ nguyên, nên mọi ô dồn về <b>ô đầu của nhóm mình</b>.", "P is always allowed. The run of L drops to 0 and the A count stays, so every cell flows to the <b>first cell of its group</b>."]],
      L: [["Thêm L: bước sang phải", "Add L: step right"], ["Đuôi L dài thêm 1. Ô đã có <b>2 chữ L</b> không được thêm nữa, vì sẽ thành 3.", "The run of L grows by 1. A cell that already has <b>2 L</b> cannot take another, since that would make 3."]],
      A: [["Thêm A: sang nhóm bên kia", "Add A: move to the other group"], ["Chỉ bản ghi <b>chưa có A</b> mới được thêm, và đuôi L về 0. Mọi ô bên trái dồn vào ô đầu bên phải.", "Only records with <b>no A yet</b> may add one, and the run of L drops to 0. Every left cell flows into the first right cell."]],
    };
    for (let i = 1; i <= n; i++) {
      if (i > 14 && i < n) continue;
      if (i > 14) { push(2, [`Tua tới ngày ${n}`, `Skip to day ${n}`], [`Mỗi ngày lặp lại đúng các mũi tên đó. Sau ${n} ngày, tổng là <b>${answer}</b> (lấy dư cho 10⁹ + 7).`, `Every day repeats the same arrows. After ${n} days the total is <b>${answer}</b> (modulo 10⁹ + 7).`], { day: n, now: d, lines: [2, 9] }); break; }
      const prev = table[i - 1], cur = table[i], total = sum(cur), calc = [{ c: "g3", t: [`ngày <strong>${i}</strong>/${n}`, `day <strong>${i}</strong>/${n}`] }];
      if (i === 2) {
        const part = [0, 0, 0, 0, 0, 0];
        for (const c of ["P", "L", "A"]) {
          for (const [s, e] of edges[c]) part[e] += prev[s];
          push(2, words[c][0], words[c][1], { day: 1, now: prev, then: [...part], show: [c], calc, lines: [4, 5, { P: 6, L: 7, A: 8 }[c]] });
        }
      } else push(2, i === 1 ? ["Ngày 1: ba chữ, ba mũi tên", "Day 1: three letters, three arrows"] : [`Ngày ${i}: tổng ${total}`, `Day ${i}: total ${total}`], i === 1
        ? ["Từ bản ghi rỗng, thêm P, L hoặc A được ba bản ghi, mỗi bản rơi vào một ô. Hàng trên là hôm trước, hàng dưới là hôm sau.", "From the empty record, adding P, L or A gives three records, each in its own cell. The top row is the day before, the bottom row the day after."]
        : i === 3 ? [`Vẫn các mũi tên đó, cùng một lúc. Ô đầu của mỗi nhóm nhận nhiều nhất: ${prev.slice(0, 3).join(" + ")} = <b>${cur[0]}</b> ở nhóm chưa có A.`, `The same arrows, all at once. The first cell of a group gains the most: ${prev.slice(0, 3).join(" + ")} = <b>${cur[0]}</b> in the group with no A.`]
          : [`Lại dồn theo các mũi tên. Ô đầu nhóm phải: ${prev.join(" + ")} = <b>${cur[3]}</b>, vì cả P bên phải lẫn A bên trái đều đổ vào.`, `Flow along the arrows again. The first right cell: ${prev.join(" + ")} = <b>${cur[3]}</b>, as P from the right and A from the left both land there.`], { day: i - 1, now: prev, then: cur, show: ["P", "L", "A"], calc, lines: i === 1 ? [2, 3, 4, 5, 6, 7, 8] : [2, 3, 4, 5, 6, 7, 8, 9] });
    }
    const last = { day: n, now: d, sum: answer };
    push(3, ["Cộng cả sáu ô", "Add all six cells"], n <= 40 ? [`Trạng thái nào cũng hợp lệ, nên đáp án là ${d.join(" + ")} = <b>${answer}</b>${n > 26 ? " (lấy dư)" : ""}.`, `Every state is good, so the answer is ${d.join(" + ")} = <b>${answer}</b>${n > 26 ? " (modulo)" : ""}.`] : [`Trạng thái nào cũng hợp lệ, nên cộng cả sáu và lấy dư: <b>${answer}</b>.`, `Every state is good, so add all six modulo 10⁹ + 7: <b>${answer}</b>.`], { ...last, lines: [10] });
    push(3, ["Chi phí", "Cost"], ["Mỗi ngày làm một lượng việc cố định trên 6 ô: thời gian <b>O(n)</b>, bộ nhớ <b>O(1)</b>. Số tăng rất nhanh nên phải lấy dư cho 10⁹ + 7.", "Each day does a fixed amount of work on 6 cells: <b>O(n)</b> time, <b>O(1)</b> memory. The counts grow fast, so keep them modulo 10⁹ + 7."], last);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi đếm chuỗi có điều kiện, hãy gộp các chuỗi có <b>cùng tương lai</b> thành một trạng thái, rồi chỉ giữ số lượng của mỗi trạng thái.", "To count strings under rules, merge strings with <b>the same future</b> into one state, and keep only how many are in each state."], last);
    return { answer, steps, n, edges };
  },

  draw(st, g, { edges }) {
    const { W } = g, wide = W > 600, color = { P: "g0", L: "g1", A: "g2" };
    if (st.chips) {
      const three = st.len === 3, cols = three ? 9 : 3, cw = Math.min(three ? wide ? 74 : 36 : 80, (W - 4) / cols - 3), ch = wide ? 42 : 34, x0 = (W - cols * (cw + 3)) / 2;
      st.chips.forEach((r, i) => {
        const x = x0 + (i % cols + .5) * (cw + 3), y = 36 + Math.floor(i / cols) * (ch + 10), bad = st.mark && (r.split("A").length > 2 || r.includes("LLL"));
        g.box("s" + r, x, y, cw, ch, { t: r, size: wide ? 18 : 15, c: bad ? "red" : st.mark ? "g2" : "line", fill: st.mark ? "tint" : "pane", dim: bad && .55 });
        if (bad) g.line("x" + r, x - cw / 2 + 4, y + ch / 2 - 4, x + cw / 2 - 4, y - ch / 2 + 4, { c: "red", w: 2, layer: 2 });
      });
      return;
    }
    if (st.rows) {
      const c = wide ? 46 : 36, len = st.rows[0].r.length, total = len * (c + 4) + 56 + 3 * (c + 12), x0 = (W - total) / 2, nx = x0 + len * (c + 4) + 56;
      g.text("rh", x0 + len * (c + 4) / 2, 16, ["bản ghi", "record"], { size: 14 });
      g.text("rn", nx + 3 * (c + 12) / 2, 16, ["ngày sau thêm được?", "can add next?"], { size: 14 });
      st.rows.forEach((row, i) => {
        const y = 60 + i * (c + 26);
        [...row.r].forEach((l, q) => g.box(`r${i}-${q}`, x0 + q * (c + 4) + c / 2, y, c, c, { t: l, size: c * .5, c: color[l], fill: "tint" }));
        g.line("ra" + i, x0 + len * (c + 4) + 8, y, nx - 12, y, { arrow: true });
        row.next.forEach(([l, can], q) => {
          const x = nx + q * (c + 12) + c / 2;
          g.box(`n${i}-${l}`, x, y, c, c, { t: l, size: c * .46, r: c / 2, c: can ? color[l] : "red", fill: can ? "tint" : "none", dash: !can });
          if (!can) g.line(`nx${i}-${l}`, x - c * .32, y + c * .32, x + c * .32, y - c * .32, { c: "red", w: 3, layer: 2 });
        });
      });
      return;
    }
    // Two rows of six counters: the day before on top, the day after below.
    const gap = wide ? 40 : 12, pitch = Math.min(wide ? 130 : 60, (W - gap - 2) / 6), cw = pitch - (wide ? 26 : 6), ch = wide ? 48 : 40, x0 = (W - pitch * 6 - gap) / 2, X = (s) => x0 + (s + .5) * pitch + (s > 2 ? gap : 0), y1 = 86, y2 = y1 + (wide ? 168 : 158);
    [0, 3].forEach((s) => {
      g.box("grp" + s, X(s + 1), 14, pitch * 3 - 6, 24, { t: s ? ["đã có 1 chữ A", "one A so far"] : ["chưa có chữ A", "no A yet"], size: 14, c: "g2", fill: s ? "tint" : "none", r: 12 });
      [0, 1, 2].forEach((l) => g.text("end" + (s + l), X(s + l), 42, ["… ", "…L", "…LL"][l], { size: 16, bold: true, c: l ? "g1" : "soft" }));
    });
    const value = (v) => { const digits = String(v).length; return { t: v, size: Math.max(13, Math.min(20, cw * 1.55 / digits)), bold: true }; };
    st.now.forEach((v, s) => g.box(`c${st.day}-${s}`, X(s), y1, cw, ch, { ...value(v), c: st.sum !== undefined ? "g3" : v ? "ink" : "line", fill: st.sum !== undefined ? "tint" : "pane", edge: v ? 1.5 : 1, ink: v ? undefined : "soft" }));
    if (st.then) {
      st.then.forEach((v, s) => g.box(`c${st.day + 1}-${s}`, X(s), y2, cw, ch, { ...value(v), c: v ? "g3" : "line", fill: v ? "tint" : "pane", on: v > 0, ink: v ? undefined : "soft" }));
      for (const c of st.show) for (const [s, e] of edges[c]) {
        const live = st.now[s] > 0, shift = { P: -8, L: 0, A: 8 }[c] * (wide ? 1.6 : 1);
        g.line(`e${c}${s}`, X(s) + shift, y1 + ch / 2 + 2, X(e) + shift, y2 - ch / 2 - 4, { c: color[c], w: live ? 3 : 1.5, dash: !live, dim: !live, arrow: true });
      }
      const ky = y2 + ch / 2 + 22, names = [["P", "thêm P", "add P"], ["L", "thêm L", "add L"], ["A", "thêm A", "add A"]].filter(([c]) => st.show.includes(c)), kw = 92;
      names.forEach(([c, vi, en], i) => { const x = W / 2 + (i - (names.length - 1) / 2) * kw; g.line("k" + c, x - 40, ky, x - 20, ky, { c: color[c], w: 4 }); g.text("kt" + c, x - 14, ky, [vi, en], { a: "start", c: color[c], bold: true, size: 15 }); });
    }
    if (!st.then) g.text("day", W / 2, y1 + ch / 2 + 24, st.sum !== undefined ? [`sau ${st.day} ngày, tổng: ${st.sum}`, `after ${st.day} day${st.day === 1 ? "" : "s"}, total: ${st.sum}`] : st.day ? [`sau ${st.day} ngày`, `after ${st.day} day${st.day === 1 ? "" : "s"}`] : ["bản ghi rỗng, chưa có ngày nào", "empty record, no days yet"], { size: 16, bold: true, c: "ink" });
    g.text("floor", 0, y2 + ch / 2 + 22, "");
  },
};
