const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 6, Zigzag Conversion. Letters fly from the string into one buffer per row while a marker bounces between the top and bottom rows, then the rows join into the answer. Viewers play, pause, step or scrub, switch language, change speed and try random strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["PAYPALISHIRING", 3] },
    four: { name: ["4 hàng", "4 rows"], input: ["PAYPALISHIRING", 4] },
    one: { name: ["Chỉ 1 hàng", "Just 1 row"], input: ["ABCDE", 1] },
  },
  random() {
    const n = 6 + Math.floor(Math.random() * 7);
    return [Array.from({ length: n }, () => "ABCDEFGHIKLMNOPRSTUVY"[Math.floor(Math.random() * 21)]).join(""), 2 + Math.floor(Math.random() * 3)];
  },
  code: [
    "if numRows == 1 or numRows >= len(s): return s",
    "rows = [[] for _ in range(numRows)]",
    "row, step = 0, 1",
    "for ch in s:",
    "    rows[row].append(ch)",
    "    if row == 0: step = 1",
    "    elif row == numRows - 1: step = -1",
    "    row += step",
    'return "".join("".join(r) for r in rows)',
  ],

  record([s, R]) {
    const n = s.length, steps = [], turn = 2 * R - 2;
    // Where each letter sits in the drawn zigzag: used for the picture, and to verify the recorded run.
    const spot = [...s].map((_, i) => { if (R === 1) return [0, i]; const k = i % turn, c = Math.floor(i / turn) * (R - 1); return k < R ? [k, c] : [turn - k, c + k - R + 1]; });
    const goal = [...s].map((_, i) => i).sort((a, b) => spot[a][0] - spot[b][0] || a - b), wanted = goal.map((i) => s[i]).join("");
    const cols = Math.max(...spot.map((x) => x[1])) + 1, cells = R * cols, blank = cells - n;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, mode: "zig", ...extra });
    const plural = (x, one) => `${x} ${one}${x === 1 ? "" : "s"}`;

    push(0, [`Viết chữ theo hình zigzag`, "Write the letters in a zigzag"], R > 1 ? [`Lần lượt đi xuống ${R} hàng, rồi đi chéo lên, rồi lại xuống, cứ thế tới hết “${s}”.`, `Go down ${R} rows, then diagonally back up, then down again, until “${s}” runs out.`] : [`Chỉ có 1 hàng, nên “${s}” nằm nguyên trên một dòng.`, `There is only 1 row, so “${s}” simply stays on one line.`]);
    push(0, ["Rồi đọc từng hàng", "Then read row by row"], [`Đọc từ trái qua phải, hàng trên trước: <b>${wanted}</b>. Đó là thứ cần trả về.`, `Read left to right, top row first: <b>${wanted}</b>. That is what we return.`], { mode: "join" });

    push(1, ["Cách dễ nghĩ: vẽ cả bảng", "The obvious way: draw the whole grid"], blank ? [`Tạo bảng ${R} × ${cols} rồi đặt từng chữ vào. ${cells} ô cho ${n} chữ, <b>${blank} ô bỏ trống</b>, và còn phải tính cột cho từng chữ.`, `Make a ${R} × ${cols} grid and place each letter. That is ${cells} cells for ${n} letters, <b>${blank} of them empty</b>, and each letter needs a column too.`] : [`Tạo bảng ${R} × ${cols} rồi đặt từng chữ vào. Ở đây bảng vừa khít, không ô nào trống.`, `Make a ${R} × ${cols} grid and place each letter. Here the grid is an exact fit, with no empty cell.`], { grid: true });
    push(1, ["Chuỗi dài thì phí hơn nhiều", "Far worse for long strings"], ["1000 chữ trên 500 hàng cần bảng 500 × 500 = <b>250000 ô</b>, và đọc lại phải lướt qua mọi ô trống. Mà ta đâu cần biết chữ nằm ở <b>cột</b> nào?", "1000 letters on 500 rows need a 500 × 500 grid: <b>250000 cells</b>, and reading it back walks over every empty one. But do we even need to know the <b>column</b>?"], { grid: true });

    push(2, ["Dồn sang trái: thứ tự không đổi", "Push left: the order stays"], [`Bỏ các khoảng trống đi, mỗi hàng vẫn đọc ra y như cũ. Vậy mỗi chữ chỉ cần biết <b>nó thuộc hàng nào</b>, rồi nối vào cuối hàng đó.`, `Drop the gaps and each row still reads the same. So a letter only needs to know <b>which row it is on</b>, and joins the end of that row.`], { mode: "pack", taken: n });
    if (R === 1 || R >= n) {
      push(2, ["Trường hợp riêng: trả về ngay", "Special case: return at once"], R === 1 ? ["Chỉ có 1 hàng thì hàng đầu cũng là hàng cuối, không có chỗ để đổi hướng: row sẽ chạy ra ngoài. Vì vậy <b>trả về s luôn</b>.", "With 1 row the top is also the bottom, so there is nowhere to bounce and row would leave the range. So <b>return s right away</b>."] : [`Có ${R} hàng mà chỉ ${plural(n, "chữ").replace("s", "")}: mỗi hàng nhiều nhất một chữ. Đọc lại đúng bằng s, nên <b>trả về s luôn</b>.`, `${R} rows for only ${plural(n, "letter")}: no row gets more than one. Reading them back gives s itself, so <b>return s right away</b>.`], { mode: "pack", taken: n, lines: [0] });
    } else {
      const rows = Array.from({ length: R }, () => []);
      let row = 0, step = 1;
      push(2, ["Một xô cho mỗi hàng", "One bucket per row"], [`Tạo ${R} xô rỗng. Viên bi đỏ chỉ hàng hiện tại, bắt đầu ở <b>hàng 0</b> và đi <b>xuống</b>.`, `Make ${R} empty buckets. The red ball marks the current row. It starts at <b>row 0</b>, heading <b>down</b>.`], { mode: "pack", taken: 0, row: 0, step: 1, lines: [0, 1, 2] });
      [...s].forEach((ch, i) => {
        rows[row].push(i);
        const was = step;
        if (row === 0) step = 1; else if (row === R - 1) step = -1;
        const here = row, down = step > 0, flip = was !== step;
        if (i < n - 1) push(2, [`“${ch}” vào hàng ${here}`, `“${ch}” goes to row ${here}`], flip ? (down ? [`Hàng 0 là hàng trên cùng: <b>nảy lại</b>, đổi sang đi xuống.`, `Row 0 is the top: <b>bounce</b> and head down.`] : [`Hàng ${here} là hàng dưới cùng: <b>nảy lại</b>, đổi sang đi lên.`, `Row ${here} is the bottom: <b>bounce</b> and head up.`])
          : here === 0 ? ["Đang ở hàng 0 và đi xuống. Chữ kế tiếp sẽ vào hàng 1.", "We are at row 0, heading down. The next letter goes to row 1."] : down ? [`Chưa chạm đáy nên cứ đi xuống. Kế tiếp là hàng ${here + 1}.`, `Not at the bottom yet, so keep going down. Next is row ${here + 1}.`] : [`Chưa chạm hàng 0 nên cứ đi lên. Kế tiếp là hàng ${here - 1}.`, `Not at row 0 yet, so keep going up. Next is row ${here - 1}.`],
          { mode: "pack", taken: i + 1, row: here, step, flip, lines: [3, 4, ...(flip || here === 0 ? [here === 0 ? 5 : 6] : []), 7] });
        else push(2, [`“${ch}” vào hàng ${here}`, `“${ch}” goes to row ${here}`], [`Đây là chữ cuối cùng. Cả ${n} chữ đã vào đúng xô.`, `That was the last letter. All ${n} are in their buckets.`], { mode: "pack", taken: n, row: here, step, flip, lines: [3, 4, 7] });
        row += step;
      });
      const built = rows.flat();
      if (built.join() !== goal.join()) throw new Error("recorded run differs from reading the drawn zigzag");
      push(2, ["Nối các xô lại", "Join the buckets"], [`Đổ lần lượt từ xô 0 tới xô ${R - 1}, nối thành một chuỗi.`, `Pour them out from bucket 0 to bucket ${R - 1} into one string.`], { mode: "join", lines: [8] });
    }
    push(3, ["Kết quả", "The result"], [`“${s}” thành <b>${wanted}</b>.`, `“${s}” becomes <b>${wanted}</b>.`], { mode: "join" });
    push(3, ["Chi phí", "Cost"], ["Mỗi chữ được đặt vào xô một lần và lấy ra một lần: thời gian <b>O(n)</b>. Các xô giữ đúng n chữ, không có ô trống: bộ nhớ <b>O(n)</b>.", "Each letter goes into a bucket once and comes out once: <b>O(n)</b> time. The buckets hold exactly n letters, with no blanks: <b>O(n)</b> memory."], { mode: "join" });
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi đề bài mô tả một hình vẽ, hãy hỏi: <b>kết quả thật sự cần gì từ hình đó?</b> Ở đây chỉ cần số hàng, và số hàng chỉ nảy lên nảy xuống.", "When a problem describes a drawing, ask <b>what the answer really needs from it</b>. Here it is only the row number, and that just bounces up and down."], { mode: "join" });
    return { s, n, R, spot, goal, cols, answer: wanted, steps };
  },

  draw(st, g, { s, n, R, spot, goal, cols }) {
    const { W } = g, sw = Math.min(54, W / n), sx = (i) => (W - sw * n) / 2 + (i + .5) * sw, sh = Math.min(40, sw * 1.3), sy = 40, color = (i) => "g" + spot[i][0] % 5;
    const wide = Math.max(cols, ...spot.map(([r]) => spot.filter((x) => x[0] === r).length)), both = W > 900 && st.mode === "pack" && st.row !== undefined;
    const side = 84, p = Math.min(56, (Math.min(W, 620) - side) / wide), q = Math.min(62, 236 / R), top = 92 + q / 2, full = side + wide * p, left = both ? Math.max(0, W / 2 - full - 30) : (W - full) / 2;
    const GX = (c) => left + side + (c + .5) * p, GY = (r) => top + r * q, size = Math.min(22, p * .56);
    g.text("sl", sx(0) - sw / 2, 10, st.mode === "join" ? ["ban đầu", "original"] : ["chuỗi s", "string s"], { a: "start", size: 14 });
    [...s].forEach((ch, i) => {
      const inStrip = st.mode === "pack" && st.taken <= i, now = st.mode === "pack" && st.row !== undefined && i === st.taken - 1;
      if (!inStrip) g.box("s" + i, sx(i), sy, sw - 3, sh, { t: ch, size: Math.min(20, sw * .56), c: now ? "red" : "line", dim: st.mode === "pack" && st.row !== undefined && !now ? .4 : false, on: now, layer: 0 });
      let x, y, w = p - 5, h = Math.min(p, q) - 5, f = size;
      if (st.mode === "join") { x = sx(goal.indexOf(i)); y = 148; w = sw - 3; h = sh; f = Math.min(20, sw * .56); }
      else if (inStrip) { x = sx(i); y = sy; w = sw - 3; h = sh; f = Math.min(20, sw * .56); }
      else if (st.mode === "zig") { x = GX(spot[i][1]); y = GY(spot[i][0]); if (!st.grid) w = h = Math.min(p * .74, q * .6); }
      else { x = GX(spot.slice(0, i).filter((q) => q[0] === spot[i][0]).length); y = GY(spot[i][0]); }
      g.box("c" + i, x, y, w, h, { t: ch, size: f, c: inStrip ? "line" : color(i), fill: inStrip ? "pane" : "tint", on: now, pop: now, layer: 1 });
    });
    if (st.mode === "join") {
      // Which stretch of the answer came from which row.
      let a = 0;
      g.text("jl", sx(0) - sw / 2, 112, ["đọc theo hàng", "read by rows"], { a: "start", size: 14 });
      for (let r = 0; r < R; r++) {
        const m = spot.filter((q) => q[0] === r).length;
        if (!m) continue;
        const x1 = sx(a) - sw / 2 + 2, x2 = sx(a + m - 1) + sw / 2 - 2, y = 148 + sh / 2 + 9;
        g.line("j" + r, x1, y, x2, y, { c: "g" + r % 5, w: 4 });
        g.text("jt" + r, (x1 + x2) / 2, y + 17, m * sw > 56 ? [`hàng ${r}`, `row ${r}`] : String(r), { c: "g" + r % 5, bold: true, size: 14 });
        a += m;
      }
    } else {
      const bx = left + 62;
      for (let r = 0; r < R; r++) {
        if (r && st.mode === "pack") g.line("rail" + r, bx, GY(r - 1), bx, GY(r), { c: "line", w: 3 });
        g.text("rl" + r, left, GY(r), [`hàng ${r}`, `row ${r}`], { a: "start", c: "g" + r % 5, bold: true, size: 14 });
        if (st.mode === "pack") { g.box("dot" + r, bx, GY(r), 10, 10, { r: 5, c: "line", fill: "solid" }); if (st.row !== undefined) g.box("bucket" + r, GX(0) + (wide - 1) * p / 2, GY(r), wide * p - 1, Math.min(p, q) + 1, { layer: 0, c: "line", fill: "none", dash: true }); }
      }
      if (st.mode === "zig") {
        for (let i = 1; i < n; i++) g.line("z" + i, GX(spot[i - 1][1]), GY(spot[i - 1][0]), GX(spot[i][1]), GY(spot[i][0]), { c: "soft", w: 3 });
        if (st.grid) for (let r = 0; r < R; r++) for (let c = 0; c < cols; c++) if (!spot.some((q) => q[0] === r && q[1] === c)) g.box(`e${r}-${c}`, GX(c), GY(r), p - 5, Math.min(p, q) - 5, { c: "red", fill: "pane", dash: true, layer: 0 });
      }
      if (st.row !== undefined) {
        g.box("ball", bx, GY(st.row), 22, 22, { r: 11, c: "red", fill: "solid", t: st.step > 0 ? "↓" : "↑", size: 15, layer: 2 });
        g.text("dir", W / 2, GY(R - 1) + q / 2 + 18, st.flip ? (st.step > 0 ? ["nảy lại: đi xuống", "bounce: go down"] : ["nảy lại: đi lên", "bounce: go up"]) : st.step > 0 ? ["đang đi xuống, step = +1", "going down, step = +1"] : ["đang đi lên, step = -1", "going up, step = -1"], { c: st.flip ? "red" : "soft", bold: st.flip, size: 15 });
      }
      if (both) {
        // On a wide screen, the zigzag itself grows beside the buckets.
        const zx = (c) => W / 2 + 60 + (c + .5) * p;
        for (let i = 0; i < n; i++) {
          if (i) g.line("y" + i, zx(spot[i - 1][1]), GY(spot[i - 1][0]), zx(spot[i][1]), GY(spot[i][0]), { c: i < st.taken ? "soft" : "line", w: 2, dim: i >= st.taken });
          g.box("o" + i, zx(spot[i][1]), GY(spot[i][0]), Math.min(p, q) * .7, Math.min(p, q) * .7, { t: s[i], size: Math.max(13, size * .8), r: 20, c: i === st.taken - 1 ? "red" : i < st.taken ? color(i) : "line", on: i === st.taken - 1, dim: i >= st.taken ? .4 : false });
        }
        g.text("zt", W / 2 + 60, 78, ["hình zigzag, chỉ để so sánh", "the zigzag, just to compare"], { a: "start", size: 14 });
        g.text("bt", left + side, 78, ["các xô (rows)", "the buckets (rows)"], { a: "start", size: 14 });
      }
    }
    g.text("floor", 0, GY(R - 1) + q / 2 + 22, "");
  },
};
