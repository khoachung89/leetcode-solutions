const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 782, Transform to Chessboard. It shows what row and column swaps can never change, checks the two kinds of rows and the counts of ones, then compares the first row and first column with an alternating pattern and slides whole columns and rows into place. Viewers play, pause, step or scrub, switch language, change speed and try random boards.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[0, 1, 1, 0], [0, 1, 1, 0], [1, 0, 0, 1], [1, 0, 0, 1]]] },
    odd: { name: ["Cỡ lẻ 5×5", "Odd size 5×5"], input: [[[0, 1, 1, 0, 1], [1, 0, 0, 1, 0], [1, 0, 0, 1, 0], [0, 1, 1, 0, 1], [0, 1, 1, 0, 1]]] },
    never: { name: ["Không thể", "Impossible"], input: [[[1, 0, 0, 1], [0, 1, 1, 0], [0, 1, 0, 0], [1, 0, 0, 1]]] },
  },
  random() {
    const n = 3 + Math.floor(Math.random() * 4), bit = () => Math.floor(Math.random() * 2), luck = Math.random();
    const line = () => { const x = Array.from({ length: n }, (_, i) => i % 2); for (let i = n - 1; i; i--) { const j = Math.floor(Math.random() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; } return x; };
    const r = line(), c = luck > .9 ? r.map(bit) : line(), flip = bit(), b = r.map((v) => c.map((w) => v ^ w ^ flip));
    if (luck < .15) b[Math.floor(Math.random() * n)][Math.floor(Math.random() * n)] ^= 1;
    return [b];
  },
  code: [
    "for i in range(n):",
    "    for j in range(n):",
    ["        if b[0][0] ^ b[i][0] ^ b[0][j] ^ b[i][j]: return -1   # hàng lạ", "        if b[0][0] ^ b[i][0] ^ b[0][j] ^ b[i][j]: return -1   # odd row out"],
    "row_ones, col_ones = sum(b[0]), sum(b[i][0] for i in range(n))",
    "if not n // 2 <= row_ones <= (n + 1) // 2: return -1",
    "if not n // 2 <= col_ones <= (n + 1) // 2: return -1",
    ["col_miss = sum(b[0][j] == j % 2 for j in range(n))   # khác 1010...", "col_miss = sum(b[0][j] == j % 2 for j in range(n))   # not 1010..."],
    "row_miss = sum(b[i][0] == i % 2 for i in range(n))",
    ["if n % 2:                                            # chọn số chẵn", "if n % 2:                                            # keep the even one"],
    "    col_miss, row_miss = [n - x if x % 2 else x for x in (col_miss, row_miss)]",
    ["else:                                                # chọn mẫu lệch ít", "else:                                                # keep the smaller"],
    "    col_miss, row_miss = [min(x, n - x) for x in (col_miss, row_miss)]",
    "return (col_miss + row_miss) // 2",
  ],

  record([b]) {
    const n = b.length, steps = [], rows = [...Array(n).keys()], cols = [...rows], lo = Math.floor(n / 2), hi = Math.floor((n + 1) / 2);
    const now = { check: [null, null, null, null] };
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, rows: [...rows], cols: [...cols], check: [...now.check], ...extra });
    const pat = (first) => Array.from({ length: n }, (_, j) => (j + 1 - first) % 2 ? 0 : 1), show = (first) => pat(first).join("");

    /* 1. the problem */
    push(0, ["Một bảng 0 và 1", "A grid of zeros and ones"], [`Bảng ${n}×${n}, ô tô màu là 1, ô không tô là 0. Ta muốn biến nó thành <b>bàn cờ</b>.`, `A ${n}×${n} grid: filled cells are 1, plain cells are 0. We want to turn it into a <b>chessboard</b>.`]);
    push(0, ["Chỉ được đổi cả hàng hoặc cả cột", "Only whole rows or columns may swap"], ["Mỗi bước chọn hai cột bất kỳ, hoặc hai hàng bất kỳ, rồi <b>đổi chỗ</b> chúng. Ở đây cột c0 và c1 vừa đổi cho nhau.", "One move picks any two columns, or any two rows, and <b>swaps</b> them. Here columns c0 and c1 have just traded places."], { cols: [1, 0, ...cols.slice(2)], swap: ["c", 0, 1] });
    push(0, ["Đích: hai ô kề luôn khác nhau", "Goal: neighbours always differ"], ["Góc trên trái là 0 hay 1 đều được. Trả về <b>số lần đổi ít nhất</b>, hoặc <b>-1</b> nếu không thể.", "The top-left corner may be 0 or 1. Return the <b>fewest swaps</b>, or <b>-1</b> if it cannot be done."], { goal: true });

    /* 2. the trap */
    let fact = 1;
    for (let k = 2; k <= n; k++) fact *= k;
    push(1, ["Thử mọi cách sắp xếp?", "Try every arrangement?"], [`Có ${n}! cách xếp hàng nhân ${n}! cách xếp cột: <b>${fact * fact}</b> bảng. Đề cho n tới 30, khi đó là khoảng <b>7 × 10⁶⁴</b>.`, `There are ${n}! row orders times ${n}! column orders: <b>${fact * fact}</b> grids. With n up to 30, that is about <b>7 × 10⁶⁴</b>.`]);
    push(1, ["Sửa từng ô một?", "Fix one cell at a time?"], [`Đổi hai cột là <b>${2 * n} ô</b> cùng chạy, sửa chỗ này lại động chỗ kia. Thay vì đuổi theo từng ô, hãy tìm điều mà phép đổi <b>không bao giờ làm thay đổi</b>.`, `Swapping two columns moves <b>${2 * n} cells</b> at once, so fixing one spot disturbs others. Instead of chasing cells, look for what a swap can <b>never change</b>.`], { cols: [1, 0, ...cols.slice(2)], swap: ["c", 0, 1] });

    /* 3. the solution */
    push(2, ["Bàn cờ chỉ có hai kiểu hàng", "A chessboard has two kinds of rows"], ["Mỗi hàng hoặc <b>giống</b> hàng đầu, hoặc <b>ngược</b> hẳn. Đổi chỗ không phá được điều này: hai hàng giống nhau vẫn giống, ngược nhau vẫn ngược.", "Each row is either <b>the same</b> as the first or its exact <b>opposite</b>. Swaps cannot break this: equal rows stay equal, opposite rows stay opposite."], { goal: true, lines: [0, 1, 2] });
    let bad = null;
    for (let i = 0; i < n && !bad; i++) for (let j = 0; j < n && !bad; j++) if (b[0][0] ^ b[i][0] ^ b[0][j] ^ b[i][j]) bad = [i, j];
    let answer = null;
    const formula = (i, j) => { const v = b[0][0] ^ b[i][0] ^ b[0][j] ^ b[i][j]; return [{ c: v ? "red" : "g2", t: `${b[0][0]} ^ ${b[i][0]} ^ ${b[0][j]} ^ ${b[i][j]} = <strong>${v}</strong>` }]; };
    now.check[0] = !bad;
    if (bad) {
      const [i, j] = bad, like = b[i][0] === b[0][0];
      push(2, [`Hàng ${i} không thuộc kiểu nào`, `Row ${i} is neither kind`], [`Theo ô đầu tiên thì hàng ${i} phải <b>${like ? "giống" : "ngược"}</b> hàng 0, nhưng ở cột ${j} thì không. Bàn cờ không có hàng như vậy, nên không thể.`, `Judging by its first cell, row ${i} should be <b>${like ? "the same as" : "the opposite of"}</b> row 0, but in column ${j} it is not. No chessboard has such a row, so it is impossible.`], { kinds: i + 1, bad, calc: formula(i, j), lines: [0, 1, 2] });
      answer = -1;
    } else push(2, ["Mọi hàng đều hợp lệ", "Every row fits"], [`So từng hàng với hàng 0: chỉ có “giống” và “ngược”. Phép XOR bốn ô trong code kiểm tra đúng điều đó, và luôn ra <b>0</b>.`, `Compare each row with row 0: only “same” and “flip” (the opposite) appear. The XOR of four cells in the code checks exactly this, and it is always <b>0</b>.`], { kinds: n, calc: formula(n - 1, n - 1), lines: [0, 1, 2] });

    if (answer === null) {
      const ro = b[0].reduce((x, y) => x + y), co = b.reduce((s, r) => s + r[0], 0), okR = ro >= lo && ro <= hi, okC = co >= lo && co <= hi, need = lo === hi ? `${lo}` : [`${lo} hoặc ${hi}`, `${lo} or ${hi}`], N = (l) => Array.isArray(need) ? need[l] : need;
      now.check[1] = okR && okC;
      push(2, okR && okC ? ["Đếm số 1: đủ để xen kẽ", "Count the ones: enough to alternate"] : ["Đếm số 1: không thể xen kẽ", "Count the ones: they cannot alternate"], [`Đổi chỗ cũng không đổi số lượng số 1. Muốn xen kẽ, một hàng ${n} ô phải có <b>${N(0)}</b> số 1. Hàng 0 có ${ro}, cột 0 có ${co}${okR && okC ? "." : ", nên không thể."}`, `Swaps do not change how many ones there are either. To alternate, a line of ${n} cells needs <b>${N(1)}</b> one${lo === hi && lo === 1 ? "" : "s"}. Row 0 has ${ro} and column 0 has ${co}${okR && okC ? "." : ", so it is impossible."}`], { ones: [okR, okC], kinds: n, lines: okR ? okC ? [3, 4, 5] : [3, 5] : [3, 4], calc: [{ c: okR ? "g2" : "red", t: [`số 1 ở hàng 0: <strong>${ro}</strong>`, `ones in row 0: <strong>${ro}</strong>`] }, { c: okC ? "g2" : "red", t: [`số 1 ở cột 0: <strong>${co}</strong>`, `ones in column 0: <strong>${co}</strong>`] }] });
      if (!(okR && okC)) answer = -1;
    }
    let total = 0;
    const parts = [];
    if (answer === null) {
      push(2, ["Cột và hàng tách riêng được", "Columns and rows are separate jobs"], ["Vì chỉ có hai kiểu hàng, chỉ cần <b>hàng 0</b> xen kẽ là hàng nào cũng xen kẽ. Tương tự, <b>cột 0</b> quyết định thứ tự các hàng.", "With only two kinds of rows, once <b>row 0</b> alternates, every row does. In the same way, <b>column 0</b> decides the order of the rows."], { heads: true, lines: [6, 7] });
      for (const axis of ["c", "r"]) {
        const col = axis === "c", order = col ? cols : rows, value = (k) => col ? b[0][order[k]] : b[order[k]][0], misses = (first) => order.map((_, k) => k).filter((k) => value(k) !== pat(first)[k]);
        const X = col ? ["hàng 0", "row 0"] : ["cột 0", "column 0"], W = col ? ["cột", "column"] : ["hàng", "row"], L = col ? 6 : 7, at = (first) => ({ axis, first, miss: misses(first) });
        const m = misses(1).length;
        const chip = (x) => [{ c: "red", t: [`lệch <strong>${x}</strong> chỗ`, `<strong>${x}</strong> mismatch${x === 1 ? "" : "es"}`] }];
        push(2, [`So ${X[0]} với ${show(1)}`, `Compare ${X[1]} with ${show(1)}`], [m ? `Đặt mẫu xen kẽ bắt đầu bằng 1 cạnh ${X[0]}. Có <b>${m}</b> chỗ khác mẫu, viền đỏ.` : `Đặt mẫu xen kẽ bắt đầu bằng 1 cạnh ${X[0]}. <b>Không lệch</b> chỗ nào.`, m ? `Put the alternating pattern that starts with 1 next to ${X[1]}. <b>${m}</b> place${m === 1 ? " differs" : "s differ"}, framed in red.` : `Put the alternating pattern that starts with 1 next to ${X[1]}. <b>Nothing differs</b>.`], { ...at(1), lines: [L], calc: chip(m) });
        let first = 1, miss = m;
        if (n % 2) {
          if (m % 2) { first = 0; miss = n - m; }
          push(2, m % 2 ? [`Lệch ${m} là số lẻ: dùng mẫu kia`, `${m} is odd: use the other pattern`] : [`Lệch ${m} là số chẵn: đúng mẫu`, `${m} is even: this is the pattern`], m % 2 ? [`Mỗi lần đổi sửa đúng hai chỗ, nên số chỗ lệch phải <b>chẵn</b>. Đổi sang mẫu ${show(0)}: lệch ${n}\u00a0−\u00a0${m}\u00a0= <b>${miss}</b>.`, `Each swap fixes exactly two places, so the mismatches must be <b>even</b>. Switch to ${show(0)}: ${n}\u00a0−\u00a0${m}\u00a0= <b>${miss}</b> differ${miss === 1 ? "s" : ""}.`] : [`Mỗi lần đổi sửa đúng hai chỗ, nên số chỗ lệch phải <b>chẵn</b>. Với n lẻ, chỉ một trong hai mẫu có đủ số 1, chính là mẫu này.`, `Each swap fixes exactly two places, so the mismatches must be <b>even</b>. For odd n only one of the two patterns has the right number of ones: this one.`], { ...at(first), lines: [8, 9], calc: chip(miss) });
        } else {
          if (n - m < m) { first = 0; miss = n - m; }
          push(2, ["Cỡ chẵn: chọn mẫu lệch ít hơn", "Even size: take the closer pattern"], [`Mẫu ${show(0)} lệch ${n}\u00a0−\u00a0${m}\u00a0= ${n - m} chỗ. ${n - m === m ? "Hai mẫu <b>bằng nhau</b>, giữ mẫu đầu." : `Chọn mẫu <b>${show(first)}</b>, chỉ lệch ${miss}.`}`, `The pattern ${show(0)} differs in ${n}\u00a0−\u00a0${m}\u00a0= ${n - m} place${n - m === 1 ? "" : "s"}. ${n - m === m ? "It is a <b>tie</b>, so keep the first one." : `Take <b>${show(first)}</b>, with only ${miss}.`}`], { ...at(first), lines: [10, 11], calc: chip(miss) });
        }
        const count = miss / 2, tick = col ? 2 : 3;
        if (!count) steps[steps.length - 1].check[tick] = true;
        for (let k = 0; k < count; k++) {
          const left = misses(first), want = pat(first), p = left.find((q) => want[q] === 1), q = left.find((z) => want[z] === 0), [u, v] = [p, q].sort((x, y) => x - y), ids = [order[u], order[v]], t = col ? "c" : "h";
          [order[u], order[v]] = [order[v], order[u]];
          total++;
          const rest = misses(first).length;
          if (!rest) now.check[tick] = true;
          push(2, [`Đổi ${W[0]} ${ids[0]} với ${W[0]} ${ids[1]}`, `Swap ${W[1]}s ${ids[0]} and ${ids[1]}`], [`Một chỗ cần 1 mà đang là 0, một chỗ cần 0 mà đang là 1. Đổi cho nhau là <b>sửa được cả hai</b>.${rest ? ` Còn lệch ${rest}.` : ` Các ${W[0]} đã đúng thứ tự.`}`, `One place needs a 1 and holds a 0, the other is the reverse. Trading them <b>fixes both</b>.${rest ? ` ${rest} mismatches left.` : ` The ${W[1]}s are now in order.`}`], { ...at(first), swap: [axis, u, v], lines: [12], calc: [{ c: "g2", t: [`đã đổi <strong>${total}</strong> lần`, `swaps so far: <strong>${total}</strong>`] }] });
        }
        now.check[tick] = true;
        parts.push(count);
      }
      if (rows.some((r, i) => cols.some((c, j) => (i && b[rows[i - 1]][c] === b[r][c]) || (j && b[r][cols[j - 1]] === b[r][c])))) throw new Error("not a chessboard");
      answer = total;
    }

    /* 4. the result */
    const kind = now.check[0] ? "số lượng số 1" : "các kiểu hàng", kindE = now.check[0] ? "number of ones" : "kinds of rows";
    push(3, [`Kết quả: ${answer}`, `Result: ${answer}`], answer < 0 ? [`Đổi chỗ không thể sửa được ${kind}, nên không bao giờ thành bàn cờ: <b>-1</b>.`, `Swaps cannot repair the ${kindE}, so this never becomes a chessboard: <b>-1</b>.`] : [`Đổi cột ${parts[0]} lần, đổi hàng ${parts[1]} lần: tổng <b>${answer}</b>. Mỗi lần sửa được nhiều nhất hai chỗ lệch, nên không thể ít hơn.`, `${parts[0]} column swap${parts[0] === 1 ? "" : "s"} and ${parts[1]} row swap${parts[1] === 1 ? "" : "s"}: <b>${answer}</b> in all. One swap fixes at most two mismatches, so fewer is impossible.`], { lines: [answer < 0 ? now.check[0] ? now.check[1] === false ? 4 : 2 : 2 : 12], bad, kinds: bad ? bad[0] + 1 : 0 });
    if (answer < 0 && now.check[0]) steps[steps.length - 1].lines = steps[steps.length - 2].lines;
    push(3, ["Chi phí", "Cost"], ["Kiểm tra các kiểu hàng xem mỗi ô một lần: <b>O(n²)</b>. Phần đếm chỉ nhìn hàng 0 và cột 0. Bộ nhớ O(1), không cần đổi thật.", "Checking the kinds of rows looks at each cell once: <b>O(n²)</b>. The counting only looks at row 0 and column 0. O(1) memory, no real swapping needed."]);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi có quá nhiều cách biến đổi, hãy tìm thứ <b>không đổi</b>. Ở đây nó cho biết bài có giải được không, và biến bảng hai chiều thành <b>hai dãy riêng</b>.", "When there are too many ways to transform something, look for what <b>never changes</b>. Here it tells whether a solution exists, and splits the grid into <b>two separate lines</b>."]);
    return { b, n, answer, steps };
  },

  draw(st, g, { b, n }) {
    const { W } = g, side = W >= 640, c = side ? Math.min(60, 300 / n, W * .36 / n) : Math.min(50, (W - 122) / n), mid = side && (st.goal || st.part > 1) ? W * .33 : W / 2, x0 = mid - n * c / 2, y0 = 62, X = (j) => x0 + (j + .5) * c, Y = (i) => y0 + (i + .5) * c, bottom = y0 + n * c;
    const tile = (key, x, y, s, v, o = {}) => g.box(key, x, y, s, s, { t: o.bare ? "" : v, c: v ? "g0" : "line", fill: v ? "solid" : "pane", size: Math.min(20, s * .45), r: 4, ...o });
    g.box("bg", mid, y0 + n * c / 2, n * c + 8, n * c + 8, { fill: "none", layer: 0, r: 8 });
    const at = { r: Array(n), c: Array(n) };
    st.rows.forEach((r, i) => { at.r[r] = i; });
    st.cols.forEach((q, j) => { at.c[q] = j; });
    // Every cell keeps the name of its row and column, so swaps slide whole lines.
    const hit = (i, j) => st.miss?.includes(st.axis === "c" ? j : i) && (st.axis === "c" ? i : j) === 0;
    for (let r = 0; r < n; r++) {
      g.text("rn" + r, x0 - 17, Y(at.r[r]), ["h" + r, "r" + r], { size: 14, bold: st.heads });
      g.text("cn" + r, X(at.c[r]), y0 - 15, "c" + r, { size: 14, bold: st.heads });
      for (let q = 0; q < n; q++) {
        const i = at.r[r], j = at.c[q], v = b[r][q], wrong = st.bad && st.bad[0] === r && st.bad[1] === q, focus = st.heads || st.ones || st.axis, lead = st.axis ? (st.axis === "c" ? !i : !j) : !i || !j;
        tile(`t${r}-${q}`, X(j), Y(i), c - 5, v, { dim: focus && !lead ? .45 : 0 });
        if (wrong || hit(i, j)) g.box(`w${r}-${q}`, X(j), Y(i), c - 1, c - 1, { c: "red", fill: "none", on: true, r: 5, layer: 2 });
      }
    }
    // Frames: the first row and column, or the two lines that just traded places.
    if (st.heads || st.ones) {
      const ok = st.ones || [true, true];
      g.box("hr", mid, Y(0), n * c + 4, c + 2, { c: ok[0] ? "g2" : "red", fill: "none", on: true, layer: 2 });
      g.box("hc", X(0), y0 + n * c / 2, c + 2, n * c + 4, { c: ok[1] ? "g1" : "red", fill: "none", on: true, layer: 2 });
    }
    if (st.swap) st.swap.slice(1).forEach((k, q) => st.swap[0] === "c" ? g.box("s" + q, X(k), y0 + n * c / 2, c + 1, n * c + 6, { c: "g2", fill: "none", on: true, layer: 2 }) : g.box("s" + q, mid, Y(k), n * c + 6, c + 1, { c: "g2", fill: "none", on: true, layer: 2 }));
    if (st.kinds) for (let r = 0; r < st.kinds; r++) {
      const wrong = st.bad?.[0] === r, like = b[r][0] === b[0][0];
      g.text("k" + r, x0 + n * c + 8, Y(at.r[r]), wrong ? ["lạ!", "neither"] : !r ? ["gốc", "first"] : like ? ["giống", "same"] : ["ngược", "flip"], { size: 14, a: "start", c: wrong ? "red" : like ? "g2" : "g3", bold: true });
    }
    if (st.axis) {
      const want = Array.from({ length: n }, (_, k) => (k + st.first) % 2), s = Math.min(26, c - 6);
      want.forEach((v, k) => { const [x, y] = st.axis === "c" ? [X(k), 18] : [x0 - 44, Y(k)]; tile("p" + k, x, y, s, v, { r: s / 2, size: 14, c: st.miss.includes(k) ? "red" : v ? "g0" : "line", on: st.miss.includes(k) && !v, edge: 2 }); });
      if (st.axis === "c") g.text("pl", x0 - 8, 18, ["mẫu", "want"], { size: 14, a: "end" }); else g.text("pl", x0 - 44, y0 - 15, ["mẫu", "want"], { size: 14 });
      g.text("pn", mid, bottom + 20, st.miss.length ? [`lệch mẫu: ${st.miss.length} chỗ`, `mismatches: ${st.miss.length}`] : ["khớp mẫu hoàn toàn", "matches the pattern"], { size: 15, bold: true, c: st.miss.length ? "red" : "g2" });
    }
    if (st.goal) {
      // The two chessboards of this size.
      const s = side ? Math.min(30, 170 / n, (W * .46 - 40) / (2 * n)) : 80 / n, wide = n * s, gy = side ? y0 + 30 : bottom + 32, mx = side ? W * .75 : W / 2;
      g.text("gl", mx, gy - 16, ["hai đích có thể", "the two possible goals"], { size: 14, c: "g2", bold: true });
      for (const f of [0, 1]) for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) tile(`g${f}-${i}-${j}`, mx + (f ? 1 : -1) * (wide / 2 + 16) + (j - n / 2 + .5) * s, gy + (i + .5) * s, s - 1, (i + j + f) % 2, { bare: true, r: 2 });
    } else if (side && st.part > 1) {
      const px = Math.max(W * .58, x0 + n * c + 66), items = [["Chỉ có hai kiểu hàng", "Only two kinds of rows"], ["Đủ số 1 để xen kẽ", "The right number of ones"], ["Các cột đúng thứ tự", "Columns in order"], ["Các hàng đúng thứ tự", "Rows in order"]];
      g.text("lt", px, y0 - 15, ["Việc cần làm", "What has to be done"], { size: 15, a: "start" });
      items.forEach((words, k) => {
        const ok = st.check[k], col = ok === null ? "line" : ok ? "g2" : "red", y = y0 + 24 + k * 48;
        g.box("lb" + k, px + 14, y, 28, 28, { t: ok === null ? k + 1 : ok ? "✓" : "✗", c: col, fill: ok === null ? "pane" : "solid", r: 14, size: 15 });
        g.text("lw" + k, px + 42, y, words, { size: 17, a: "start", c: ok === null ? "soft" : "ink" });
      });
    }
    g.text("floor", 0, bottom + 22, "");
  },
};
