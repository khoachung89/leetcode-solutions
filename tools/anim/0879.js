const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 879, Profitable Schemes. All choices of crimes are laid out first, then a table of members by profit counts them: each crime moves counts down by its members and right by its profit, stopping at the last column. Viewers play, pause, step or scrub, switch language, change speed and try random crimes. It reads like a two-dimensional knapsack visualizer.",
  limit: 900,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [4, 3, [2, 2, 1], [2, 3, 1]] },
    four: { name: ["Bốn phi vụ", "Four crimes"], input: [5, 4, [1, 2, 3, 2], [1, 3, 2, 4]] },
    zero: { name: ["Không cần lời", "No profit needed"], input: [3, 0, [1, 2, 2], [0, 1, 2]] },
  },
  random() {
    const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), k = R(2, 4);
    return [R(2, 5), R(1, 4), Array.from({ length: k }, () => R(1, 3)), Array.from({ length: k }, () => R(0, 4))];
  },
  code: [
    "dp = [[0] * (minProfit + 1) for _ in range(n + 1)]",
    ["dp[0][0] = 1    # nhóm rỗng", "dp[0][0] = 1    # the empty choice"],
    "for g, gain in zip(group, profit):",
    ["    # m đi từ lớn xuống: mỗi phi vụ chỉ dùng một lần", "    # m goes downwards: each crime is used at most once"],
    "    for m in range(n, g - 1, -1):",
    "        for p in range(minProfit, -1, -1):",
    ["            q = min(minProfit, p + gain)    # chặn ở cột cuối", "            q = min(minProfit, p + gain)    # stop at the last column"],
    "            dp[m][q] += dp[m - g][p]",
    "return sum(dp[m][minProfit] for m in range(n + 1)) % MOD",
  ],

  record([n, P, group, profit]) {
    const MOD = 1e9 + 7, k = group.length, steps = [], short = k <= 4, sets = [];
    const pl = (v, w, ws) => `${v} ${v === 1 ? w : ws}`, ppl = (v) => pl(v, "person", "people"), dp = Array.from({ length: n + 1 }, () => new Array(P + 1).fill(0));
    if (k <= 10) for (let s = 0; s < 1 << k; s++) {
      const ids = [];
      let m = 0, p = 0;
      for (let i = 0; i < k; i++) if (s >> i & 1) { ids.push(i); m += group[i]; p += profit[i]; }
      sets.push({ s, ids, m, p, good: m <= n && p >= P });
    }
    sets.sort((x, y) => x.ids.length - y.ids.length || x.s - y.s);
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });
    const shot = () => short ? { dp: dp.map((r) => [...r]) } : {}, solve = [];
    dp[0][0] = 1;
    const first = shot();
    for (let c = 0; c < k; c++) {
      const g = group[c], gain = profit[c], use = { crime: c }, who = [`Phi vụ ${c + 1}`, `Crime ${c + 1}`];
      if (short) solve.push(g > n ? [[`${who[0]}: cần quá nhiều người`, `${who[1]}: needs too many people`], [`Nó cần <b>${g} người</b> mà ta chỉ có ${n}. Không cách chọn nào thêm được nó, bảng giữ nguyên.`, `It needs <b>${ppl(g)}</b> and we only have ${n}. No choice can add it, so the table stays the same.`], { ...use, ...shot(), lines: [2, 4] }] : [[`${who[0]}: ${g} người, lời ${gain}`, `${who[1]}: ${ppl(g)}, profit ${gain}`], [`Mỗi cách chọn cũ có thể thêm phi vụ này: <b>xuống ${g} hàng, sang phải ${gain} cột</b>. ${c ? "Vẫn đi từ hàng dưới lên." : "Đi từ hàng dưới lên, để không cách nào thêm nó hai lần."}`, `Every old choice may add this crime: <b>${pl(g, "row", "rows")} down, ${pl(gain, "column", "columns")} right</b>. ${c ? "Again work from the bottom row up." : "Work from the bottom row up, so that no choice adds it twice."}`], { ...use, ...shot(), lines: [2, 3, 4] }]);
      for (let m = n; m >= g; m--) {
        const src = dp[m - g], row = dp[m], moves = [];
        for (let p = P; p >= 0; p--) if (src[p]) {
          const q = Math.min(P, p + gain), was = row[q];
          row[q] = (was + src[p]) % MOD;
          if (short) moves.push({ p, q, add: src[p], was, now: row[q] });
        }
        if (!moves.length) continue;
        const cap = moves.find((v) => v.p + gain > P), total = moves.reduce((s, v) => s + v.add, 0);
        solve.push([[`Hàng ${m} nhận từ hàng ${m - g}`, `Row ${m} takes from row ${m - g}`], [`${total} cách chọn đang dùng ${m - g} người, thêm phi vụ ${c + 1} thì dùng <b>${m} người</b>. ${cap ? `Lời ${cap.p} + ${gain} = ${cap.p + gain}, vượt mức ${P} nên <b>dừng ở cột cuối</b>.` : `Lời tăng thêm ${gain}, và số cách chọn được <b>cộng vào</b> ô đích.`}`, `${pl(total, "choice uses", "choices use")} ${ppl(m - g)}. Adding crime ${c + 1} makes it <b>${m}</b>. ${cap ? `Profit ${cap.p} + ${gain} = ${cap.p + gain} is past ${P}, so it <b>stops in the last column</b>.` : `Profit grows by ${gain}, and the counts are <b>added</b> to the target cell${moves.length === 1 ? "" : "s"}.`}`], { ...use, ...shot(), from: m - g, to: m, moves, calc: moves.map((v) => ({ c: "red", t: `dp[${m}][${v.q}] = ${v.was} + ${v.add} = <strong>${v.now}</strong>` })), lines: [4, 5, 6, 7] }]);
      }
      if (!short) solve.push([[`${who[0]}: ${g} người, lời ${gain}`, `${who[1]}: ${ppl(g)}, profit ${gain}`], ["Danh sách dài nên mỗi phi vụ được làm gọn trong một bước.", "The list is long, so each crime takes one step here."], { ...use, lines: [2, 4, 5, 6, 7] }]);
    }
    let answer = 0;
    for (let m = 0; m <= n; m++) answer = (answer + dp[m][P]) % MOD;
    const good = sets.filter((s) => s.good);
    if (k <= 10 && good.length !== answer) throw new Error("the table differs from listing every choice");
    const pick = good.find((s) => s.ids.length) || sets.find((s) => s.ids.length === 1), names = (s) => s.ids.map((i) => i + 1).join(" + ");

    push(0, [`${n} người, ${pl(k, "phi vụ", "phi vụ")}`, `${ppl(n)}, ${pl(k, "crime", "crimes")}`], ["Mỗi phi vụ cần một số người và đem về một khoản lời. Mỗi người chỉ tham gia <b>nhiều nhất một phi vụ</b>.", "Each crime needs some people and brings some profit. One person can join <b>at most one crime</b>."], {});
    push(0, ["Hãy đếm các cách chọn hợp lệ", "Count the valid choices"], [`Chọn vài phi vụ, hoặc không chọn gì. Hợp lệ khi dùng <b>không quá ${n} người</b> và lời <b>ít nhất ${P}</b>.${pick ? ` Ví dụ chọn phi vụ ${names(pick)}: ${pick.m} người, lời ${pick.p}, ${pick.good ? "hợp lệ" : "không hợp lệ"}.` : ""}`, `Choose some crimes, or none. A choice is valid if it uses <b>at most ${ppl(n)}</b> and earns <b>at least ${P}</b>.${pick ? ` For example ${pick.ids.length > 1 ? "crimes" : "crime"} ${names(pick)}: ${ppl(pick.m)}, profit ${pick.p}, ${pick.good ? "valid" : "not valid"}.` : ""}`], { pick: pick && pick.ids });
    if (k <= 10) push(0, [`${good.length} trên ${sets.length} cách là hợp lệ`, `${good.length} of ${sets.length} choices ${good.length === 1 ? "is" : "are"} valid`], [`Mỗi thẻ là một cách chọn, ghi số người và tiền lời. Ta cần <b>đếm</b> các thẻ có dấu ✓: ${good.length}.`, `Each card is one choice, with its people and profit. We need the <b>number</b> of cards marked ✓: ${good.length}.`], { sets: true });

    push(1, ["Cứ liệt kê mọi cách chọn?", "Just list every choice?"], [`${k} phi vụ có ${k <= 10 ? `2^${k} = ${2 ** k}` : `2^${k}`} cách chọn. Đề cho tới 100 phi vụ: <b>2^100</b> cách, một số có 31 chữ số. Không thể xét hết.`, `${pl(k, "crime gives", "crimes give")} ${k <= 10 ? `2^${k} = ${2 ** k}` : `2^${k}`} choices. The problem allows 100 crimes: <b>2^100</b> choices, a number with 31 digits. No way to check them all.`], { sets: true });
    let pair;
    for (const x of sets) for (const y of sets) if (!pair && x.m === y.m && x.m <= n && x.p < P && y.p >= P) pair = [x, y];
    push(1, ["Chỉ nhớ số người thì chưa đủ", "Remembering people alone is not enough"], pair ? [`Hai cách chọn viền dày đều dùng ${pair[0].m} người, nhưng lời ${pair[0].p} và ${pair[1].p}: một cách thiếu, một cách đủ. Gộp chung sẽ đếm sai. Phải nhớ <b>cả tiền lời</b>.`, `The two choices with a thick edge both use ${ppl(pair[0].m)}, but earn ${pair[0].p} and ${pair[1].p}: one falls short, one is enough. Lumping them together miscounts. Remember <b>profit too</b>.`] : ["Hai cách chọn có thể dùng cùng số người mà lời khác nhau: một cách đủ, một cách thiếu. Vì vậy phải nhớ <b>cả tiền lời</b>.", "Two choices can use the same number of people yet earn different profits: one is enough, the other is not. So remember <b>profit too</b>."], { sets: true, pair: pair && pair.map((x) => x.s) });

    push(2, ["Gom các cách chọn giống nhau", "Group choices that look alike"], [`Ô ở hàng m, cột p là <b>số cách chọn</b> dùng đúng m người và lời p. Phi vụ sau chỉ cần biết hai số đó, không cần biết đã chọn những gì.`, `The cell in row m, column p holds the <b>number of choices</b> with exactly m people and profit p. Later crimes need only those two numbers, not what was chosen.`], { ...first, dp: first.dp && first.dp.map((r) => r.map(() => 0)), lines: [0] });
    push(2, [`Lời từ ${P} trở lên: chung một cột`, `Profit ${P} or more: one column`], [`Đã đủ ${P} thì lời thêm cũng không đổi gì, nên cột cuối là <b>≥ ${P}</b>. Không có nó, bảng cần tới 10 000 cột. Lúc đầu có 1 cách: không chọn gì.`, `Once ${P} is reached, extra profit changes nothing, so the last column means <b>≥ ${P}</b>. Without it the table could need 10,000 columns. At the start there is 1 choice: nothing.`], { ...first, cap: true, start: true, lines: [0, 1] });
    for (const [title, text, extra] of solve) push(2, title, text, extra);
    const col = dp.map((r) => r[P]), sum = short ? `${col.join(" + ")} = ` : "";
    push(2, ["Cộng cột cuối", "Add up the last column"], [`Cột <b>≥ ${P}</b> chứa mọi cách chọn đủ lời. Hàng nào cũng dùng không quá ${n} người, nên cộng cả cột: ${sum}<b>${answer}</b>.`, `Column <b>≥ ${P}</b> holds every choice that earns enough. No row uses more than ${ppl(n)}, so add the whole column: ${sum}<b>${answer}</b>.`], { ...shot(), cap: true, sum: true, lines: [8] });

    push(3, [`Đáp án: ${answer}`, `The answer: ${answer}`], [`Có <b>${answer}</b> cách chọn hợp lệ${k <= 10 ? ", đúng bằng số thẻ ✓ khi liệt kê" : " (đã lấy dư cho 1 000 000 007)"}. Bảng ra kết quả mà không cần liệt kê cách nào.`, `There ${answer === 1 ? "is" : "are"} <b>${answer}</b> valid ${answer === 1 ? "choice" : "choices"}${k <= 10 ? `, the same as the ${good.length === 1 ? "card" : "cards"} marked ✓` : " (modulo 1,000,000,007)"}. The table found this without listing any.`], { sets: true, lines: [8] });
    push(3, ["Chi phí", "Cost"], ["Mỗi phi vụ quét bảng một lần: <b>O(k · n · minProfit)</b>, nhiều nhất khoảng 1 triệu phép cộng. Chỉ giữ một bảng: <b>O(n · minProfit)</b> bộ nhớ.", "Each crime sweeps the table once: <b>O(k · n · minProfit)</b>, about 1 million additions at most. Only one table is kept: <b>O(n · minProfit)</b> memory."], { ...shot(), cap: true, sum: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Đếm cách chọn có giới hạn là bài <b>cái túi 0/1</b>. Nếu điều kiện là “ít nhất”, hãy <b>gộp mọi giá trị đã đủ vào một cột</b>.", "Counting choices under a limit is a <b>0/1 knapsack</b>. When the condition is “at least”, <b>merge every value that is enough into one column</b>."], { ...shot(), cap: true, sum: true });
    return { n, P, group, profit, sets, answer, steps };
  },

  draw(st, g, { n, P, group, profit, sets }) {
    const { W } = g, k = group.length;
    if (k > 4 || n > 12 || P > 12) return;
    const wide = W >= 640, cw = Math.min(wide ? 150 : 110, (W - 4) / k), x0 = (W - cw * k) / 2;
    group.forEach((m, i) => {
      const x = x0 + (i + .5) * cw, now = st.crime === i || st.pick && st.pick.includes(i), past = st.crime > i, c = now ? "red" : "g1";
      g.box("k" + i, x, 37, cw - 8, 70, { c, fill: now ? "tint" : "pane", on: now, edge: 1.5, dim: past && .5 });
      g.text("ka" + i, x, 16, [`phi vụ ${i + 1}`, `crime ${i + 1}`], { size: 14, c, bold: true, dim: past && .5 });
      g.text("kb" + i, x, 37, [`${m} người`, `${m} ${m === 1 ? "person" : "people"}`], { size: 15, c: "ink", dim: past && .5 });
      g.text("kc" + i, x, 57, [`lời ${profit[i]}`, `profit ${profit[i]}`], { size: 15, c: "ink", dim: past && .5 });
    });
    const top = 92;
    if (st.sets) {
      const cols = wide ? Math.min(8, sets.length) : 4, sw = Math.min(wide ? 118 : 86, (W - 2) / cols), sh = 64, sx = (W - sw * cols) / 2;
      sets.forEach((s, i) => {
        const x = sx + (i % cols + .5) * sw, y = top + 26 + Math.floor(i / cols) * (sh + 5), thick = st.pair && st.pair.includes(s.s);
        const c = s.good ? "g2" : "soft";
        g.box("s" + s.s, x, y, sw - 6, sh, { c, fill: s.good ? "tint" : "pane", on: thick, edge: s.good ? 1.8 : 1 });
        g.text("sa" + s.s, x, y - 18, s.ids.length ? s.ids.map((v) => v + 1).join(" + ") + (s.good ? " ✓" : "") : ["không chọn" + (s.good ? " ✓" : ""), "none" + (s.good ? " ✓" : "")], { size: s.ids.length ? 15 : 13, c: s.good ? "g2" : "ink", bold: true });
        g.text("sb" + s.s, x, y + 1, [`${s.m} người`, `${s.m} ${s.m === 1 ? "person" : "people"}`], { size: 13.5, c: s.m > n ? "red" : "ink", bold: s.m > n });
        g.text("sc" + s.s, x, y + 19, [`lời ${s.p}`, `profit ${s.p}`], { size: 13.5, c: s.p < P ? "red" : "ink", bold: s.p < P });
      });
      g.text("sl", W / 2, top + 26 + Math.ceil(sets.length / cols) * (sh + 5) - 16, [`chữ đỏ: quá ${n} người, hoặc lời chưa tới ${P}`, `red words: over ${n} people, or profit below ${P}`], { size: 14 });
      return;
    }
    if (!st.dp) return;
    const tw = Math.min(wide ? 84 : 58, (W - 90) / (P + 1)), th = Math.min(42, 240 / (n + 1)), side = wide ? 92 : 78, tx = (W - side - tw * (P + 1)) / 2 + side - (wide ? 46 : 0), ty = top + 46, X = (p) => tx + (p + .5) * tw, Y = (m) => ty + (m + .5) * th, bh = th - 14;
    g.text("hp", X(P / 2), top + 8, ["tiền lời p", "profit p"], { size: 15, bold: true });
    for (let p = 0; p <= P; p++) g.text("p" + p, X(p), top + 31, p === P ? `≥ ${P}` : String(p), { size: 15, c: p === P && st.cap ? "g2" : "soft", bold: p === P });
    if (st.cap) g.box("cap", X(P), ty + th * (n + 1) / 2, tw + 1, th * (n + 1) + 2, { c: "g2", fill: "none", layer: 2, edge: 3 });
    for (let m = 0; m <= n; m++) {
      const c = st.to === m ? "red" : st.from === m ? "g0" : "soft";
      g.text("m" + m, tx - 10, Y(m), [`${m} người`, `${m} ${m === 1 ? "person" : "people"}`], { size: 14.5, c, bold: c !== "soft", a: "end" });
      for (let p = 0; p <= P; p++) {
        const v = st.dp[m][p], src = st.from === m && v > 0, dst = st.to === m && st.moves.some((q) => q.q === p), fin = st.sum && p === P;
        g.box(`c${m}-${p}`, X(p), Y(m), tw - 8, bh, { t: String(v), size: Math.min(18, bh * .68), c: dst ? "red" : src ? "g0" : fin ? "g2" : st.start && v ? "g0" : v ? "soft" : "line", fill: dst || src || fin || v ? "tint" : "pane", on: dst || st.start && v > 0, edge: src ? 2 : 1, ink: v ? "ink" : "soft" });
      }
    }
    (st.moves || []).forEach((v) => g.line(`a${st.crime}-${st.to}-${v.p}`, X(v.p), Y(st.from) + bh / 2 + 1, X(v.q) - (v.q > v.p ? 6 : 0), Y(st.to) - bh / 2 - 2, { c: "red", w: 2.5, bend: st.to - st.from > 1 ? 9 : 0, arrow: true, layer: 2 }));
  },
};
