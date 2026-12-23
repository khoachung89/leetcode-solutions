const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 321, Create Maximum Number. A monotonic stack picks the best digits of one array, two picks are merged by comparing what remains of each, and every way to split k is tried. Viewers play, pause, step or scrub, switch language, change speed and try random digits. It reads like a greedy and monotonic stack visualizer.",
  limit: 160,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 4, 6, 5], [9, 1, 2, 5, 8, 3], 5] },
    tie: { name: ["Đầu bằng nhau", "Equal fronts"], input: [[6, 7], [6, 0, 4], 5] },
    nines: { name: ["Hai số 9", "Two nines"], input: [[3, 9], [8, 9], 3] },
  },
  random() {
    const row = () => Array.from({ length: 2 + Math.floor(Math.random() * 4) }, () => Math.floor(Math.random() * 10)), a = row(), b = row();
    return [a, b, Math.min(a.length + b.length, 3 + Math.floor(Math.random() * 3))];
  },
  code: [
    ["def pick(nums, t):               # t chữ số lớn nhất", "def pick(nums, t):               # the best t digits"],
    "    drop = len(nums) - t; stack = []",
    "    for x in nums:",
    "        while drop and stack and stack[-1] < x:",
    "            stack.pop(); drop -= 1",
    "        stack.append(x)",
    "    return stack[:t]",
    "def merge(a, b):",
    "    while a or b:",
    ["        side = a if a > b else b   # so cả phần còn lại", "        side = a if a > b else b   # compare all that is left"],
    "        out.append(side.pop(0))",
    "for i in range(max(0, k - n), min(k, m) + 1):",
    "    best = max(best, merge(pick(A, i), pick(B, k - i)))",
  ],

  record([A, B, k]) {
    const m = A.length, n = B.length, row = { a: A, b: B }, NAME = { a: "A", b: "B" }, steps = [];
    const digits = (side, idx) => idx.map((i) => row[side][i]), word = (d) => d.length ? d.join("") : "∅", bold = (d) => `<b>${word(d)}</b>`;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });
    // Largest list first; a longer list beats its own beginning, as in Python.
    const cmp = (x, y) => { for (let i = 0; i < x.length && i < y.length; i++) if (x[i] !== y[i]) return x[i] - y[i]; return x.length - y.length; };
    const pick = (side, t, log) => {
      const stack = [];
      let drop = row[side].length - t;
      row[side].forEach((x, i) => {
        const popped = [], before = drop;
        while (drop && stack.length && row[side][stack[stack.length - 1]] < x) { popped.push(stack.pop()); drop--; }
        const top = stack[stack.length - 1];
        stack.push(i);
        log?.({ i, x, popped, before, drop, top: top === undefined ? null : row[side][top], stack: [...stack] });
      });
      return stack.slice(0, t);
    };
    const merge = (pa, pb, log) => {
      const out = [];
      let i = 0, j = 0;
      while (i < pa.length || j < pb.length) {
        const x = digits("a", pa.slice(i)), y = digits("b", pb.slice(j)), c = cmp(x, y);
        out.push(c > 0 ? ["a", pa[i++]] : ["b", pb[j++]]);
        log?.({ x, y, c, out: [...out], pa: pa.slice(i), pb: pb.slice(j) });
      }
      return out;
    };
    const values = (out) => out.map(([s, i]) => row[s][i]);

    const splits = [];
    let best = null;
    for (let i = Math.max(0, k - n); i <= Math.min(k, m); i++) {
      const pa = pick("a", i), pb = pick("b", k - i), out = merge(pa, pb), v = values(out);
      splits.push({ i, pa, pb, out, v, old: best && best.v });
      if (!best || cmp(v, best.v) > 0) { best = splits[splits.length - 1]; best.wins = true; }
    }

    push(0, [`Ghép số ${k} chữ số lớn nhất`, `Build the largest ${k}-digit number`], [`Chọn đúng <b>${k}</b> chữ số từ hai mảng A và B rồi ghép thành một số. Hãy làm cho số đó <b>lớn nhất</b>.`, `Choose exactly <b>${k}</b> digit${k === 1 ? "" : "s"} from the arrays A and B and join them into one number. Make it <b>as large as possible</b>.`]);
    push(0, ["Được xen kẽ, không được đảo", "Interleave, but never reorder"], ["Các chữ số lấy từ <b>cùng một mảng</b> phải giữ thứ tự ban đầu. Giữa hai mảng thì xen vào nhau thế nào cũng được.", "Digits from the <b>same array</b> must keep their original order. Digits of different arrays may be interleaved freely."], { order: true });

    let ways = 1;
    for (let i = 0; i < k; i++) ways = ways * (m + n - i) / (i + 1);
    ways = Math.round(ways);
    push(1, ["Thử mọi cách chọn?", "Try every choice?"], [`Chọn ${k} trong ${m + n} chữ số đã có <b>${ways > 1e9 ? "hơn một tỉ" : ways}</b> cách, chưa kể mỗi cách còn xen kẽ được nhiều kiểu. Với vài trăm chữ số thì không máy nào chạy nổi.`, `Choosing ${k} of ${m + n} digits gives <b>${ways > 1e9 ? "over a billion" : ways}</b> way${ways === 1 ? "" : "s"}, and each can be interleaved in many ways. With hundreds of digits no machine can finish.`]);
    const toy = { A: [6, 7], B: [6, 0, 4] };
    push(1, ["Ghép: chỉ nhìn chữ số đầu?", "Joining: look only at the front digit?"], ["Ví dụ khác: ghép <b>67</b> với <b>604</b>. Hai đầu cùng là 6. Nếu lấy bừa số 6 của B trước, ta được <b>66704</b>.", "Another example: join <b>67</b> and <b>604</b>. Both fronts are 6. Take the 6 of B without thinking and we get <b>66704</b>."], { toy, out: [["b", 0], ["a", 0], ["a", 1], ["b", 1], ["b", 2]], bad: true });
    push(1, ["Lấy số 6 kia thì hơn", "The other 6 is better"], ["Lấy số 6 của A trước sẽ mở ra số 7 ngay sau nó: <b>67604</b>. Khi hòa, phải <b>nhìn cả phần còn lại</b> phía sau.", "Taking the 6 of A first uncovers the 7 right behind it: <b>67604</b>. On a tie we must <b>look at everything that is left</b>."], { toy, out: [["a", 0], ["a", 1], ["b", 0], ["b", 1], ["b", 2]] });

    push(2, ["Tách thành ba việc dễ", "Split it into three easy jobs"], [`1) Chia k = ${k}: lấy i chữ số từ A, ${k} − i từ B. 2) Chọn <b>tốt nhất trong từng mảng</b>. 3) <b>Trộn</b> hai phần. Tập làm với cách chia ${best.i} + ${k - best.i}.`, `1) Split k = ${k}: i digits from A and ${k} − i from B. 2) Take <b>the best of each array</b>. 3) <b>Merge</b> the two. Let us practise with the split ${best.i} + ${k - best.i}.`], { lines: [11, 12] });
    // Practise the stack on the side that drops the most.
    const need = { a: best.i, b: k - best.i }, side = need.b && (n - need.b >= m - need.a || !need.a) ? "b" : "a", t = need[side], drops = row[side].length - t;
    push(2, [`Chọn ${t} chữ số tốt nhất của ${NAME[side]}`, `The best ${t} digit${t === 1 ? "" : "s"} of ${NAME[side]}`], drops
      ? [`${NAME[side]} có ${row[side].length} chữ số nên được <b>bỏ ${drops}</b>. Số lớn nên đứng càng trước càng tốt: gặp số lớn hơn thì bỏ những số bé đứng ngay trước nó.`, `${NAME[side]} has ${row[side].length} digits, so we may <b>drop ${drops}</b>. Large digits should come early: when a larger one arrives, drop the smaller ones right before it.`]
      : [`${NAME[side]} có đúng ${t} chữ số nên phải lấy hết, <b>không được bỏ</b> số nào.`, `${NAME[side]} has exactly ${t} digit${t === 1 ? "" : "s"}, so we take all and may <b>drop none</b>.`], { side, stack: [], left: drops, lines: [0, 1] });
    if (drops) pick(side, t, (e) => {
      const gone = e.popped.map((i) => row[side][i]), end = e.i === row[side].length - 1, cut = end && e.stack.length > t;
      const tail = cut ? [` Chỉ giữ ${t} số đầu.`, ` Keep only the first ${t}.`] : ["", ""];
      push(2, gone.length ? [`${e.x} đẩy ${gone.join(", ")} ra`, `${e.x} pushes out ${gone.join(", ")}`] : [`Thêm ${e.x}`, `Add ${e.x}`],
        gone.length ? [`Đỉnh ngăn xếp bé hơn ${e.x} và còn lượt bỏ, nên bỏ <b>${gone.join(", ")}</b>. Còn được bỏ ${e.drop} số.${tail[0]}`, `The top of the stack is below ${e.x} and we may still drop, so drop <b>${gone.join(", ")}</b>. ${e.drop} more drop${e.drop === 1 ? "" : "s"} allowed.${tail[1]}`]
          : e.top === null ? [`Ngăn xếp đang trống, đặt ${e.x} vào.${tail[0]}`, `The stack is empty, so ${e.x} goes in.${tail[1]}`]
            : !e.before ? [`Đã hết lượt bỏ, nên từ đây cứ giữ mọi chữ số.${tail[0]}`, `No drops are left, so from here on every digit stays.${tail[1]}`]
              : [`Đỉnh ${e.top} không bé hơn ${e.x}, nên không bỏ gì.${tail[0]}`, `The top ${e.top} is not below ${e.x}, so nothing is dropped.${tail[1]}`],
        { side, stack: cut ? e.stack.slice(0, t) : e.stack, at: e.i, left: e.drop, lines: gone.length ? [2, 3, 4, 5] : cut ? [2, 5, 6] : [2, 3, 5] });
    });
    push(2, ["Hai phần đã chọn xong", "Both parts are chosen"], [`Từ A: ${bold(digits("a", best.pa))}. Từ B: ${bold(digits("b", best.pb))}. Giờ <b>trộn</b> sao cho số lớn nhất.`, `From A: ${bold(digits("a", best.pa))}. From B: ${bold(digits("b", best.pb))}. Now <b>merge</b> them into the largest number.`], { pa: best.pa, pb: best.pb, out: [], lines: [7, 8] });
    if (best.pa.length && best.pb.length) merge(best.pa, best.pb, (e) => {
      const from = e.c > 0 ? "A" : "B", [win, lose] = e.c > 0 ? [e.x, e.y] : [e.y, e.x], rest = !win.length || !lose.length, tie = !rest && win[0] === lose[0];
      const last = steps[steps.length - 1];
      if (rest) { // One side is used up: attach the rest in one step.
        const extra = { pa: e.pa, pb: e.pb, out: e.out, lines: [8, 9, 10] };
        if (last.rest) return void Object.assign(last, extra);
        return void push(2, ["Một bên đã hết", "One side is used up"], [`Nối luôn phần còn lại của ${from}: ${bold(win)}.`, `Attach what is left of ${from}: ${bold(win)}.`], { ...extra, rest: true, win: from });
      }
      push(2, e.c === 0 ? [`Hai bên giống hệt: lấy ${win[0]}`, `Both sides equal: take ${win[0]}`] : [`Lấy ${win[0]} của ${from}`, `Take the ${win[0]} of ${from}`], e.c === 0 ? [`Phần còn lại của hai bên đều là ${bold(win)}, lấy bên nào cũng như nhau.`, `Both sides have ${bold(win)} left, so either choice is fine.`]
        : tie ? [`Hai đầu cùng là ${win[0]}, nên so tiếp phía sau: <b>${word(win)}</b> thắng <b>${word(lose)}</b>.`, `Both fronts are ${win[0]}, so compare further: <b>${word(win)}</b> beats <b>${word(lose)}</b>.`]
          : [`So phần còn lại: <b>${word(win)}</b> thắng <b>${word(lose)}</b> vì ${win[0]} > ${lose[0]}.`, `Compare what is left: <b>${word(win)}</b> beats <b>${word(lose)}</b> because ${win[0]} > ${lose[0]}.`], { pa: e.pa, pb: e.pb, out: e.out, win: from, lines: [8, 9, 10] });
    });
    let kept = null;
    splits.forEach((s, x) => {
      kept = s.wins ? s.v : kept;
      push(2, [`Cách chia ${s.i} + ${k - s.i}`, `The split ${s.i} + ${k - s.i}`], [`${s.i ? `Từ A: ${word(digits("a", s.pa))}` : "Không lấy gì từ A"}. ${k - s.i ? `Từ B: ${word(digits("b", s.pb))}` : "Không lấy gì từ B"}. Trộn được <b>${word(s.v)}</b>. ${!s.old ? "Đây là số đầu tiên, tạm giữ." : s.wins ? `Hơn ${word(s.old)}, giữ số mới.` : `Không hơn ${word(s.old)}, bỏ qua.`}`,
        `${s.i ? `From A: ${word(digits("a", s.pa))}` : "Nothing from A"}. ${k - s.i ? `From B: ${word(digits("b", s.pb))}` : "Nothing from B"}. Merged: <b>${word(s.v)}</b>. ${!s.old ? "The first one, so keep it for now." : s.wins ? `Better than ${word(s.old)}, so keep it.` : `Not better than ${word(s.old)}, so skip it.`}`],
        { usedA: s.pa, usedB: s.pb, out: s.out, best: kept, fresh: s.wins, lines: [11, 12] });
    });
    const answer = best.v, look = { usedA: best.pa, usedB: best.pb, out: best.out, best: answer, final: true };
    push(3, [k > 12 ? "Xong" : `Đáp án: ${word(answer)}`, k > 12 ? "Done" : `Answer: ${word(answer)}`], [`Cách chia tốt nhất là <b>${best.i}</b> chữ số từ A và <b>${k - best.i}</b> từ B. Đã thử ${splits.length} cách chia.`, `The best split takes <b>${best.i}</b> digit${best.i === 1 ? "" : "s"} from A and <b>${k - best.i}</b> from B. We tried ${splits.length} split${splits.length === 1 ? "" : "s"}.`], look);
    push(3, ["Chi phí", "Cost"], ["Nhiều nhất k + 1 cách chia. Mỗi cách chọn mất O(m + n) và trộn xấu nhất O(k²): tổng <b>O(k · (m + n + k²))</b>, thực tế thường nhanh hơn nhiều.", "At most k + 1 splits. Each needs O(m + n) to pick and at worst O(k²) to merge: <b>O(k · (m + n + k²))</b> in total, usually far less in practice."], look);
    push(3, ["Điều nên nhớ", "What to remember"], ["Bài khó có thể là <b>nhiều bài dễ ghép lại</b>. Ngăn xếp đơn điệu chọn dãy lớn nhất. Lúc trộn mà hòa thì <b>so cả phần đuôi</b>.", "A hard problem can be <b>several easy ones joined</b>. A monotonic stack picks the largest sequence. When merging, break ties by <b>comparing the whole tail</b>."], look);
    return { A, B, k, answer, steps };
  },

  draw(st, g, run) {
    const { W } = g, phone = W < 500, A = st.toy?.A || run.A, B = st.toy?.B || run.B, k = st.toy ? 5 : run.k, count = Math.max(run.A.length, run.B.length, run.k, 5);
    const lab = phone ? 66 : 150, pitch = Math.min(phone ? 44 : 64, (W - lab - 2) / count), c = Math.min(phone ? 36 : 46, pitch - 4), font = c * .5, x0 = (W - lab - pitch * count) / 2, X = (i) => x0 + lab + (i + .5) * pitch, left = x0 + lab - 14;
    const gap = phone ? 5 : 8, yA = c / 2 + 6, pA = yA + c + gap, yB = pA + c + (phone ? 20 : 26), pB = yB + c + gap, yR = pB + c + (phone ? 24 : 30), yM = yR + c + (phone ? 10 : 14);
    const name = (key, y, words, o) => g.text(key, left, y, words, { a: "end", size: phone ? 14 : 16, bold: true, ...o });
    const tone = { a: "g0", b: "g1" }, rows = { a: A, b: B }, y = { a: yA, b: yB }, py = { a: pA, b: pB };
    name("na", yA, "A", { c: "g0", size: 19 });
    name("nb", yB, "B", { c: "g1", size: 19 });
    const out = st.out || [];
    for (const s of ["a", "b"]) {
      const list = st[s === "a" ? "pa" : "pb"], used = st[s === "a" ? "usedA" : "usedB"], stacking = st.side === s, onStack = stacking ? st.stack : null;
      rows[s].forEach((v, i) => {
        const at = stacking && st.at === i, kept = used?.includes(i) || onStack?.includes(i) || list?.includes(i) || out.some(([q, j]) => q === s && j === i), gone = stacking && !kept && st.at !== undefined && i < st.at || used && !kept || list && !kept;
        g.box(s + i, X(i), y[s], c, c, { t: v, size: font, c: at ? "red" : kept || !st.side && !used && !list ? tone[s] : "line", fill: kept || at ? "tint" : "pane", on: at, dim: gone || st.side && !stacking ? .4 : false });
        if (gone && stacking) g.line("x" + s + i, X(i) - c * .3, y[s] + c * .3, X(i) + c * .3, y[s] - c * .3, { c: "red", w: 2.5, layer: 2 });
        if (st.order && i) g.line("o" + s + i, X(i - 1) + c / 2 - 6, y[s] + c / 2 + 9, X(i) - c / 2 + 6, y[s] + c / 2 + 9, { c: tone[s], arrow: true });
      });
      // The pick (or the stack while it is being built) stands under its array.
      const shown = onStack || list;
      if (shown) {
        name("p" + s, py[s], stacking ? ["ngăn xếp", "stack"] : ["đã chọn", "picked"], { size: phone ? 13 : 15, bold: false });
        shown.forEach((i, q) => g.box("p" + s + i, X(q), py[s], c, c, { t: rows[s][i], size: font, r: c / 2, c: tone[s], fill: "tint", on: st.at === i, from: [X(i), y[s]] }));
        if (stacking) g.text("left", X(0) - c / 2, py[s] + c / 2 + 13, [`còn được bỏ: ${st.left}`, `drops left: ${st.left}`], { a: "start", size: 14, c: st.left ? "ink" : "red", bold: true });
        if (!shown.length && !stacking) g.text("e" + s, X(0) - c / 2, py[s], out.some(([q]) => q === s) ? ["đã dùng hết", "all used"] : ["không lấy số nào", "nothing taken"], { a: "start", size: 14 });
      }
    }
    if (st.out) {
      name("nr", yR, ["trộn", "merged"], { c: st.bad ? "red" : "g2" });
      for (let i = 0; i < k; i++) g.box("slot" + i, X(i), yR, c, c, { layer: 0, fill: "none", dash: true, r: c / 2 });
      out.forEach(([s, i], q) => g.box("p" + s + i, X(q), yR, c, c, { t: rows[s][i], size: font, r: c / 2, c: tone[s], fill: "tint", on: q === out.length - 1 && !st.usedA, from: [X(i), y[s]] }));
      if (st.toy) g.text("verdict", X(0) - c / 2, yR + c / 2 + 16, st.bad ? ["66704: chưa phải lớn nhất", "66704: not the largest"] : ["67604: lớn hơn 66704", "67604: larger than 66704"], { a: "start", size: 15, bold: true, c: st.bad ? "red" : "g2" });
    }
    if (st.best) {
      name("nm", yM, ["tốt nhất", "best"], { c: "g2" });
      st.best.forEach((v, i) => g.box("best" + i, X(i), yM, c, c, { t: v, size: font, c: "g2", fill: st.fresh || st.final ? "solid" : "tint" }));
    }
    g.text("floor", 0, yM + c / 2 - 6, "");
  },
};
