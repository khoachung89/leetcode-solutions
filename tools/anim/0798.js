const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 798, Smallest Rotation with Highest Score. The array turns on screen while a chart records at which rotations each number scores, every row needs only two marks, and a running sum gives all the scores. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a difference array visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 3, 1, 4, 0]] },
    tie: { name: ["Hòa điểm", "A tie"], input: [[1, 3, 0, 2, 4]] },
    six: { name: ["Sáu số", "Six numbers"], input: [[4, 1, 5, 2, 2, 0]] },
  },
  random() {
    const n = 4 + Math.floor(Math.random() * 4);
    return [Array.from({ length: n }, () => Math.floor(Math.random() * n))];
  },
  code: [
    "n = len(nums)",
    "diff = [0] * (n + 1)",
    "for i, v in enumerate(nums):",
    "    lo, hi = (i + 1) % n, (i - v) % n",
    "    if lo <= hi:",
    "        diff[lo] += 1; diff[hi + 1] -= 1",
    ["    else:              # vòng qua cuối, tách làm hai đoạn", "    else:              # wraps past the end: two pieces"],
    "        diff[lo] += 1; diff[n] -= 1",
    "        diff[0] += 1; diff[hi + 1] -= 1",
    "best_k, best, score = 0, -1, 0",
    "for k in range(n):",
    "    score += diff[k]",
    "    if score > best: best_k, best = k, score",
    "return best_k",
  ],

  record([a]) {
    const n = a.length, steps = [], place = (i, k) => (i - k + n) % n, hit = (i, k) => place(i, k) >= a[i];
    const all = a.map((_, k) => a.filter((_, i) => hit(i, k)).length), top = Math.max(...all), ans = all.indexOf(top);
    const pts = (x) => `${x} point${x === 1 ? "" : "s"}`, turned = (k) => `[${a.map((_, j) => a[(j + k) % n]).join(", ")}]`;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, k: 0, focus: -1, cells: null, diff: null, sums: null, col: -1, row: -1, marks: [], ...extra });
    const grid = (f) => a.map((_, i) => a.map((_, k) => f(i, k)));

    push(0, ["Khi nào một số ghi điểm?", "When does a number score?"], [`Một số ghi 1 điểm khi nó <b>không lớn hơn vị trí</b> đang đứng. Lúc này mảng ${turned(0)} được <b>${all[0]} điểm</b>, là các ô xanh có dấu +1.`, `A number earns 1 point when it is <b>not larger than the index</b> it stands on. Right now ${turned(0)} earns <b>${pts(all[0])}</b>: the cells marked +1.`]);
    if (n > 1) push(0, ["Xoay trái một nhịp", "Turn left by one"], [`Số đầu (${a[0]}) xuống cuối, mọi số khác lùi một ô. Vị trí đổi nên điểm cũng đổi: k = 1 được <b>${all[1]} điểm</b>.`, `The first number (${a[0]}) goes to the end and all others move one place left. New places, new score: k = 1 earns <b>${pts(all[1])}</b>.`], { k: 1 });
    push(0, ["Xoay mấy nhịp thì nhiều điểm nhất?", "Which turn earns the most?"], [`Ở đây <b>k = ${ans}</b> cho ${top} điểm, cao nhất. ${all.filter((x) => x === top).length > 1 ? "Có k khác cũng bằng điểm, khi đó chọn <b>k nhỏ nhất</b>." : "Nếu nhiều k bằng điểm nhau thì chọn <b>k nhỏ nhất</b>."}`, `Here <b>k = ${ans}</b> gives ${pts(top)}, the most. ${all.filter((x) => x === top).length > 1 ? "Another k ties with it, and then we take the <b>smallest k</b>." : "If several k tie, we take the <b>smallest k</b>."}`], { k: ans });

    push(1, ["Cách thẳng: chấm điểm từng k", "The plain way: grade each k"], [`Mỗi cột là một k, mỗi hàng là một số, trong ô là vị trí của số đó. Chấm riêng cột k = 0 đã phải so <b>${n} lần</b>.`, `Each column is a k, each row a number, and the cell holds that number's index. Grading column k = 0 alone takes <b>${n} comparison${n === 1 ? "" : "s"}</b>.`], { cells: grid((_, k) => k === 0), col: 0, sums: all.map((x, k) => k ? null : x) });
    push(1, ["Mọi cột: n × n phép so", "All columns: n × n checks"], [`Cả bảng là ${n} × ${n} = <b>${n * n}</b> phép so. Với n = 100.000 thì thành <b>10 tỉ</b>: quá chậm.`, `The whole chart is ${n} × ${n} = <b>${n * n}</b> check${n === 1 ? "" : "s"}. With n = 100,000 that is <b>10 billion</b>: far too slow.`], { cells: grid(() => true), sums: all, k: n - 1 });

    // One number to follow around: best if its range does not wrap and is longer than one turn.
    const len = (i) => n - a[i], score = (i) => (a[i] ? 4 : 0) + ((i + 1) % n <= place(i, a[i]) ? 2 : 0) + (len(i) > 1 ? 1 : 0);
    const f = a.reduce((b, _, i) => score(i) > score(b) ? i : b, 0), v = a[f], lo = (f + 1) % n, hi = place(f, v), upto = (m) => grid((i, k) => i === f && (k - lo + n) % n <= m);
    push(2, ["Đọc bảng theo hàng, đừng theo cột", "Read the chart by rows"], [`Thay vì hỏi “k này được mấy điểm?”, hãy hỏi “<b>số này ghi điểm ở những k nào</b>?”. Theo dõi thử số ${v}: nó ghi điểm khi đứng ở vị trí từ ${v} trở lên.`, `Instead of “how many points does this k give?”, ask “<b>at which k does this number score</b>?”. Follow the ${v}: it scores at index ${v} or later.`], { focus: f, cells: grid(() => false), row: f });
    push(2, [`k = ${lo}: số ${v} đứng cuối mảng`, `k = ${lo}: the ${v} is last`], [`Ở vị trí ${n - 1}, vị trí lớn nhất. Đề cho mọi số đều dưới ${n}, nên đứng cuối thì <b>chắc chắn ghi điểm</b>.`, `It stands on ${n - 1}, the highest index. Every number is below ${n}, so whoever is last <b>always scores</b>.`], { focus: f, k: lo, col: lo, row: f, cells: upto(0) });
    if (len(f) > 1) push(2, [`Tới k = ${hi} vẫn còn ghi điểm`, `Still scoring at k = ${hi}`], [`Mỗi nhịp xoay thêm, nó lùi một ô. Tới k = ${hi} nó ở vị trí ${v}: <b>vừa đủ</b> để ghi điểm.${lo > hi ? ` (Sau k = ${n - 1} là quay lại k = 0.)` : ""}`, `Each further turn moves it one place left. At k = ${hi} it stands on index ${v}: <b>just enough</b> to score.${lo > hi ? ` (After k = ${n - 1} we are back at k = 0.)` : ""}`], { focus: f, k: hi, col: hi, row: f, cells: upto(len(f) - 1) });
    if (v) push(2, [`k = ${(hi + 1) % n}: thôi ghi điểm`, `k = ${(hi + 1) % n}: it stops scoring`], [`Vị trí ${v - 1} nhỏ hơn ${v}. Từ đây nó không ghi điểm nữa, cho tới khi lại nhảy xuống cuối.`, `Index ${v - 1} is below ${v}. From here on it earns nothing, until it jumps to the end again.`], { focus: f, k: (hi + 1) % n, col: (hi + 1) % n, row: f, cells: upto(len(f)) });
    push(2, ["Mỗi hàng là một đoạn liền", "Each row is one unbroken run"], [`Số v ghi điểm ở đúng n − v nhịp <b>liền nhau</b> (tính vòng tròn). Một đoạn liền chỉ cần hai dấu: <b>+1</b> ở chỗ bắt đầu, <b>−1</b> ngay sau chỗ kết thúc.`, `A number v scores for exactly n − v turns <b>in a row</b> (going round in a circle). An unbroken run needs only two marks: <b>+1</b> where it starts, <b>−1</b> right after it ends.`], { focus: f, row: f, cells: grid((i) => i === f), diff: Array(n + 1).fill(0), lines: [0, 1] });

    const diff = Array(n + 1).fill(0);
    a.forEach((x, i) => {
      const l = (i + 1) % n, h = place(i, x), wrap = l > h, marks = wrap ? [l, n, 0, h + 1] : [l, h + 1];
      diff[l]++; diff[wrap ? n : h + 1]--;
      if (wrap) { diff[0]++; diff[h + 1]--; }
      const base = { row: i, focus: i, marks, diff: [...diff], cells: grid((j) => j <= i), lines: wrap ? [2, 3, 6, 7, 8] : [2, 3, 4, 5] };
      push(2, x === 0 ? ["Số 0: k nào cũng ghi điểm", "A 0 scores at every k"] : wrap ? [`Số ${x}: k từ ${l} vòng về ${h}`, `The ${x}: k from ${l} round to ${h}`] : l === h ? [`Số ${x}: chỉ ở k = ${l}`, `The ${x}: only at k = ${l}`] : [`Số ${x}: k từ ${l} tới ${h}`, `The ${x}: k from ${l} to ${h}`], wrap
        ? [`Đoạn này chạy qua mép phải nên tách làm hai: ${l}..${n - 1} và 0..${h}. Ghi +1 ở ${l} và 0, −1 ở ${n} và ${h + 1}.${h + 1 === l ? ` Ở ${l}, +1 và −1 triệt tiêu nhau.` : ""}`, `The run passes the right edge, so split it: ${l}..${n - 1} and 0..${h}. Add +1 at ${l} and 0, −1 at ${n} and ${h + 1}.${h + 1 === l ? ` At ${l}, +1 and −1 cancel out.` : ""}`]
        : [`Cộng <b>+1</b> vào diff[${l}] và <b>−1</b> vào diff[${h + 1}]. Chỉ hai phép ghi, dù đoạn dài bao nhiêu.`, `Add <b>+1</b> to diff[${l}] and <b>−1</b> to diff[${h + 1}]. Only two writes, however long the run is.`], base);
    });
    let sc = 0, best = -1, bk = 0;
    const sums = Array(n).fill(null), full = grid(() => true);
    for (let k = 0; k < n; k++) {
      const was = sc, d = diff[k];
      sc += d; sums[k] = sc;
      const up = sc > best;
      if (up) { best = sc; bk = k; }
      push(2, [`k = ${k}: ${was} ${d < 0 ? "−" : "+"} ${Math.abs(d)} = ${sc} điểm`, `k = ${k}: ${was} ${d < 0 ? "−" : "+"} ${Math.abs(d)} = ${pts(sc)}`], k === 0
        ? [`Cộng dồn diff từ trái sang. Tổng tới cột 0 là <b>${sc}</b>, đúng bằng số ô xanh trong cột.`, `Add up diff from the left. The sum at column 0 is <b>${sc}</b>, exactly the number of scoring cells in that column.`]
        : up ? [`Cộng thêm diff[${k}] là ra ngay điểm của k = ${k}. Cao hơn mức cũ nên ghi nhớ <b>k = ${k}</b>.`, `Adding diff[${k}] gives the score of k = ${k} at once. It beats the old best, so remember <b>k = ${k}</b>.`]
        : [`Được ${sc} điểm, ${sc === best ? "chỉ <b>bằng</b> mức cao nhất. Ta cần k nhỏ nhất nên" : `thấp hơn ${best}. Ta`} vẫn giữ <b>k = ${bk}</b>.`, `${sc === 1 ? "1 point is" : `${sc} points are`} ${sc === best ? "only a <b>tie</b> with the best. We want the smallest k, so" : `fewer than ${best}. We`} keep <b>k = ${bk}</b>.`], { k, col: k, cells: full, diff: [...diff], sums: [...sums], marks: [k], best: bk, lines: k ? [10, 11, 12] : [9, 10, 11, 12] });
    }
    if (bk !== ans || sums.some((x, k) => x !== all[k])) throw new Error("difference array differs from grading every rotation");
    const end = { k: ans, cells: full, diff: [...diff], sums: [...sums], best: ans };
    push(3, [`Kết quả: k = ${ans}`, `Result: k = ${ans}`], [`Xoay ${ans} nhịp được ${turned(ans)}, ghi <b>${top} điểm</b>. Không k nào hơn.`, `Turning by ${ans} gives ${turned(ans)} and earns <b>${pts(top)}</b>. No other k does better.`], { ...end, lines: [13] });
    push(3, ["Chi phí", "Cost"], ["Mỗi số chỉ ghi tối đa 4 dấu, rồi quét một lượt: thời gian <b>O(n)</b>. Mảng diff tốn O(n) bộ nhớ. Bảng xanh chỉ để ta nhìn, máy không cần lưu.", "Each number writes at most 4 marks, then one sweep: <b>O(n)</b> time. The diff array takes O(n) memory. The chart is only for our eyes; the program never stores it."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi chấm từng lựa chọn quá chậm, hãy hỏi ngược: <b>mỗi phần tử góp cho những lựa chọn nào</b>? Nếu đó là một đoạn liền, dùng mảng hiệu rồi cộng dồn.", "When grading every choice is too slow, ask in reverse: <b>which choices does each element help</b>? If they form one run, use a difference array and a running sum."], end);
    return { a, n, answer: ans, steps };
  },

  draw(st, g, { a, n }) {
    const { W } = g, side = W >= 640, T = !!st.cells;
    const lab = side ? 96 : 74, cw = Math.min(side ? 62 : 44, ((side ? W * .56 : W - 2) - lab) / (n + 1)), rh = side ? 38 : 23, tw = lab + cw * (n + 1);
    const c = Math.min(side ? 58 : 44, (side ? W * .4 : W - 8) / n - 4), pitch = c + 4, full = side ? pitch * n + 50 + tw : 0;
    const ax = side && T ? (W - full) / 2 : (W - pitch * n) / 2, X = (j) => ax + (j + .5) * pitch, ty = side ? 20 : 152, ay = side ? ty + n * rh / 2 + 10 : 66;
    const tx = side ? (W - full) / 2 + pitch * n + 50 : Math.max(0, (W - tw) / 2), K = (k) => tx + lab + (k + .5) * cw, mid = ax + pitch * n / 2;
    const place = (i) => (i - st.k + n) % n, pts = a.filter((v, i) => place(i) >= v).length;
    g.text("cap", mid, ay - c / 2 - 30, [`k = ${st.k}: ${pts} điểm`, `k = ${st.k}: ${pts} point${pts === 1 ? "" : "s"}`], { size: 17, bold: true, c: "ink" });
    a.forEach((v, i) => {
      const j = place(i), ok = j >= v, f = st.focus === i;
      g.box("a" + i, X(j), ay, c, c, { t: String(v), size: Math.min(24, c * .52), c: f ? "red" : ok ? "g2" : "line", fill: ok ? "tint" : "pane", on: f });
      if (ok) g.text("p" + i, X(j), ay - c / 2 - 10, "+1", { c: "g2", bold: true, size: 14 });
      g.text("x" + i, X(i), ay + c / 2 + 12, String(i), { size: 14 });
    });
    if (st.focus < 0 || !T) g.text("xl", mid, ay + c / 2 + 30, ["vị trí", "index"], { size: 14 });
    if (st.focus >= 0 && T) {
      const v = a[st.focus], zy = ay + c / 2 + 23, z = [`số ${v} ghi điểm ở vị trí ${v}${v < n - 1 ? ` tới ${n - 1}` : ""}`, `the ${v} scores on index ${v}${v < n - 1 ? ` to ${n - 1}` : ""}`], half = g.t(z).length * 3.7;
      g.line("zone", X(v) - c / 2, zy, X(n - 1) + c / 2, zy, { c: "g2", w: 4 });
      g.text("zt", Math.max(half, Math.min(ax + pitch * n - half, (X(v) + X(n - 1)) / 2)), zy + 13, z, { c: "g2", bold: true, size: 14 });
    }
    if (T) {
      const Y = (i) => ty + 20 + (i + .5) * rh, dy = Y(n) + (side ? 12 : 6), sy = dy + (st.diff ? side ? 42 : 27 : 0), size = side ? 17 : 14;
      g.text("kl", tx + lab - 10, ty + 8, "k =", { a: "end", size: 14, bold: true });
      a.forEach((v, i) => {
        g.text("k" + i, K(i), ty + 8, String(i), { size: 14, c: st.col === i ? "red" : "soft", bold: st.col === i });
        g.text("r" + i, tx + lab - 10, Y(i), [`số ${v}`, `number ${v}`], { a: "end", size: 14, c: st.row === i ? "red" : "soft", bold: st.row === i });
        a.forEach((_, k) => {
          const on = st.cells[i][k], j = (i - k + n) % n, ok = on && j >= v;
          g.box(`c${i}-${k}`, K(k), Y(i), cw - 2, rh - 2, { t: on ? String(j) : "", size, r: 3, c: ok ? "g2" : "line", fill: ok ? "tint" : "none", ink: ok ? "ink" : "soft", bold: ok });
        });
      });
      if (st.col >= 0) g.box("frame", K(st.col), st.row < 0 ? (Y(0) + Y(n - 1)) / 2 : Y(st.row), cw, st.row < 0 ? n * rh : rh, { c: "red", fill: "none", on: true, r: 4, layer: 2 });
      if (st.diff) {
        g.text("dl", tx + lab - 10, dy, "diff", { a: "end", size: 14, bold: true, c: "g1" });
        st.diff.forEach((d, k) => { const m = st.marks.includes(k); g.box("d" + k, K(k), dy, cw - 2, side ? 32 : 22, { t: d > 0 ? "+" + d : d < 0 ? "−" + -d : "0", size, r: 3, c: m ? "red" : "g1", on: m, fill: d ? "tint" : "pane", dash: k === n }); });
      }
      if (st.sums) {
        g.text("sl", tx + lab - 10, sy, ["điểm", "score"], { a: "end", size: 14, bold: true, c: "g3" });
        st.sums.forEach((s, k) => { if (s !== null) g.box("s" + k, K(k), sy, cw - 2, side ? 32 : 22, { t: String(s), size, r: 3, c: "g3", fill: st.best === k ? "solid" : "tint", on: st.best === k, from: [K(k), dy] }); });
      }
      g.text("floor", 0, dy + (side ? 50 : 32), "");
    }
  },
};
