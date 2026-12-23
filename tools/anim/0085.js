const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 85, Maximal Rectangle. Every row of a grid of zeros and ones becomes the ground of a histogram, and the best rectangle of each histogram is drawn back onto the grid. Viewers play, pause, step or scrub, switch language, change speed and try random grids. It reads like a matrix to histogram visualizer.",
  limit: 400,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["10100", "10111", "11111", "10010"].map((r) => [...r])] },
    tall: { name: ["Hình cao và hẹp", "Tall and narrow"], input: [["0110", "1110", "0110", "1111"].map((r) => [...r])] },
    none: { name: ["Ít số 1", "Few ones"], input: [["0100", "0001", "1000"].map((r) => [...r])] },
  },
  random() {
    const R = 3 + Math.floor(Math.random() * 2), C = 4 + Math.floor(Math.random() * 3);
    return [Array.from({ length: R }, () => Array.from({ length: C }, () => Math.random() < .72 ? "1" : "0"))];
  },
  code: [
    "heights = [0] * cols; best = 0",
    "for row in matrix:",
    "    for c in range(cols):",
    '        heights[c] = heights[c] + 1 if row[c] == "1" else 0',
    ["    # bài 84 trên heights", "    # problem 84 on heights"],
    "    stack = []",
    "    for i in range(cols + 1):",
    "        h = heights[i] if i < cols else 0",
    "        while stack and heights[stack[-1]] >= h:",
    "            height = heights[stack.pop()]",
    "            left = stack[-1] if stack else -1",
    "            best = max(best, height * (i - left - 1))",
    "        stack.append(i)",
    "return best",
  ],

  record([m]) {
    const R = m.length, C = m[0].length, steps = [], num = (x, k) => x.toLocaleString(k ? "en" : "vi"), s = (x) => x === 1 ? "" : "s";
    // Plain check: grow every rectangle from its top left corner.
    let plain = 0;
    for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
      let w = C;
      for (let b = r; b < R; b++) {
        let k = c;
        while (k < C && m[b][k] === "1") k++;
        w = Math.min(w, k - c);
        if (!w) break;
        plain = Math.max(plain, w * (b - r + 1));
      }
    }
    // The real run, row by row, with every pop kept.
    const rows = [], heights = Array(C).fill(0);
    for (let r = 0; r < R; r++) {
      for (let c = 0; c < C; c++) { heights[c] = m[r][c] === "1" ? heights[c] + 1 : 0; }
      const stack = [], pops = [];
      let top = null;
      for (let i = 0; i <= C; i++) {
        const h = i < C ? heights[i] : 0;
        while (stack.length && heights[stack.at(-1)] >= h) {
          const p = stack.pop(), left = stack.length ? stack.at(-1) : -1, v = heights[p], area = v * (i - left - 1), rect = { a: left + 1, b: i - 1, v, r, area };
          pops.push({ p, i, left, rect });
          if (area && (!top || area > top.area)) top = rect;
        }
        stack.push(i);
      }
      rows.push({ heights: [...heights], pops, top, area: top ? top.area : 0 });
    }
    const best = Math.max(...rows.map((x) => x.area)), star = rows.findIndex((x) => x.area === best), goal = rows[star].top;
    if (best !== plain) throw new Error("recorded run differs from trying every rectangle");

    let done = 0, sofar = 0, record = null;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, done, record, calc: part === 2 ? [{ c: "g2", t: [`lớn nhất tới giờ <strong>${sofar}</strong>`, `largest so far <strong>${sofar}</strong>`] }] : undefined, ...extra });
    const size = (x) => [`${x.v} hàng × ${x.b - x.a + 1} cột`, `${x.v} row${s(x.v)} × ${x.b - x.a + 1} column${s(x.b - x.a + 1)}`], count = m.flat().filter((x) => x === "1").length;
    push(0, ["Hình chữ nhật toàn số 1", "A rectangle of ones"], [`Bảng ${R} hàng, ${C} cột, có ${count} số 1. Tìm hình chữ nhật lớn nhất chỉ gồm <b>toàn số 1</b>.`, `A grid of ${R} row${s(R)} and ${C} column${s(C)} with ${count} one${s(count)}. Find the largest rectangle made of <b>ones only</b>.`]);
    push(0, best ? [`Ở đây lớn nhất là ${best}`, `Here the largest is ${best}`] : ["Ở đây không có số 1 nào", "Here there is no 1 at all"], best ? [`${size(goal)[0]} = <b>${best}</b> ô. Thêm một hàng hay một cột nào nữa cũng dính số 0 hoặc ra khỏi bảng.`, `${size(goal)[1]} = <b>${best}</b> cell${s(best)}. One more row or column would hit a 0 or leave the grid.`] : ["Diện tích là 0.", "The area is 0."], best ? { rect: goal, final: true } : {});
    const rects = R * (R + 1) / 2 * C * (C + 1) / 2;
    push(1, ["Cách dễ nghĩ: thử mọi hình", "The obvious way: every rectangle"], [`Bảng này có <b>${num(rects, 0)}</b> hình chữ nhật, còn phải nhìn vào từng ô của mỗi hình. Bảng 200×200 có hơn <b>404 triệu</b> hình.`, `This grid has <b>${num(rects, 1)}</b> rectangle${s(rects)}, and each needs its cells checked. A 200×200 grid has over <b>404 million</b>.`], { frames: true });
    push(1, ["Mỗi hình có một hàng đáy", "Every rectangle has a bottom row"], best ? [`Thay vì thử mọi góc, hãy hỏi: hình nằm trên <b>hàng đáy nào</b>? Hình vừa thấy có đáy là hàng ${goal.r}. Chỉ có ${R} hàng đáy để thử.`, `Instead of trying all corners, ask: on <b>which row</b> does it stand? The one we saw stands on row ${goal.r}. There ${R === 1 ? "is only 1 row" : `are only ${R} rows`} to try.`]
      : [`Thay vì thử mọi góc, hãy hỏi: hình nằm trên <b>hàng đáy nào</b>? Chỉ có ${R} hàng để thử.`, `Instead of trying all corners, ask: on <b>which row</b> does it stand? There ${R === 1 ? "is only 1 row" : `are only ${R} rows`} to try.`], best ? { rect: goal, final: true, ground: goal.r } : { ground: R - 1 });

    const mid = best ? goal.r : R - 1;
    push(2, ["Mỗi hàng đáy là một biểu đồ cột", "Each bottom row is a histogram"], [`Đứng ở hàng ${mid}, nhìn thẳng lên: mỗi cột có bao nhiêu số 1 <b>liền nhau</b>? Đó là chiều cao cột. Hình lớn nhất trong biểu đồ chính là bài 84.`, `Stand on row ${mid} and look straight up: how many ones stand <b>one on top of another</b> in each column? Those are bar heights. The largest rectangle among them is problem 84.`], { row: mid, lines: [0, 1], calc: undefined });
    for (let r = 0; r < R; r++) {
      const x = rows[r], before = r ? rows[r - 1].heights : Array(C).fill(0), zero = x.heights.map((v, c) => v ? -1 : c).filter((c) => c >= 0), up = C - zero.length;
      push(2, [`Hàng ${r}: cập nhật chiều cao`, `Row ${r}: update the heights`], r === 0 ? ["Hàng đầu: gặp 1 thì cao 1, gặp 0 thì cao 0.", "First row: a 1 gives height 1, a 0 gives height 0."]
        : [`${up ? `Gặp 1: cao thêm 1 (${up} cột). ` : ""}${zero.length ? `Gặp 0: <b>về 0</b> (cột ${zero.join(", ")}). ` : ""}Chỉ cần chiều cao của hàng trước, không phải nhìn lại lên trên.`, `${up ? `A 1 adds one (${up} column${s(up)}). ` : ""}${zero.length ? `A 0 <b>resets to 0</b> (column${s(zero.length)} ${zero.join(", ")}). ` : ""}Only the previous heights are needed, no looking up again.`], { row: r, before, zero, lines: [1, 2, 3] });
      if (r === star && best) {
        // One row in detail, as in problem 84.
        let first = true;
        x.pops.filter(({ rect }) => rect.area).forEach(({ p, i, left, rect }) => {
          const better = rect.area > sofar;
          if (better) { sofar = rect.area; record = rect; }
          push(2, [`Cột ${p}: ${rect.v} × ${rect.b - rect.a + 1} = ${rect.area}`, `Column ${p}: ${rect.v} × ${rect.b - rect.a + 1} = ${rect.area}`], [`${first ? "Dùng ngăn xếp như bài 84. " : ""}Lấy cột ${p} ra vì ${i < C ? `cột ${i} không cao hơn nó` : "đã hết hàng"}. ${left < 0 ? "Bên trái kéo tới đầu hàng." : `Bên trái bị cột ${left} thấp hơn chặn.`}${better ? " <b>Kỷ lục mới.</b>" : ""}`, `${first ? "Use the stack of problem 84. " : ""}Column ${p} is popped because ${i < C ? `column ${i} is no taller` : "the row has ended"}. ${left < 0 ? "On the left it reaches the start." : `On the left the shorter column ${left} stops it.`}${better ? " <b>A new record.</b>" : ""}`], { row: r, rect, pop: p, lines: [5, 6, 7, 8, 9, 10, 11] });
          first = false;
        });
        done = r + 1;
      } else {
        const better = x.area > sofar;
        if (better) { sofar = x.area; record = x.top; }
        done = r + 1;
        push(2, x.area ? [`Hàng ${r}: tốt nhất ${x.area}`, `Row ${r}: best ${x.area}`] : [`Hàng ${r}: không có gì`, `Row ${r}: nothing`], x.area ? [`Chạy bài 84 trên các cột này được <b>${size(x.top)[0]}</b>. ${better ? "Lớn hơn mọi hình trước đó." : `Không vượt được ${sofar}.`}`, `Problem 84 on these bars gives <b>${size(x.top)[1]}</b>. ${better ? "It beats everything before." : `It does not beat ${sofar}.`}`] : ["Mọi cột đều cao 0, không có hình nào đứng trên hàng này.", "Every bar has height 0, so nothing stands on this row."], { row: r, rect: x.top || undefined, lines: [4, 5, 6, 7, 8, 9, 10, 11, 12] });
      }
    }
    const look = best ? { rect: goal, final: true, record: null } : {};
    push(3, [`Kết quả: ${best}`, `Result: ${best}`], best ? [`Lớn nhất trong ${R} biểu đồ: ${size(goal)[0]}, đáy ở hàng ${goal.r}. Mọi hình đều có hàng đáy, nên <b>không sót hình nào</b>.`, `The largest over ${R} histogram${s(R)}: ${size(goal)[1]}, standing on row ${goal.r}. Every rectangle has a bottom row, so <b>none was missed</b>.`] : ["Không có số 1 nào, diện tích là 0.", "There is no 1, so the area is 0."], { ...look, lines: [13] });
    push(3, ["Chi phí", "Cost"], [`Mỗi hàng: cập nhật chiều cao O(cột), rồi bài 84 cũng O(cột). Tổng cộng <b>O(hàng × cột)</b>, bộ nhớ <b>O(cột)</b>.`, `Per row, updating heights takes O(columns) and so does problem 84. In total <b>O(rows × columns)</b> time and <b>O(columns)</b> memory.`], look);
    push(3, ["Điều nên nhớ", "What to remember"], ["Bài toán hai chiều có thể thành nhiều bài một chiều: <b>cố định một cạnh</b>, phần còn lại là bài đã biết cách giải.", "A two-dimensional problem can become many one-dimensional ones: <b>fix one side</b> and what remains is a problem you already know."], look);
    return { m, R, C, rows, answer: best, steps };
  },

  draw(st, g, { m, R, C, rows }) {
    const { W } = g, side = W >= 640, lab = 22, info = side ? 96 : 58, cw = Math.min(side ? 62 : 48, (W - lab - info - 6) / C), ch = Math.min(cw, (side ? 190 : 176) / R), x0 = (W - cw * C - lab - info) / 2 + lab, y0 = 24, X = (c) => x0 + (c + .5) * cw, Y = (r) => y0 + (r + .5) * ch;
    const row = st.row, heights = row === undefined ? null : rows[row].heights, rc = st.rect, inRect = (r, c) => rc && c >= rc.a && c <= rc.b && r <= rc.r && r > rc.r - rc.v, color = st.final ? "g2" : "g0";
    for (let c = 0; c < C; c++) g.text("cx" + c, X(c), 10, String(c), { size: 14 });
    for (let r = 0; r < R; r++) {
      const ground = row === r || st.ground === r;
      g.text("ry" + r, x0 - 13, Y(r), String(r), { size: 14, c: ground ? "red" : "soft", bold: ground });
      for (let c = 0; c < C; c++) {
        const one = m[r][c] === "1", run = heights && r <= row && r > row - heights[c], hit = inRect(r, c);
        g.box(`c${r}-${c}`, X(c), Y(r), cw - 3, ch - 3, { t: m[r][c], size: Math.min(20, ch * .55), r: 3, c: hit ? color : run ? "g1" : one ? "soft" : "line", fill: hit || run ? "tint" : one && !heights ? "pane" : "none", on: hit, ink: one ? "ink" : "soft", dim: heights && !run && !(r === row) && .4 });
      }
    }
    if (row !== undefined || st.ground !== undefined) { const r = row ?? st.ground; g.line("gl", x0 - 2, Y(r) + ch / 2, x0 + cw * C + 2, Y(r) + ch / 2, { c: "red", w: 4, layer: 2 }); }
    // Some of the many rectangles of the trap.
    if (st.frames) [[0, 0, 1, 1], [0, 1, 2, 3], [1, 0, 3, 2], [0, 2, 3, 4], [2, 1, 3, 3], [1, 1, 2, 4]].forEach(([a, b, c, d], k) => {
      const r1 = Math.min(a, R - 1), r2 = Math.min(c, R - 1), c1 = Math.min(b, C - 1), c2 = Math.min(d, C - 1);
      g.box("fr" + k, (X(c1) + X(c2)) / 2, (Y(r1) + Y(r2)) / 2, (c2 - c1 + 1) * cw - 8 - k * 2, (r2 - r1 + 1) * ch - 8 - k * 2, { c: "g" + k % 5, fill: "none", on: true, layer: 2 });
    });
    // Best area found with each row as the ground.
    const rx = x0 + cw * C + 10;
    if (st.part === 2 && st.calc) {
      g.text("rh", rx, 10, side ? ["tốt nhất", "best"] : ["nhất", "best"], { a: "start", size: 14, c: "g2", bold: true });
      for (let r = 0; r < st.done; r++) g.box("rb" + r, rx + 18, Y(r), 36, Math.min(26, ch - 4), { t: rows[r].area, size: 15, c: "g2", fill: st.record && st.record.r === r ? "solid" : "tint" });
    }
    // The histogram standing under the same columns.
    const unit = Math.min(side ? 32 : 28, 120 / R), top = y0 + ch * R + 34, base = top + unit * R;
    if (heights) {
      g.line("base", x0 - 2, base + 1, x0 + cw * C + 2, base + 1, { c: "red", w: 4 });
      heights.forEach((v, c) => {
        const inside = rc && c >= rc.a && c <= rc.b, zero = st.zero?.includes(c);
        if (inside) g.box("hr" + c, X(c), base - rc.v * unit / 2, cw, rc.v * unit, { c: color, fill: "tint", edge: 0, r: 0, layer: 0 });
        g.box("h" + c, X(c), base - v * unit / 2, cw - 5, v * unit, { c: st.pop === c ? "g0" : "g1", fill: inside ? "none" : "tint", on: st.pop === c, edge: v ? 1 : 0, r: 3 });
        for (let k = 1; k < v; k++) g.line(`hl${c}-${k}`, X(c) - cw / 2 + 4, base - k * unit, X(c) + cw / 2 - 4, base - k * unit, { c: "g1", w: 1, dim: true, layer: 1 });
        g.text("hv" + c, X(c), base + 16, String(v), { size: 16, c: zero ? "red" : "ink", bold: true });
        const grew = st.before && v > st.before[c];
        if (st.before && row) g.text("hd" + c, X(c), base - v * unit - 11, grew ? "+1" : st.before[c] ? "→ 0" : "", { size: 14, c: grew ? "g1" : "red", bold: true });
      });
      if (rc) g.box("hrect", (X(rc.a) + X(rc.b)) / 2, base - rc.v * unit / 2, (rc.b - rc.a + 1) * cw - 2, rc.v * unit, { c: color, fill: "none", on: true, r: 2, layer: 2 });
      g.text("hn", side ? rx : x0 + cw * C + 4, base + 16, ["cao", "height"], { a: "start", size: 14 });
    }
    g.text("floor", 0, base + 18, "");
  },
};
