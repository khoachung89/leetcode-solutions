const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 629, K Inverse Pairs Array. The largest number jumps over its neighbours to create pairs, then a window slides along each row of a dynamic programming table. Viewers play, pause, step or scrub, switch language, change speed and try random n and k. It reads like a sliding window DP visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [4, 4] },
    five: { name: ["n = 5, k = 6", "n = 5, k = 6"], input: [5, 6] },
    zero: { name: ["Không có cách nào", "No way at all"], input: [3, 4] },
  },
  random() { const n = 3 + Math.floor(Math.random() * 3); return [n, 1 + Math.floor(Math.random() * Math.min(6, n * (n - 1) / 2))]; },
  code: [
    ["# prev[j]: số cách xếp i - 1 số có đúng j cặp ngược", "# prev[j]: orders of i - 1 numbers with j inverse pairs"],
    "prev = [1] + [0] * k",
    "for i in range(2, n + 1):",
    "    cur = [0] * (k + 1)",
    "    for j in range(k + 1):",
    "        val = prev[j]",
    "        if j > 0: val += cur[j - 1]",
    "        if j >= i: val -= prev[j - i]",
    "        cur[j] = val % (10**9 + 7)",
    "    prev = cur",
    "return prev[k]",
  ],

  record([n, k]) {
    const MOD = 1000000007, steps = [], most = n * (n - 1) / 2;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });
    const T = [null, [1, ...Array(k).fill(0)]];
    for (let i = 2; i <= n; i++) {
      const p = T[i - 1], c = [];
      for (let j = 0; j <= k; j++) c[j] = ((p[j] + (j ? c[j - 1] : 0) - (j >= i ? p[j - i] : 0)) % MOD + MOD) % MOD;
      T[i] = c;
    }
    const answer = T[n][k];
    // Every order of a small n, for the picture and as an independent check.
    let perms = [[]];
    const inv = (a) => { let c = 0; a.forEach((x, i) => { for (let j = i + 1; j < a.length; j++) if (x > a[j]) c++; }); return c; };
    if (n <= 5) {
      for (let v = 0; v < n; v++) perms = perms.flatMap((p) => [...Array(n).keys()].map((x) => x + 1).filter((x) => !p.includes(x)).map((x) => [...p, x]));
      if (perms.filter((p) => inv(p) === k).length !== answer) throw new Error("recorded run differs from listing all orders");
    }
    // One order with exactly k pairs (or as many as fit), built by inserting 1, 2, 3...
    const need = Math.min(k, most), one = [];
    let rest = need;
    for (let v = n; v >= 1; v--) { const p = Math.min(v - 1, rest); rest -= p; one.unshift([v, p]); }
    const order = [];
    for (const [v, p] of one) order.splice(order.length - p, 0, v);
    let fact = 1; for (let i = 2; i <= n; i++) fact *= i;
    const many = n <= 12 ? fact.toLocaleString("en-US").replace(/,/g, " ") : `${n}!`, good = n <= 5 ? perms.filter((p) => inv(p) === k) : [];

    push(0, ["Thế nào là một cặp ngược?", "What is an inverse pair?"], [`Trong một cách xếp các số 1 đến ${n}, hai số tạo <b>cặp ngược</b> khi số lớn đứng trước số nhỏ. Mỗi đường cong là một cặp: ở đây có ${need}.`, `In an order of the numbers 1 to ${n}, two numbers form an <b>inverse pair</b> when the larger one comes first. Each curve is one pair: here ${need === 1 ? "there is 1" : `there are ${need}`}.`], { order });
    push(0, [`Bao nhiêu cách có đúng ${k} cặp?`, `How many have exactly ${k} pair${k === 1 ? "" : "s"}?`], answer ? [`Đếm mọi cách xếp ${n} số có <b>đúng ${k}</b> cặp ngược. ${n <= 5 ? `Với input này có <b>${answer}</b> cách.` : ""} Kết quả lấy dư cho 10⁹ + 7.`, `Count every order of ${n} number${n === 1 ? "" : "s"} with <b>exactly ${k}</b> inverse pair${k === 1 ? "" : "s"}. ${n <= 5 ? `For this input there ${answer === 1 ? "is" : "are"} <b>${answer}</b>.` : ""} The result is taken modulo 10⁹ + 7.`] : [`${n} số có nhiều nhất ${most} cặp ngược, khi xếp giảm dần. Đòi ${k} cặp thì <b>không có cách nào</b>.`, `${n} number${n === 1 ? " has" : "s have"} at most ${most} inverse pair${most === 1 ? "" : "s"}, in descending order. For ${k} pair${k === 1 ? "" : "s"} there is <b>no way</b>.`], { list: good.length ? good : perms.length <= 24 ? perms : [], hit: k, order: good.length ? null : order });
    push(1, ["Liệt kê mọi cách xếp?", "List every order?"], [`Có ${n}! = <b>${many}</b> cách xếp phải thử. Đề cho n tới 1000: con số 1000! có hơn 2500 chữ số.`, `There are ${n}! = <b>${many}</b> order${fact === 1 ? "" : "s"} to try. And n can be 1000: the number 1000! has more than 2500 digits.`], { list: perms.length <= 24 && perms[0].length ? perms : good, hit: k, order: perms[0].length ? null : order });
    push(1, ["Chèn số nào cũng được?", "Insert numbers in any order?"], ["Hãy xây dần từng số. Nhưng chèn 2 vào [1, 3] thì số cặp mới lúc là 1, lúc là 0, lúc lại là 1. <b>Không có quy luật</b> theo vị trí.", "Let us build the order one number at a time. But inserting 2 into [1, 3] adds 1, then 0, then 1 pair. There is <b>no simple rule</b> by position."], { rows: [[1, 3, 2], [1, 2, 3], [2, 1, 3]], big: 2, plus: [1, 0, 1] });
    const R = [[2, 1, 3, 4], [2, 1, 4, 3], [2, 4, 1, 3], [4, 2, 1, 3]];
    push(2, ["Mẹo: luôn chèn số lớn nhất", "The trick: always insert the largest"], ["Lấy [2, 1, 3] rồi chèn 4. Đặt 4 ở cuối: không ai nhỏ hơn đứng sau nó, nên thêm <b>0</b> cặp. Cặp cũ (2, 1) giữ nguyên.", "Take [2, 1, 3] and insert 4. Put 4 at the end: nothing smaller comes after it, so it adds <b>0</b> pairs. The old pair (2, 1) stays."], { rows: R.slice(0, 1), big: 4, plus: [0], room: 4 });
    push(2, ["Nhảy qua p số là thêm đúng p cặp", "Jump over p numbers, add p pairs"], ["4 lớn hơn mọi số nó nhảy qua, nên mỗi lần nhảy thêm đúng một cặp. Có 4 chỗ đặt, thêm được <b>0, 1, 2 hoặc 3</b> cặp.", "4 is larger than everything it jumps over, so each jump adds exactly one pair. With 4 places to go it adds <b>0, 1, 2 or 3</b> pairs."], { rows: R, big: 4, plus: [0, 1, 2, 3], room: 4 });
    push(2, ["Bảng: i số, đúng j cặp", "A table: i numbers, exactly j pairs"], [`Ô (i, j) đếm các cách xếp i số đầu có đúng j cặp ngược. Hàng 1 chỉ có một số: 0 cặp có <b>1</b> cách${k ? ", còn lại là 0" : ""}.`, `Cell (i, j) counts the orders of the first i numbers with exactly j inverse pairs. Row 1 has a single number: <b>1</b> way for 0 pairs${k ? " and 0 ways for more" : ""}.`], { row: 1, col: k, lines: [0, 1] });
    const detail = Math.max(2, n - 1);
    for (let i = 2; i <= n; i++) {
      const p = T[i - 1], c = T[i];
      if (i < detail) {
        push(2, [`Hàng ${i}: có ${i} chỗ đặt số ${i}`, `Row ${i}: ${i} places for number ${i}`], [`Số ${i} thêm ${i === 2 ? "0 hoặc 1" : `0 đến ${i - 1}`} cặp, nên mỗi ô là tổng của <b>${i} ô liền nhau</b> ở hàng trên: ô ngay trên nó và ${i - 1} ô bên trái. Điền cả hàng một lần.`, `Number ${i} adds ${i === 2 ? "0 or 1 pair" : `0 to ${i - 1} pairs`}, so each cell is the sum of <b>${i} neighbouring cells</b> of the row above: the one right above and ${i - 1} to its left. Fill the whole row at once.`], { row: i, col: k, at: Math.min(k, i - 1), win: Math.min(k, i - 1), wide: true, lines: [2, 3, 4, 8, 9] });
        continue;
      }
      if (i === detail) push(2, ["Đừng cộng lại cả cửa sổ", "Do not add up the whole window"], [`Ô ở hàng ${i} cần tổng ${i} ô hàng trên. Sang ô kế bên, cửa sổ chỉ <b>nhận một ô mới và bỏ một ô cũ</b>. Vậy lấy kết quả bên trái mà sửa.`, `A cell in row ${i} needs the sum of ${i} cells above. One step right, the window only <b>gains one cell and loses one</b>. So start from the result on the left and adjust it.`], { row: i, col: -1, at: Math.min(k, i - 1), win: Math.min(k, i - 1), wide: true, lines: [2, 3] });
      for (let j = 0; j <= k; j++) {
        const left = j ? c[j - 1] : 0, drop = j >= i ? p[j - i] : 0, big = left + p[j] - drop !== c[j];
        const sum = `${j ? `${left} + ` : ""}${p[j]}${j >= i ? ` − ${drop}` : ""}`;
        push(2, [`Ô (${i}, ${j}) = ${c[j]}`, `Cell (${i}, ${j}) = ${c[j]}`], j === 0 ? [`Cửa sổ mới chỉ có một ô: <b>${p[0]}</b>. Không có cặp ngược nào thì phải xếp tăng dần.`, `The window holds just one cell: <b>${p[0]}</b>. No inverse pair means ascending order.`]
          : j < i ? [`Lấy kết quả bên trái ${left}, cộng ô mới ngay phía trên ${p[j]}. Cửa sổ chưa đủ ${i} ô nên chưa phải bỏ gì.`, `Take ${left} from the left and add the new cell above, ${p[j]}. ${j === i - 1 ? `The window now has all ${i} cells, and nothing leaves yet.` : `The window has fewer than ${i} cells, so nothing leaves.`}`]
          : [`Lấy ${left} bên trái, cộng ô mới ${p[j]}, rồi <b>trừ ô vừa rơi khỏi cửa sổ</b> là ${drop}. Số ${i} không thể thêm tới ${i} cặp.`, `Take ${left} from the left, add the new cell ${p[j]}, then <b>subtract the cell that left the window</b>, ${drop}. Number ${i} can never add ${i} pairs.`],
        { row: i, col: j, at: j, win: j, calc: [{ c: "red", t: `${sum} = <strong>${c[j]}</strong>${big ? " (mod)" : ""}` }], lines: j === 0 ? [4, 5, 8] : j < i ? [4, 5, 6, 8] : [4, 5, 6, 7, 8] });
      }
    }
    const end = { row: n, col: k, final: true };
    push(3, [`Kết quả: ${answer}`, `Result: ${answer}`], answer ? [`Ô cuối (${n}, ${k}) là đáp án: <b>${answer}</b>.`, `The last cell (${n}, ${k}) is the answer: <b>${answer}</b>.`] : [`Ô cuối (${n}, ${k}) bằng <b>0</b>: ${k} cặp là quá nhiều cho ${n} số.`, `The last cell (${n}, ${k}) is <b>0</b>: ${k} pair${k === 1 ? " is" : "s are"} too many for ${n} number${n === 1 ? "" : "s"}.`], { ...end, lines: [10] });
    push(3, ["Chi phí", "Cost"], ["Bảng có n · k ô, mỗi ô một phép cộng và một phép trừ: <b>O(n · k)</b>. Chỉ cần giữ hai hàng: bộ nhớ <b>O(k)</b>.", "The table has about n · k cells, each needing one addition and one subtraction: <b>O(n · k)</b>. Only two rows are kept: <b>O(k)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Hãy thêm phần tử theo thứ tự làm cho <b>ảnh hưởng của nó dễ đếm</b>. Và khi mỗi ô là tổng một cửa sổ, hãy <b>trượt</b> thay vì cộng lại.", "Add elements in the order that makes <b>their effect easy to count</b>. And when each cell sums a window, <b>slide it</b> instead of adding again."], end);
    return { n, k, T, answer, steps };
  },

  draw(st, g, { n, k, T }) {
    const { W } = g, phone = W < 560;
    // Curves over a row of numbers, one for each inverse pair among the numbers in `only`.
    const pairs = (key, a, X, y, c, only, col) => a.forEach((x, i) => a.forEach((z, j) => {
      if (j > i && x > z && only(x)) g.line(`${key}${x}-${z}`, X(i), y - c / 2 - 3, X(j), y - c / 2 - 3, { bend: Math.min(34, 7 + (j - i) * (key[0] === "r" ? 4.5 : 6)), c: col(x, z), w: 3 });
    }));
    const rowH = Math.min(46, Math.max(34, 230 / n)), floor = Math.max(250, 46 + rowH * n + 30);
    if (st.order && n <= 12) {
      const c = Math.min(56, (W - 8) / n - 6), X = (i) => W / 2 + (i - (n - 1) / 2) * (c + 6), y = 100;
      pairs("p", st.order, X, y, c, () => true, () => "g1");
      st.order.forEach((v, i) => g.box("o" + v, X(i), y, c, c, { t: v, size: c * .5 }));
      if (!st.list?.length) { g.text("floor", 0, floor, ""); return; }
    }
    if (st.list) {
      const cw = phone ? (n > 4 ? 62 : 54) : 88, cols = Math.min(6, Math.floor(W / cw), st.list.length), ch = phone ? 40 : 46, top = st.order ? 170 : 30;
      st.list.forEach((p, i) => {
        let c = 0; p.forEach((x, a) => { for (let b = a + 1; b < p.length; b++) if (x > p[b]) c++; });
        const hot = c === st.hit;
        g.box("q" + p.join(""), W / 2 + (i % cols - (cols - 1) / 2) * cw, top + Math.floor(i / cols) * ch, cw - 7, ch - 8, { t: p.join(phone ? "" : " "), size: 17, c: hot ? "g1" : "line", fill: hot ? "tint" : "pane", on: hot });
      });
      g.text("floor", 0, floor, "");
      return;
    }
    if (st.rows) {
      const len = st.rows[0].length, c = 34, step = 42, plusW = 128, x0 = (W - len * step - plusW) / 2, X = (i) => x0 + (i + .5) * step, Y = (r) => 38 + r * 62;
      st.rows.forEach((a, r) => {
        pairs(`r${r}-`, a, X, Y(r), c, () => true, (x, z) => x === st.big || z === st.big ? "red" : "soft");
        a.forEach((v, i) => {
          const passed = st.room && i > a.indexOf(st.big);
          g.box(`r${r}v${v}`, X(i), Y(r), c, c, { t: v, size: 18, c: v === st.big ? "red" : passed ? "g1" : "line", fill: v === st.big || passed ? "tint" : "pane", on: v === st.big, from: v === st.big ? [X(len - 1), Y(r)] : undefined });
        });
        const p = st.plus[r];
        g.text("plus" + r, X(len - 1) + step / 2 + 14, Y(r), [`thêm ${p} cặp`, `adds ${p} pair${p === 1 ? "" : "s"}`], { a: "start", size: 16, bold: true, c: "red" });
      });
      g.text("floor", 0, floor, "");
      return;
    }
    if (n > 20 || k > 20) { g.text("floor", 0, floor, ""); return; }
    const lab = phone ? 44 : 70, cw = Math.min(82, (W - lab - 4) / (k + 1)), x0 = (W - lab - cw * (k + 1)) / 2 + lab, X = (j) => x0 + (j + .5) * cw, Y = (i) => 46 + (i - .5) * rowH, h = rowH - 6;
    g.text("hj", x0 - 8, 18, phone ? "j" : ["j cặp", "j pairs"], { a: "end", size: 15, bold: true, c: "ink" });
    for (let j = 0; j <= k; j++) g.text("h" + j, X(j), 18, String(j), { size: 15, c: st.at === j ? "red" : "soft", bold: st.at === j });
    const lo = st.win === undefined ? 0 : Math.max(0, st.win - st.row + 1), inWin = (i, j) => st.win !== undefined && i === st.row - 1 && j >= lo && j <= st.win, drop = st.win !== undefined && !st.wide && st.at !== undefined && st.win - st.row >= 0 ? st.win - st.row : -1;
    for (let i = 1; i <= n; i++) {
      g.text("i" + i, x0 - 8, Y(i), "i = " + i, { a: "end", size: 15, bold: i === st.row, c: i === st.row ? "ink" : "soft" });
      for (let j = 0; j <= k; j++) {
        const known = i < st.row || i === st.row && j <= st.col, cur = i === st.row && j === st.at, win = inWin(i, j), out = i === st.row - 1 && j === drop, left = i === st.row && !st.wide && st.at > 0 && j === st.at - 1, last = st.final && i === n && j === k;
        g.box(`t${i}-${j}`, X(j), Y(i), cw - 5, h, { t: known ? T[i][j] : "", size: Math.min(18, cw * .42), c: cur || last ? "red" : win ? "g0" : left ? "g1" : out ? "red" : "line", fill: cur || last || win || left ? "tint" : "pane", on: cur || last, edge: win || left || out ? 2 : 1, dash: out, dim: out ? .7 : 0 });
        if (out) g.line("out", X(j) - cw / 2 + 5, Y(i) + h / 2 - 4, X(j) + cw / 2 - 5, Y(i) - h / 2 + 4, { c: "red", layer: 2 });
      }
    }
    if (st.win !== undefined) g.box("win", (X(lo) + X(st.win)) / 2, Y(st.row - 1), cw * (st.win - lo + 1), rowH, { fill: "none", c: "g0", on: true, layer: 2 });
    const y = Y(n) + rowH / 2 + 18;
    if (st.win !== undefined) {
      const items = [[["cửa sổ", "window"], "g0"], ...(st.at > 0 && !st.wide ? [[["kết quả bên trái", "result on the left"], "g1"]] : []), ...(drop >= 0 ? [[["ô bỏ đi", "leaves"], "red"]] : [])];
      const w = [82, 146, 84], all = items.reduce((a, _, i) => a + w[i], 0);
      let x = (W - all) / 2;
      items.forEach(([t, c], i) => { g.text("k" + i, x + w[i] / 2, y, t, { c, bold: true, size: 14 }); x += w[i]; });
    }
    g.text("floor", 0, floor, "");
  },
};
