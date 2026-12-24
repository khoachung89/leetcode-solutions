const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 887, Super Egg Drop. A building is split at the floor where an egg is dropped: the floors below if it breaks, the floors above if it survives, and a table of moves by eggs counts how many floors can be settled. Viewers play, pause, step or scrub, switch language, change speed and try random buildings. It reads like a dynamic programming visualizer for the egg drop puzzle.",
  samples: {
    main: { name: ["2 trứng, 10 tầng", "2 eggs, 10 floors"], input: [2, 10] },
    three: { name: ["3 trứng, 14 tầng", "3 eggs, 14 floors"], input: [3, 14] },
    one: { name: ["Chỉ 1 trứng", "Only 1 egg"], input: [1, 5] },
  },
  random() { const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), k = R(1, 3); return [k, k === 1 ? R(2, 6) : R(3, k === 2 ? 15 : 14)]; },
  code: [
    "cover = [0] * (k + 1)",
    "moves = 0",
    "while cover[k] < n:",
    "    moves += 1",
    ["    # j đi từ lớn xuống: cover[j - 1] vẫn là của lượt trước", "    # j goes downwards: cover[j - 1] is still the previous move's"],
    "    for j in range(k, 0, -1):",
    ["        # vỡ: j - 1 trứng lo phía dưới; không vỡ: j trứng lo phía trên", "        # broken: j - 1 eggs below; survived: j eggs above"],
    "        cover[j] = cover[j - 1] + cover[j] + 1",
    "return moves",
  ],

  record([k, n]) {
    const steps = [], small = n <= 20 && k <= 4, pl = (v, w) => `${v} ${w}${v === 1 ? "" : "s"}`, eg = (v) => pl(v, "egg"), fl = (v) => pl(v, "floor"), mv = (v) => pl(v, "drop");
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), solve = [];
    // cols[m][j]: floors settled with m drops and j eggs, kept for the picture.
    const cover = new Array(k + 1).fill(0), cols = [[...cover]];
    let moves = 0;
    const table = (extra) => ({ table: cols.map((c) => [...c]), ...extra });
    while (cover[k] < n) {
      moves++;
      const old = [...cover];
      if (small) cols.push(new Array(k + 1).fill(null)), cols[moves][0] = 0;
      for (let j = k; j > 0; j--) {
        const below = cover[j - 1], above = cover[j];
        cover[j] = below + above + 1;
        if (!small) continue;
        cols[moves][j] = cover[j];
        if (moves > 1) solve.push([[`${moves} lượt, ${j} trứng: ${cover[j]} tầng`, `${mv(moves)}, ${eg(j)}: ${fl(cover[j])}`], j === 1 ? [`Chỉ có 1 trứng, vỡ là hết, nên phải thả từ <b>tầng 1</b>. Nếu không vỡ, còn ${moves - 1} lượt lo được ${above} tầng phía trên.`, `With 1 egg a break ends it, so drop from <b>floor 1</b>. If it survives, the remaining ${mv(moves - 1)} ${moves === 2 ? "settles" : "settle"} ${fl(above)} above.`] : [`Thả ở <b>tầng ${below + 1}</b>. Vỡ: ${j - 1} trứng lo ${below} tầng dưới. Không vỡ: ${j} trứng lo ${above} tầng trên. Cả hai đều còn ${moves - 1} lượt.`, `Drop from <b>floor ${below + 1}</b>. Broken: ${eg(j - 1)} for ${fl(below)} below. Survived: ${eg(j)} for ${fl(above)} above. Either way ${mv(moves - 1)} ${moves === 2 ? "is" : "are"} left.`], table({ m: moves, j, below, above, calc: [{ c: "red", t: `${below} + ${above} + 1 = <strong>${cover[j]}</strong>` }], lines: [4, 5, 6, 7] })]);
      }
      if (!small) continue;
      const enough = cover[k] >= n;
      if (moves === 1) solve.push([["1 lượt: chỉ xét được 1 tầng", "1 drop settles only 1 floor"], [`Thả một lần thì biết được đúng một tầng, dù có bao nhiêu trứng. ${enough ? `Vậy là đủ cho ${n} tầng.` : `1 &lt; ${n}, cần thêm lượt.`}`, `One drop tells us about exactly one floor, however many eggs we have. ${enough ? `That is enough for ${fl(n)}.` : `1 &lt; ${n}, so allow more drops.`}`], table({ m: 1, check: true, lines: [2, 3, 5, 7] })]);
      else solve.push([enough ? [`${cover[k]} ≥ ${n}: đủ rồi`, `${cover[k]} ≥ ${n}: enough`] : [`${cover[k]} < ${n}: thêm một lượt`, `${cover[k]} < ${n}: one more drop`], enough ? [`${moves} lượt lo được ${cover[k]} tầng, còn ${moves - 1} lượt chỉ được ${old[k]}. Vậy <b>${moves}</b> là số lượt ít nhất.`, `${mv(moves)} settle ${fl(cover[k])}, while ${mv(moves - 1)} ${moves === 2 ? "settles" : "settle"} only ${old[k]}. So <b>${moves}</b> is the fewest.`] : [`Với ${k} trứng, ${moves} lượt mới lo được <b>${cover[k]} tầng</b>, tòa nhà có ${n} tầng.`, `With ${eg(k)}, ${mv(moves)} settle only <b>${fl(cover[k])}</b> and the building has ${n}.`], table({ m: moves, check: true, lines: [2] })]);
    }
    if (!small) solve.push([[`Tăng dần tới ${moves} lượt`, `Grow up to ${mv(moves)}`], [`Bảng quá lớn để vẽ. Chạy vòng lặp tới khi ${k} trứng lo được ít nhất ${n} tầng: cần <b>${moves}</b> lượt.`, `The table is too big to draw. Loop until ${eg(k)} settle at least ${fl(n)}: it takes <b>${moves}</b>.`], { lines: [2, 3, 5, 7] }]);
    const answer = moves;

    // The plan when the egg survives, and the check against the direct table.
    const plan = [];
    let half = 0;
    if (small) {
      for (let at = 0, left = moves; at < n; left--) { at = Math.min(n, at + cols[left - 1][k - 1] + 1); plan.push(at); }
      const best = [new Array(n + 1).fill(0).map((_, i) => i ? Infinity : 0)], mid = [best[0]];
      for (let e = 1; e <= k; e++) {
        best.push([0]); mid.push([0]);
        for (let f = 1; f <= n; f++) {
          let b = Infinity;
          for (let x = 1; x <= f; x++) b = Math.min(b, 1 + Math.max(best[e - 1][x - 1], best[e][f - x]));
          best[e][f] = b;
          const x = f + 1 >> 1;
          mid[e][f] = e === 1 ? f : 1 + Math.max(mid[e - 1][x - 1], mid[e][f - x]);
        }
      }
      if (best[k][n] !== answer) throw new Error("the table differs from trying every floor");
      half = mid[k][n];
    }
    const f = Math.max(1, Math.round(n * .6)), c = n + 1 >> 1;

    push(0, [`Tòa nhà ${n} tầng, ${k} quả trứng`, `A building with ${fl(n)}, ${eg(k)}`], [`Có một tầng f mà ta chưa biết: thả từ tầng f trở xuống trứng <b>không vỡ</b>, cao hơn thì <b>vỡ</b>. Hình vẽ thử với f = ${f}.`, `There is an unknown floor f: dropped from f or lower an egg <b>survives</b>, from higher it <b>breaks</b>. The picture tries f = ${f}.`], { f });
    push(0, ["Trứng vỡ thì mất, chưa vỡ dùng tiếp", "A broken egg is gone, a whole one is reused"], [`f có thể là bất kỳ số nào từ 0 đến ${n}. Ta phải tìm ra <b>chính xác f</b>, và chỉ có ${k} quả trứng.`, `f can be anything from 0 to ${n}. We must find <b>exactly which</b>, with only ${eg(k)}.`], { f });
    push(0, ["Ít lượt nhất cho trường hợp xấu nhất", "Fewest drops in the worst case"], [`Hỏi: cần ít nhất bao nhiêu lượt thả để <b>chắc chắn</b> tìm ra f, dù xui tới đâu? Ở đây đáp án là <b>${answer}</b>.`, `Question: how many drops <b>guarantee</b> finding f, however unlucky we are? Here the answer is <b>${answer}</b>.`], {});

    push(1, ["Cứ thả ở giữa như tìm nhị phân?", "Drop from the middle, as in binary search?"], !small ? ["Nếu vỡ, ta mất một trứng mà bên dưới vẫn còn nhiều tầng. Khi chỉ còn 1 trứng, phải leo <b>từng tầng một</b>.", "If it breaks, an egg is gone and many floors remain below. With a single egg we must climb <b>one floor at a time</b>."] : k === 1 ? [`Thả ở tầng ${c} mà vỡ thì hết trứng, ${c > 1 ? `${c - 1} tầng bên dưới <b>không bao giờ biết được</b>` : "may là bên dưới không còn tầng nào"}. Với 1 trứng, phải leo từng tầng.`, `If it breaks at floor ${c} no egg is left, ${c > 1 ? `and the ${fl(c - 1)} below <b>stay${c === 2 ? "s" : ""} unknown</b>` : "though luckily nothing lies below"}. With 1 egg we must climb floor by floor.`] : half > answer ? [`Thả ở tầng ${c} mà vỡ, ${k === 2 ? `trứng cuối phải leo <b>từng tầng</b> qua ${c - 1} tầng dưới` : `chỉ còn ${k - 1} trứng cho ${c - 1} tầng dưới`}. Luôn thả ở giữa thì xấu nhất mất <b>${half} lượt</b>, không phải ${answer}.`, `If it breaks at floor ${c}, ${k === 2 ? `the last egg must climb the ${fl(c - 1)} below <b>one by one</b>` : `only ${eg(k - 1)} remain for the ${fl(c - 1)} below`}. Always using the middle costs <b>${half}</b> in the worst case, not ${answer}.`] : [`Ở đây thả giữa cũng mất ${half} lượt, nhưng đó là may. Với 2 trứng và 100 tầng, thả ở tầng 50 mà vỡ thì phải leo 49 tầng: <b>50 lượt</b>, trong khi 14 là đủ.`, `Here the middle also needs ${half}, but that is luck. With 2 eggs and 100 floors, a break at floor 50 leaves 49 floors to climb: <b>50 drops</b>, when 14 are enough.`], small ? { below: c - 1, above: n - c, mid: true } : {});
    push(1, ["Thử hết mọi tầng để thả?", "Try every floor to drop from?"], ["Tính số lượt cho từng cặp (trứng, tầng), mỗi cặp thử mọi tầng thả. Với 100 trứng và 10\u00a0000 tầng là khoảng <b>5 tỷ</b> phép thử.", "Work out the drops for each pair (eggs, floors), trying every floor each time. With 100 eggs and 10,000 floors that is about <b>5 billion</b> tries."], {});

    push(2, ["Lật ngược câu hỏi", "Turn the question around"], ["Thay vì “n tầng cần mấy lượt?”, hãy hỏi: <b>m lượt và j trứng lo được nhiều nhất mấy tầng?</b> Tăng m dần cho tới khi đủ n tầng.", "Instead of “how many drops for n floors?”, ask: <b>how many floors can m drops and j eggs settle?</b> Raise m until it covers n."], { lines: [0, 1, 2] });
    if (small) {
      const b = moves > 1 ? cols[moves - 1][k - 1] : 0, a = moves > 1 ? cols[moves - 1][k] : 0;
      push(2, ["Một lần thả chia đôi tòa nhà", "One drop splits the building"], [`Trứng vỡ thì chỉ còn lo <b>phía dưới</b>, với ít đi một trứng. Không vỡ thì chỉ lo <b>phía trên</b>, vẫn đủ trứng. Cộng thêm 1 là chính tầng vừa thả.`, "If it breaks, only the floors <b>below</b> matter, with one egg fewer. If not, only those <b>above</b>, with every egg left. Plus 1 for the floor itself."], { below: b, above: a, lines: [6, 7] });
      push(2, ["0 lượt thì chưa biết gì", "With 0 drops we know nothing"], ["Bảng ghi số tầng lo được: mỗi <b>hàng</b> là số trứng, mỗi <b>cột</b> là số lượt. Cột 0 toàn số 0. Đoạn code chỉ cần giữ cột mới nhất.", "The table holds the floors we can settle: <b>rows</b> are eggs, <b>columns</b> are drops. Column 0 is all zeros. The code keeps only the newest column."], { table: [cols[0]], m: 0, lines: [0, 1] });
    }
    for (const [title, text, extra] of solve) push(2, title, text, extra);

    const end = small ? { table: cols, m: moves, check: true } : {};
    if (small) {
      push(3, ["Nếu trứng cứ không vỡ", "If the egg keeps surviving"], [`Thả lần lượt ở tầng <b>${plan.join(", ")}</b>. ${k > 1 && plan.length > 2 ? "Các bước nhảy ngắn dần, vì số lượt còn lại cũng ít dần." : k === 1 ? "Mỗi lần chỉ lên được một tầng." : "Như vậy là tới tầng trên cùng."}`, `Drop from floor <b>${plan.join(", ")}</b>. ${k > 1 && plan.length > 2 ? "The jumps never get longer, because fewer drops remain." : k === 1 ? "Each drop climbs a single floor." : "That already reaches the top."}`], { plan, table: cols, m: moves });
    }
    push(3, [`Đáp án: ${answer} lượt`, `The answer: ${mv(answer)}`], small && k > 1 && plan[0] > 1 ? [`Nếu vỡ ngay ở tầng ${plan[0]}: đã dùng 1 lượt, còn ${moves - 1} lượt và ${k - 1} trứng, đủ cho ${plan[0] - 1} tầng dưới. Luôn xong trong <b>${answer}</b> lượt.`, `If it breaks right at floor ${plan[0]}: 1 drop is used, and ${mv(moves - 1)} with ${eg(k - 1)} can settle the ${fl(plan[0] - 1)} below. Always done within <b>${answer}</b>.`] : [`Với ${k} trứng và ${n} tầng, <b>${answer}</b> lượt luôn đủ, và ít hơn thì không chắc chắn được.`, `With ${eg(k)} and ${fl(n)}, <b>${answer}</b> always ${answer === 1 ? "is" : "are"} enough, and fewer cannot guarantee it.`], { ...end, ...(small ? { below: plan[0] - 1, above: n - plan[0] } : {}), lines: [8] });
    push(3, ["Chi phí", "Cost"], ["Mỗi lượt cập nhật k ô: <b>O(k · m)</b> với m là đáp án. Có 100 trứng và 10\u00a0000 tầng thì m chỉ là 14. Bộ nhớ <b>O(k)</b>.", "Each drop updates k cells: <b>O(k · m)</b>, where m is the answer. With 100 eggs and 10,000 floors m is only 14. Memory is <b>O(k)</b>."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi “cần ít nhất bao nhiêu lượt cho n” khó tính, hãy <b>đổi chỗ đáp án và dữ kiện</b>: với m lượt thì làm được nhiều nhất bao nhiêu?", "When “fewest moves for n” is hard, <b>swap the answer and the input</b>: how much can be done with m moves?"], end);
    return { k, n, size: Math.max(n, small ? cols[moves][k] : 0), cols: moves + 1, answer, steps };
  },

  draw(st, g, { k, n, size, cols }) {
    const { W } = g;
    if (n > 20 || k > 4) return;
    const wide = W >= 700, big = W >= 900, fh = Math.min(28, (wide ? 300 : 226) / size), bw = wide ? 120 : 80, bx = big ? 240 : wide ? 230 : 84, ground = 14 + fh * size, Y = (i) => ground - (i - .5) * fh, rx = bx + bw / 2 + 12;
    const split = st.below !== undefined, drop = split ? st.below + 1 : 0, top = split ? drop + st.above : 0;
    // The building, floor 1 at the bottom. Floors beyond n are outlined only.
    for (let i = 1; i <= size; i++) {
      const step = st.plan ? st.plan.indexOf(i) : -1, real = i <= n;
      if (!real && i > top) continue;
      const c = split ? i === drop ? "red" : i < drop ? "g0" : i <= top ? "g1" : "line" : step >= 0 ? "red" : st.f ? i <= st.f ? "g2" : "g3" : "line";
      g.box("f" + i, bx, Y(i), bw, fh - 2, { t: String(i), size: Math.min(16, Math.max(13, fh * .62)), c, fill: c === "line" ? "pane" : "tint", on: i === drop || step >= 0, r: 3, dash: !real });
      if (step >= 0) g.text("p" + step, rx + 15, Y(i), [`lượt ${step + 1}`, `drop ${step + 1}`], { a: "start", size: Math.min(15, fh), bold: true, c: "red" });
    }
    g.line("gr", bx - bw / 2 - 40, ground + 2, bx + bw / 2 + 30, ground + 2, { c: "soft", w: 3 });
    if (big || !st.table) g.text("bl", bx, ground + 18, [`${n} tầng`, `${n} floor${n === 1 ? "" : "s"}`], { size: 14.5, bold: true });
    const words = (key, i, w, c) => g.text(key, rx + 15, Y(i), w, { a: "start", size: wide ? 16 : 14, bold: true, c });
    const eggs = (v) => [`${v} trứng`, `${v} egg${v === 1 ? "" : "s"}`], fl = (v, where) => [`${v} tầng ${where[0]}`, wide ? `${v} floor${v === 1 ? "" : "s"} ${where[1]}` : `${v} ${where[1]}`];
    const both = (a, b, s) => [0, 1].map((l) => a[l] + s + b[l]);
    if (split) {
      const e = st.j || k, left = both(eggs(e - 1), fl(st.below, ["dưới", "below"]), ", "), right = both(eggs(e), fl(st.above, ["trên", "above"]), ", ");
      if (st.below) words("lw", (1 + st.below) / 2, both(["vỡ: ", "broken: "], left, ""), "g0");
      words("dw", drop, ["thả ở đây", "drop here"], "red");
      if (st.above) words("uw", drop + (1 + st.above) / 2, both(["không vỡ: ", "survived: "], right, ""), "g1");
    } else if (st.f) {
      words("lw", (1 + st.f) / 2, ["không vỡ", "survives"], "g2");
      if (st.f < n) words("uw", st.f + (1 + n - st.f) / 2, ["vỡ", "breaks"], "g3");
      if (st.f > 2) g.text("fw", bx - bw / 2 - 8, Y(st.f), `f = ${st.f}`, { a: "end", size: 15, bold: true, c: "g2" });
    }
    // The egg in hand at the floor it is dropped from, the others waiting on the ground.
    const at = split ? drop : st.plan ? st.plan[0] : 0, have = split && st.j ? st.j : k;
    for (let i = 0; i < have; i++) {
      const up = at && i === 0;
      g.box("egg" + i, up ? rx : bx - bw / 2 - 12 - i * 13, up ? Y(at) : ground - 9, 11, 15, { c: "g4", fill: "solid", r: 6, layer: 2 });
    }
    const low = ground + (big || !st.table ? 26 : 6);
    if (!st.table) { g.text("floor", 0, low, ""); return; }
    // Floors settled, by drops and eggs.
    const lab = 62, cw = Math.min(big ? 58 : 46, ((big ? 480 : W) - lab - 6) / cols), rh = big ? 46 : 32, tx = big ? 580 + lab + (480 - lab - cw * cols) / 2 : (W - lab - cw * cols) / 2 + lab, ty = big ? 84 : low + 44, C = (m) => tx + (m + .5) * cw, R = (j) => ty + (j - .5) * rh;
    g.text("th", big ? tx + cw * cols / 2 : W / 2, ty - (big ? 52 : 31), ["số tầng lo được, theo số lượt thả", "floors settled, by number of drops"], { size: big ? 16 : 14.5, bold: true });
    for (let m = 0; m < cols; m++) g.text("m" + m, C(m), ty - (big ? 20 : 9), String(m), { size: 14.5, c: st.m === m ? "red" : "soft", bold: st.m === m });
    for (let j = 1; j <= k; j++) {
      g.text("j" + j, tx - 8, R(j), eggs(j), { a: "end", size: 15, bold: st.j === j, c: st.j === j ? "red" : "soft" });
      for (let m = 0; m < cols; m++) {
        const v = st.table[m] && st.table[m][j], known = v !== null && v !== undefined, now = st.m === m && (st.j === j || st.check && (j === k || m === 1)), lower = st.j > 1 && m === st.m - 1 && j === st.j - 1, upper = st.j && m === st.m - 1 && j === st.j, win = st.check && now && j === k && v >= n;
        g.box(`c${m}-${j}`, C(m), R(j), cw - 6, rh - 6, { t: known ? String(v) : "", size: big ? 19 : 16, c: win ? "g2" : now ? "red" : lower ? "g0" : upper ? "g1" : "line", fill: win || now || lower || upper ? "tint" : known ? "pane" : "none", on: now });
      }
    }
    const note = big || k < 3, tb = ty + rh * k + (note ? 14 : -4);
    if (note) g.text("tn", big ? tx + cw * cols / 2 : W / 2, tb, [`cần ít nhất ${n} ở hàng ${k} trứng`, `the ${k}-egg row must reach ${n}`], { size: 14.5 });
    g.text("floor", 0, Math.max(low, tb), "");
  },
};
