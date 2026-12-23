const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 51, N-Queens. Queens go down the board row by row, lines tie every blocked cell to the queen that attacks it, and a dead end takes queens back. Viewers play, pause, step or scrub, switch language, change speed and try other board sizes. It reads like an N-Queens backtracking visualizer.",
  samples: {
    main: { name: ["Bàn cờ 4×4", "4×4 board"], input: [4] },
    five: { name: ["Bàn cờ 5×5", "5×5 board"], input: [5] },
    none: { name: ["3×3: không có cách", "3×3: no way"], input: [3] },
  },
  random() { return [1 + Math.floor(Math.random() * 6)]; },
  code: [
    "def place(row):",
    "    if row == n:",
    "        result.append(draw(cols)); return",
    "    for c in range(n):",
    ["        # bị một quân hậu phía trên chặn?", "        # attacked by a queen above?"],
    "        if c in used_col or row - c in used_diag \\",
    "                or row + c in used_anti: continue",
    "        cols[row] = c",
    "        used_col.add(c); used_diag.add(row - c)",
    "        used_anti.add(row + c)",
    "        place(row + 1)",
    ["        # gỡ quân hậu ra, thử cột sau", "        # take the queen back, try the next column"],
    "        remove the three marks",
    "place(0)",
  ],

  record([n]) {
    const steps = [], events = [], all = [];
    // The real search, with an event for every move.
    const q = [], hits = (r, c) => q.some((x, k) => x === c || Math.abs(x - c) === r - k);
    let placed = 0;
    const go = (r) => {
      if (r === n) { all.push([...q]); events.push({ type: "found", q: [...q] }); return; }
      let any = false;
      for (let c = 0; c < n; c++) {
        if (hits(r, c)) continue;
        any = true; q.push(c); placed++;
        if (events.length < 6000) events.push({ type: "place", q: [...q] });
        go(r + 1);
        q.pop();
      }
      if (!any && events.length < 6000) events.push({ type: "dead", q: [...q] });
    };
    go(0);
    const sup = (x) => [...String(x)].map((d) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[d]).join(""), num = (x) => [x.toLocaleString("vi"), x.toLocaleString("en")], pow = num(n ** n), size = `${n}×${n}`;
    let combos = 1;
    for (let k = 0; k < n; k++) combos = combos * (n * n - k) / (k + 1);
    combos = num(Math.round(combos));
    let sols = [];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, q: [], sols: [...sols], ...extra });

    const mid = Math.floor((n - 1) / 2);
    push(0, n > 1 ? [`Đặt ${n} quân hậu lên bàn ${size}`, `Put ${n} queens on a ${size} board`] : ["Đặt một quân hậu lên bàn 1×1", "Put one queen on a 1×1 board"], ["Không quân nào được ăn quân nào. Phải liệt kê <b>mọi cách đặt</b> như vậy.", "No queen may attack another. We must list <b>every such arrangement</b>."]);
    push(0, ["Quân hậu ăn theo đường nào?", "What does a queen attack?"], ["Quân hậu khống chế cả <b>hàng</b>, cả <b>cột</b> và <b>hai đường chéo</b> đi qua nó, xa bao nhiêu cũng tới.", "A queen controls her whole <b>row</b>, her whole <b>column</b> and <b>both diagonals</b> through her, at any distance."], { reach: [mid, mid] });
    if (all.length) push(0, ["Một cách đặt hợp lệ", "One valid arrangement"], n > 1 ? [`Không cặp nào chung hàng, cột hay đường chéo. Bàn ${size} có tất cả <b>${all.length}</b> cách.`, `No two share a row, column or diagonal. A ${size} board has <b>${all.length}</b> of these.`] : ["Chỉ có một quân nên không ai ăn ai.", "With a single queen nobody is attacked."], { q: all[0], quiet: true });
    else push(0, ["Có khi không có cách nào", "Sometimes there is no way"], [`Bàn ${size} quá chật: đặt kiểu gì cũng có hai quân ăn nhau. Đáp án là danh sách rỗng.`, `A ${size} board is too tight: some pair always clashes. The answer is an empty list.`], { q: n === 2 ? [0, 1] : [0, 2, 1], clash: n === 2 ? [0, 1] : [1, 2], quiet: true });

    push(1, ["Cách dễ nghĩ: thử mọi cách đặt", "The obvious way: try everything"], n > 1 ? [`Chọn ${n} ô trong ${n * n} ô: <b>${combos[0]}</b> cách. Cho mỗi hàng một quân thì còn ${n}${sup(n)} = <b>${pow[0]}</b> cách. Bàn 8×8: 16.777.216 cách.`, `Pick ${n} of the ${n * n} cells: <b>${combos[1]}</b> ways. With one queen per row, ${n}${sup(n)} = <b>${pow[1]}</b> remain. An 8×8 board has 16,777,216.`] : ["Bàn 1×1 chỉ có một cách. Nhưng bàn 8×8, dù mỗi hàng chỉ một quân, đã có 8⁸ = <b>16.777.216</b> cách.", "A 1×1 board has one way. But an 8×8 board, even with one queen per row, has 8⁸ = <b>16,777,216</b>."], n > 1 ? { q: Array(n).fill(0), quiet: true, clash: [0, 1] } : {});
    if (n > 1) push(1, ["Đặt xong mới kiểm tra là quá muộn", "Checking at the end is too late"], [`Hai quân đầu đã ăn nhau thì đặt tiếp kiểu gì cũng hỏng.${n > 2 ? ` Cách này vẫn thử hết ${n}${sup(n - 2)} = <b>${num(n ** (n - 2))[0]}</b> cách đặt các hàng dưới.` : ""} Phải <b>chặn ngay khi đặt</b>.`, `Once the first two clash, nothing below can help.${n > 2 ? ` This way still tries all ${n}${sup(n - 2)} = <b>${num(n ** (n - 2))[1]}</b> fillings of the rows below.` : ""} We must <b>refuse the bad cell at once</b>.`], { q: [0, 1], quiet: true, clash: [0, 1], waste: true });
    else push(1, ["Đặt xong mới kiểm tra là quá muộn", "Checking at the end is too late"], ["Trên bàn lớn, hai quân đầu đã ăn nhau thì mọi cách đặt tiếp đều vô ích. Phải <b>chặn ngay khi đặt</b>.", "On a larger board, once two queens clash every way to go on is wasted. We must <b>refuse the bad cell at once</b>."]);

    push(2, ["Đi từng hàng, từ trên xuống", "Go row by row, top to bottom"], ["Mỗi hàng có <b>đúng một</b> quân, nên với mỗi hàng chỉ cần chọn cột. Ô nào bị quân phía trên ăn thì bỏ qua.", "Each row holds <b>exactly one</b> queen, so for a row we only choose a column. Skip any cell a queen above attacks."], { lines: [0, 3], tables: true, row: 0 });
    push(2, ["Đường chéo ↘ có chung r − c", "A ↘ diagonal shares r − c"], ["r là số hàng, c là số cột. Đi chéo xuống phải thì cả hai cùng tăng 1, nên <b>r − c không đổi</b>. Mỗi hiệu là một đường chéo.", "r is the row, c the column. Going down and right adds 1 to both, so <b>r − c stays the same</b>. Each difference names one diagonal."], { lines: [5], tables: true, sums: -1 });
    push(2, ["Đường chéo ↙ có chung r + c", "A ↙ diagonal shares r + c"], ["Đi chéo xuống trái thì r tăng 1, c giảm 1, nên <b>r + c không đổi</b>. Ba bảng đánh dấu là đủ để biết ngay một ô có bị ăn không.", "Going down and left, r grows and c shrinks, so <b>r + c stays the same</b>. Three tables of marks tell at once if a cell is attacked."], { lines: [6], tables: true, sums: 1 });

    const budget = 24;
    let spent = 0, e = 0, held = [];
    const list = (r, prev) => { const bad = []; for (let c = 0; c < n; c++) if (prev.some((x, k) => x === c || Math.abs(x - c) === r - k)) bad.push(c); return bad; };
    const back = (to, r) => {
      // Queens that leave before the next move.
      const gone = held.length - r;
      if (gone <= 0) return;
      push(2, gone === 1 ? ["Lùi lại một hàng", "Step back one row"] : [`Lùi lại ${gone} hàng`, `Step back ${gone} rows`], gone === 1 ? [`Gỡ quân ở hàng ${r}, xóa ba dấu của nó, rồi thử cột kế tiếp còn trống ở <b>hàng ${r}</b>.`, `Remove the queen of row ${r}, clear her three marks, and try the next free column in <b>row ${r}</b>.`]
        : [`Hàng ${r + 1} cũng hết cột để thử. Gỡ quân ở các hàng ${r} tới ${held.length - 1}, rồi thử cột kế tiếp ở <b>hàng ${r}</b>.`, `Row ${r + 1} has no other column to try either. Remove the queens of rows ${r} to ${held.length - 1}, then try the next column in <b>row ${r}</b>.`], { q: held.slice(0, r), row: r, tried: [...Array(held[r] + 1).keys()], gone: held.slice(r).map((c, k) => [r + k, c]), tables: true, lines: [11, 12] });
      spent++;
    };
    for (; e < events.length && spent < budget; e++) {
      const v = events[e], r = v.q.length - 1, c = v.q[r];
      if (v.type === "place") {
        back(v.q, r);
        const bad = list(r, v.q.slice(0, r)), freeCount = n - bad.length, tried = [...Array(c).keys()].filter((x) => !bad.includes(x)), old = tried.length ? tried.length > 1 ? [`Các cột ${tried.join(", ")} đã thử rồi. `, `Columns ${tried.join(", ")} have been tried. `] : [`Cột ${tried[0]} đã thử rồi. `, `Column ${tried[0]} has been tried. `] : ["", ""];
        push(2, [`Hàng ${r}: đặt ở cột ${c}`, `Row ${r}: place at column ${c}`], r === 0 ? c ? [`${old[0]}Sang cột <b>${c}</b>: đặt quân hậu và đánh dấu lại từ đầu.`, `${old[1]}Move on to column <b>${c}</b>: place the queen and start marking afresh.`] : ["Hàng đầu chưa bị ai chặn. Đặt quân hậu và <b>đánh dấu</b> cột, r − c, r + c của nó.", "Nothing blocks the first row. Place the queen and <b>mark</b> her column, r − c and r + c."]
          : [`${bad.length > 1 ? `Các cột ${bad.join(", ")}` : `Cột ${bad[0]}`} bị quân phía trên chặn. ${old[0]}${freeCount === 1 ? `Chỉ còn cột <b>${c}</b>.` : `Cột <b>${c}</b> còn trống, đặt thử.`}`, `${bad.length > 1 ? `Columns ${bad.join(", ")} are` : `Column ${bad[0]} is`} blocked from above. ${old[1]}${freeCount === 1 ? `Only column <b>${c}</b> is left.` : `Column <b>${c}</b> is free, so try it.`}`], { q: v.q, row: r, tried, tables: true, lines: r ? [3, 5, 6, 7, 8, 9] : [3, 7, 8, 9] });
        held = v.q; spent++;
      } else if (v.type === "dead") {
        held = v.q;
        push(2, [`Hàng ${v.q.length}: hết chỗ`, `Row ${v.q.length}: no room`], [`Cả ${n} cột đều bị chặn. Các quân phía trên <b>không thể cùng nằm</b> trong một đáp án, khỏi xét các hàng dưới.`, `All ${n} columns are blocked. The queens above <b>cannot be together</b> in any answer, so the rows below need no look.`], { q: v.q, row: v.q.length, dead: true, tables: true, lines: [3, 5, 6] });
        spent++;
      } else {
        held = v.q; sols.push(v.q);
        push(2, [`Đủ ${n} quân: cách thứ ${sols.length}`, `All ${n} placed: number ${sols.length}`], [`Qua hết hàng cuối mà không ai ăn ai. <b>Ghi lại</b> bàn cờ này rồi lùi để tìm tiếp.`, `We passed the last row with no clash. <b>Save</b> this board, then step back to look for more.`], { q: v.q, tables: true, found: true, lines: [1, 2] });
        spent++;
      }
    }
    if (e < events.length) {
      const next = events.slice(e).findIndex((v) => v.type === "found");
      if (next >= 0) {
        const v = events[e + next];
        sols.push(v.q);
        push(2, ["Tua nhanh tới cách kế tiếp", "Fast forward to the next one"], [`Vẫn các bước đặt, bí, lùi như trên, dẫn tới <b>cách thứ ${sols.length}</b>.`, `The same moves, place, get stuck, step back, lead to <b>number ${sols.length}</b>.`], { q: v.q, tables: true, found: true, lines: [1, 2] });
      }
      if (sols.length < all.length || next < 0) {
        sols = [...all];
        push(2, ["Tua nhanh phần còn lại", "Fast forward the rest"], [`Thử nốt các cột còn lại của hàng 0. Tổng cộng tìm được <b>${all.length}</b> cách.`, `Try the remaining columns of row 0. In total <b>${all.length}</b> arrangement${all.length === 1 ? " is" : "s are"} found.`], { q: all.at(-1) || [], tables: true, found: true, lines: [10, 11, 12] });
      }
    }
    push(2, ["Hàng 0 đã thử hết", "Row 0 is exhausted"], [n > 1 ? "Mọi cột của hàng 0 đều đã thử. <b>Không bỏ sót</b> cách nào, vì ta chỉ bỏ qua những ô chắc chắn hỏng." : "Hàng 0 chỉ có một cột và đã thử xong.", n > 1 ? "Every column of row 0 has been tried. <b>Nothing was missed</b>, because we skipped only cells that could never work." : "Row 0 has one column and it has been tried."], { q: [], row: 0, tables: true, over: true, lines: [3] });

    const look = { q: all[0] || [], quiet: true, end: true };
    push(3, all.length ? [`Kết quả: ${all.length} cách`, `Result: ${all.length} arrangement${all.length === 1 ? "" : "s"}`] : ["Kết quả: không có cách nào", "Result: none"], all.length ? [`Mỗi hình nhỏ là một bàn cờ hợp lệ. Cả quá trình chỉ đặt quân <b>${num(placed)[0]}</b> lần.`, `Each small picture is a valid board. The whole search placed a queen only <b>${num(placed)[1]}</b> time${placed === 1 ? "" : "s"}.`] : [`Mọi hướng đều bí, sau ${placed} lần đặt quân. Trả về danh sách rỗng.`, `Every direction got stuck, after placing a queen ${placed} times. Return an empty list.`], look);
    push(3, ["Chi phí", "Cost"], ["Cột không được trùng nên hàng r còn nhiều nhất n − r cột: xấu nhất <b>O(n!)</b>, đường chéo còn cắt thêm nhiều. Bộ nhớ ngoài kết quả: <b>O(n)</b>.", "Columns cannot repeat, so row r has at most n − r choices: <b>O(n!)</b> at worst, and diagonals cut far more. Memory besides the output: <b>O(n)</b>."], look);
    push(3, ["Điều nên nhớ", "What to remember"], ["Quay lui: đặt, <b>đánh dấu</b>, đi sâu, rồi <b>gỡ dấu</b>. Đặt tên cho mỗi đường chéo bằng r − c và r + c thì kiểm tra chỉ tốn O(1).", "Backtracking: place, <b>mark</b>, go deeper, then <b>unmark</b>. Naming diagonals by r − c and r + c makes each check O(1)."], look);
    return { n, all, answer: all.map((b) => b.map((c) => ".".repeat(c) + "Q" + ".".repeat(n - c - 1))), steps };
  },

  draw(st, g, { n, all }) {
    const { W } = g, side = W >= 640, c = Math.min(side ? 72 : 48, (side ? 330 : 204) / n), B = c * n, m = 2 * n - 1;
    const lab = 64, chip = Math.min(30, ((side ? Math.min(430, W - B - 90) : W - 4) - lab) / m), pw = lab + chip * m;
    const x0 = side ? (W - B - pw - 60) / 2 + 20 : (W - B) / 2 + 8, y0 = 24, X = (k) => x0 + (k + .5) * c, Y = (r) => y0 + (r + .5) * c;
    const q = st.q, row = st.row;
    for (let k = 0; k < n; k++) {
      g.text("cx" + k, X(k), 10, String(k), { size: 14, c: "soft" });
      g.text("ry" + k, x0 - 13, Y(k), String(k), { size: 14, c: row === k ? "red" : "soft", bold: row === k });
    }
    g.text("cr", x0 - 13, 10, "r\\c", { size: 13 });
    const why = (r, k) => q.slice(0, r).findIndex((x, i) => x === k || Math.abs(x - k) === r - i);
    for (let r = 0; r < n; r++) for (let k = 0; k < n; k++) {
      let o = { fill: (r + k) % 2 ? "pane" : "none", c: "line", r: 3 };
      const queen = q[r] === k, gone = st.gone?.some(([a, b]) => a === r && b === k);
      if (st.reach) {
        const [a, b] = st.reach, hit = r === a || k === b || Math.abs(r - a) === Math.abs(k - b);
        o = { ...o, c: a === r && b === k ? "red" : hit ? "g1" : "line", fill: hit ? "tint" : "none", on: hit };
      } else if (st.sums) {
        const v = r + st.sums * k, hot = v === (st.sums > 0 ? n - 1 : 0);
        o = { ...o, t: String(v).replace("-", "−"), size: Math.min(20, c * .45), c: hot ? st.sums > 0 ? "g3" : "g1" : "line", fill: hot ? "tint" : "none", on: hot };
      } else if (row === r && !st.quiet) {
        const bad = why(r, k) >= 0;
        o = { ...o, c: queen ? "red" : bad ? "line" : "g2", fill: queen ? "tint" : bad ? "pane" : "tint", on: queen || !bad, t: bad && !queen ? "✗" : "", size: c * .42, ink: st.dead ? "red" : "soft" };
        if (st.dead) o.c = "red";
        if (!bad && st.tried?.includes(k)) o = { ...o, c: "line", dash: true, fill: "none", on: false, t: "↺", ink: "soft", size: c * .34 };
        if (st.over) o = { ...o, c: "line", fill: "pane", on: false };
      } else if (st.waste && r > 1) o = { ...o, dash: true, t: "?", size: c * .4, ink: "soft" };
      if (st.clash?.includes(r) && queen) o = { ...o, c: "red", fill: "tint", on: true };
      if (st.found && queen || st.end && queen) o = { ...o, c: "g2", fill: "tint", on: true };
      if (gone) o = { ...o, t: "", c: "red", dash: true, fill: "none", on: true };
      g.box(`b${r}-${k}`, X(k), Y(r), c - 2, c - 2, { layer: 0, ...o });
    }
    const queen = (key, r, k, o = {}) => g.text(key, X(k), Y(r), "♛", { size: c * .7, c: "ink", ...o });
    if (st.reach) queen("Q", ...st.reach);
    q.forEach((k, r) => queen("q" + r, r, k, { c: st.clash?.includes(r) ? "red" : "ink" }));
    (st.gone || []).forEach(([r, k]) => queen("q" + r, r, k, { dim: true, c: "red" }));
    if (st.clash) { const [a, b] = st.clash; g.line("clash", X(q[a]), Y(a), X(q[b]), Y(b), { c: "red", w: 4, layer: 1 }); }
    // Tie every blocked cell of the current row to the queens that attack it.
    if (row !== undefined && !st.quiet) q.slice(0, row).forEach((k, r) => {
      const d = row - r, to = (key, x, color) => { if (x >= 0 && x < n) g.line(key + r, X(k), Y(r) + c * .3, X(x), Y(row) - c * .22, { c: color, w: 2.5, layer: 1 }); };
      to("lc", k, "g0"); to("ld", k + d, "g1"); to("la", k - d, "g3");
    });

    // Three lookup tables.
    const px = side ? x0 + B + 60 : (W - pw) / 2, py = side ? y0 + 14 : y0 + B + 26, gap = side ? 48 : 33;
    const tables = [["cột", "column"], "r − c", "r + c"], colors = ["g0", "g1", "g3"], last = st.row !== undefined && q.length === st.row + 1 ? st.row : -1;
    if (st.tables) tables.forEach((name, t) => {
      g.text("tn" + t, px, py + t * gap, name, { a: "start", size: 15, c: colors[t], bold: true });
      for (let k = 0; k < (t ? m : n); k++) {
        const v = t === 1 ? k - n + 1 : k, by = q.findIndex((x, r) => (t === 0 ? x : t === 1 ? r - x : r + x) === v), used = by >= 0, fresh = used && by === last, shown = st.sums && t === (st.sums > 0 ? 2 : 1);
        g.box(`t${t}-${k}`, px + lab + (k + .5) * chip, py + t * gap, chip - 3, 25, { t: String(v).replace("-", "−"), size: 14, r: 4, c: used || shown ? colors[t] : "line", fill: used ? "solid" : shown ? "tint" : "none", on: fresh, pop: fresh, ink: used ? undefined : shown ? "ink" : "soft" });
      }
    });
    else if (st.reach) {
      const y = side ? y0 + B / 2 : py + 6;
      g.text("rk", side ? px : W / 2, y, ["Ô viền đậm: bị quân hậu ăn", "Thick cells: attacked by the queen"], { a: side ? "start" : "middle", size: 16, c: "g1", bold: true });
    }
    // Boards found so far.
    const per = side ? 5 : Math.min(5, Math.max(all.length, 1)), tw = Math.min(side ? 52 : 50, (side ? pw : W) / per - 8), ty = py + 3 * gap - (side ? 6 : 8);
    const rows = Math.ceil(all.length / per), shown = Math.min(all.length, 10);
    if (st.sols.length) g.text("sn", px, ty, [`Đã tìm được: ${st.sols.length}`, `Found so far: ${st.sols.length}`], { a: "start", size: 15, c: "g2", bold: true });
    st.sols.slice(0, 10).forEach((b, i) => {
      const inRow = Math.min(per, shown - Math.floor(i / per) * per), left = side ? px : (W - inRow * (tw + 8)) / 2 + 4, x = left + (i % per) * (tw + 8) + tw / 2, y = ty + 16 + tw / 2 + Math.floor(i / per) * (tw + 8), s = tw / n;
      g.box("sb" + i, x, y, tw, tw, { c: "g2", fill: "none", r: 4, on: st.found && i === st.sols.length - 1 });
      b.forEach((k, r) => g.box(`sq${i}-${r}`, x - tw / 2 + (k + .5) * s, y - tw / 2 + (r + .5) * s, s * .72, s * .72, { c: "g2", fill: "solid", r: 2 }));
    });
    g.text("floor", 0, Math.max(y0 + B, all.length ? ty + 10 + Math.min(rows, 2) * (tw + 8) : py + 2 * gap + 12), "");
  },
};
