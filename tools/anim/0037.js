const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 37, Sudoku Solver. Digits appear on a 9 by 9 grid, the most limited cell first, and a wrong guess is taken back in front of the viewer. Viewers play, pause, step or scrub, switch language, change speed and try random puzzles. It reads like a Sudoku backtracking visualizer.",
  limit: 1000,
  samples: {
    main: { name: ["Có một lần đoán sai", "One wrong guess"], input: ["400587009000100030067000408000001300000740000812603000000020903000306520200075100"] },
    easy: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["530070000600195000098000060800060003400803001700020006060000280000419005000080079"] },
    hard: { name: ["Đoán nhiều hơn", "More guessing"], input: ["340800002850103406100470005000000004020600091500020608001000267060009000000208000"] },
  },
  random() {
    // Shuffle a solved grid, then clear cells while the puzzle keeps a single solution.
    const mix = (x) => { for (let i = x.length - 1; i; i--) { const j = Math.floor(Math.random() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; } return x; };
    const lines = () => mix([0, 1, 2]).flatMap((b) => mix([0, 1, 2]).map((k) => b * 3 + k));
    const names = mix([1, 2, 3, 4, 5, 6, 7, 8, 9]), rows = lines(), cols = lines();
    const cells = rows.flatMap((r) => cols.map((c) => names[(r * 3 + Math.floor(r / 3) + c) % 9]));
    let cleared = 0;
    for (const k of mix([...Array(81).keys()])) {
      const v = cells[k];
      cells[k] = 0;
      if (this.search_(cells, { limit: 2 }).found > 1) cells[k] = v; else if (++cleared === 48) break;
    }
    return [cells.join("")];
  },
  input: ([board]) => [board.flat().join("").replace(/\./g, "0")],
  expected: (c) => c.output.flat().join(""),
  code: [
    "def candidates(r, c):",
    "    return ALL & ~(rows[r] | cols[c] | boxes[box(r, c)])",
    "",
    "def fill(k):",
    "    if k == len(empty): return True",
    ["    # chọn ô trống có ít chữ số hợp lệ nhất", "    # pick the empty cell with the fewest candidates"],
    "    best = min(empty[k:], key=count_candidates)",
    "    if no candidates: return False",
    "    for digit in candidates(best):",
    "        place(digit)",
    "        if fill(k + 1): return True",
    "        undo(digit)",
    "    return False",
  ],

  box: (k) => Math.floor(k / 27) * 3 + Math.floor(k % 9 / 3),
  /* Backtracking over the empty cells. With `plain`, cells are taken in reading order; otherwise the cell with the fewest candidates comes first. */
  search_(cells, { limit = 1, plain = false, cap = Infinity, on = () => {} } = {}) {
    const b = [...cells], rows = Array(9).fill(0), cols = Array(9).fill(0), boxes = Array(9).fill(0), empty = [], ALL = 0x3fe;
    const flip = (k, bit) => { rows[Math.floor(k / 9)] ^= bit; cols[k % 9] ^= bit; boxes[this.box(k)] ^= bit; };
    const free = (k) => ALL & ~(rows[Math.floor(k / 9)] | cols[k % 9] | boxes[this.box(k)]);
    const count = (x) => { let c = 0; for (; x; x &= x - 1) c++; return c; };
    b.forEach((v, k) => v ? flip(k, 1 << v) : empty.push(k));
    const out = { found: 0, undone: 0, placed: 0, solution: null };
    const fill = (d) => {
      if (d === empty.length) { out.found++; out.solution ??= [...b]; return out.found >= limit; }
      let best = d, least = 10;
      if (!plain) for (let i = d; i < empty.length; i++) { const c = count(free(empty[i])); if (c < least) { least = c; best = i; if (c <= 1) break; } }
      [empty[d], empty[best]] = [empty[best], empty[d]];
      const k = empty[d], choices = [];
      for (let v = 1; v <= 9; v++) if (free(k) >> v & 1) choices.push(v);
      if (!choices.length) on({ type: "dead", k });
      for (const [turn, v] of choices.entries()) {
        flip(k, 1 << v); b[k] = v; out.placed++;
        on({ type: "place", k, v, choices, turn });
        if (fill(d + 1)) return true;
        flip(k, 1 << v); b[k] = 0;
        if (++out.undone > cap) return true;
        on({ type: "undo", k, v, last: turn === choices.length - 1 });
      }
      return false;
    };
    fill(0);
    return out;
  },

  record([text]) {
    const start = [...text].map(Number), steps = [], events = [], empties = start.filter((v) => !v).length;
    const smart = this.search_(start, { on: (e) => { if (events.length < 4000) events.push(e); } }), cap = 200000, naive = this.search_(start, { plain: true, cap });
    let b = [...start], unsure = [], shaky = [];
    const at = (k) => [`hàng ${Math.floor(k / 9) + 1}, cột ${k % 9 + 1}`, `row ${Math.floor(k / 9) + 1}, column ${k % 9 + 1}`];
    const push = (part, title, words, extra = {}) => steps.push({ part, title, text: words, b: [...b], shaky: [...shaky], panel: part === 2, ...extra });
    const big = (n, k) => n > cap ? [`hơn ${cap.toLocaleString("vi")}`, `over ${cap.toLocaleString("en")}`][k] : n.toLocaleString(k ? "en" : "vi");

    push(0, ["Điền hết các ô trống", "Fill in every empty cell"], [`Còn ${empties} ô trống. Mỗi <b>hàng</b>, mỗi <b>cột</b> và mỗi <b>khối 3×3</b> phải có đủ các số 1 tới 9, không trùng.`, `${empties} cells are empty. Every <b>row</b>, <b>column</b> and <b>3×3 box</b> must hold 1 to 9 with no repeats.`]);
    const demo = start.findIndex((v, k) => !v && start.some((_, q) => q !== k && (Math.floor(q / 9) === Math.floor(k / 9) || q % 9 === k % 9)) && Math.floor(k / 9) > 2);
    push(0, ["Ba luật cho mỗi ô", "Three rules for every cell"], [`Ô ở ${at(demo)[0]}: số đã có trong hàng, cột hoặc khối của nó thì <b>không được dùng lại</b>.`, `The cell at ${at(demo)[1]}: a digit already in its row, column or box <b>cannot be used again</b>.`], { k: demo, panel: true });

    // The trap: reading order, smallest legal digit, until the first dead end.
    const greedy = [...start], seq = [];
    const legal = (g, k) => [1, 2, 3, 4, 5, 6, 7, 8, 9].filter((v) => !g.some((w, q) => w === v && (Math.floor(q / 9) === Math.floor(k / 9) || q % 9 === k % 9 || this.box(q) === this.box(k))));
    let stuck = -1;
    for (let k = 0; k < 81 && stuck < 0; k++) if (!greedy[k]) { const c = legal(greedy, k); if (c.length) { greedy[k] = c[0]; seq.push(k); } else stuck = k; }
    push(1, ["Cách dễ nghĩ: điền từ trái sang phải", "The obvious way: left to right"], ["Đi lần lượt từng ô, đặt <b>số nhỏ nhất còn hợp lệ</b>. Bí thì lùi lại, thử số khác.", "Go cell by cell and place the <b>smallest digit still allowed</b>. If stuck, step back and try another."], { b: greedy, shaky: seq });
    if (stuck >= 0) push(1, ["Bí rất sớm", "Stuck very soon"], [`Ô ở ${at(stuck)[0]} không còn số nào hợp lệ. Sai lầm nằm ở đâu đó trong ${seq.length} ô đã điền, mà <b>không biết ô nào</b>.`, `The cell at ${at(stuck)[1]} has no digit left. The mistake is somewhere in the ${seq.length} cells already filled, and <b>we cannot tell which</b>.`], { b: greedy, shaky: seq, k: stuck, dead: true, panel: true });
    else push(1, ["Lần này may mắn", "Lucky this time"], ["Với bảng này, cách đó đi thẳng tới đáp án. Đa số bảng thì không.", "On this puzzle that walks straight to the answer. On most it does not."], { b: greedy, shaky: seq });
    push(1, ["Lùi quá nhiều", "Far too much stepping back"], [`Với bảng này, đi từ trái sang phải phải xóa làm lại <b>${big(naive.undone, 0)} lần</b>. Nếu luôn chọn <b>ô ít lựa chọn nhất</b>, chỉ cần <b>${big(smart.undone, 0)} lần</b>.`, `On this puzzle, going left to right erases a digit <b>${big(naive.undone, 1)} times</b>. Always choosing the <b>cell with the fewest options</b> erases only <b>${big(smart.undone, 1)}</b>.`]);

    push(2, ["Chọn ô ít lựa chọn nhất", "Pick the cell with the fewest options"], ["Ô chỉ còn một số hợp lệ thì <b>điền luôn, không phải đoán</b>. Ô không còn số nào thì biết ngay là đã sai.", "A cell with one legal digit is <b>filled with no guessing</b>. A cell with none tells us at once that something is wrong."], { lines: [3, 5, 6], panel: false });
    let forced = 0, batch = [];
    const flush = () => {
      if (!batch.length) return;
      const cells = batch;
      batch = [];
      push(2, cells.length > 1 ? [`Điền tiếp ${cells.length} ô`, `Fill ${cells.length} more`] : ["Điền tiếp một ô", "Fill one more"], [`${cells.length > 1 ? "Lần lượt từng ô chỉ còn" : "Ô này cũng chỉ còn"} <b>đúng một</b> số hợp lệ, nhờ các ô vừa điền trước đó.`, `${cells.length > 1 ? "One after another, each has" : "It too has"} <b>exactly one</b> legal digit, thanks to the cells filled before.`], { fresh: cells, lines: [5, 6, 8, 9, 10], panel: false });
    };
    const mark = (k) => { if (unsure.length) shaky.push(k); };
    let n = 0;
    for (; n < events.length && steps.length < 58; n++) {
      const e = events[n];
      if (e.type === "place" && e.choices.length === 1) {
        const before = [...b];
        b[e.k] = e.v; mark(e.k);
        if (++forced <= 3) push(2, [`Chỉ còn số ${e.v}`, `Only ${e.v} is left`], [`Ô ở ${at(e.k)[0]}: mọi số khác đã bị hàng, cột hoặc khối chặn. Điền <b>${e.v}</b>.`, `The cell at ${at(e.k)[1]}: every other digit is blocked by its row, column or box. Write <b>${e.v}</b>.`], { k: e.k, before, lines: [0, 1, 5, 6, 8, 9] });
        else { batch.push(e.k); if (batch.length === 6) flush(); }
      } else if (e.type === "place") {
        flush();
        // The last option left at a cell is no guess any more; it is as sure as what came before it.
        const before = [...b], sure = e.turn === e.choices.length - 1;
        if (!sure) unsure.push(e.k);
        mark(e.k);
        const view = { b: b.map((v, k) => k === e.k ? e.v : v), k: e.k, before, guess: unsure.length > 0 };
        if (e.turn) push(2, [`Thử số tiếp theo: ${e.v}`, `Try the next digit: ${e.v}`], [`${e.choices[e.turn - 1]} đã sai, nên ô ở ${at(e.k)[0]} chuyển sang <b>${e.v}</b>${sure ? ", lựa chọn cuối cùng của nó" : ""}.`, `${e.choices[e.turn - 1]} was wrong, so the cell at ${at(e.k)[1]} moves on to <b>${e.v}</b>${sure ? ", its last option" : ""}.`], { ...view, lines: [8, 9] });
        else push(2, [`Phải đoán: ${e.choices.join(" hoặc ")}`, `Time to guess: ${e.choices.join(" or ")}`], [`Không ô nào còn đúng một số. Ô ít nhất có ${e.choices.length} lựa chọn, ở ${at(e.k)[0]}. Thử <b>${e.v}</b> trước và nhớ chỗ này.`, `No cell is down to one digit. The best has ${e.choices.length} options, at ${at(e.k)[1]}. Try <b>${e.v}</b> first and remember this spot.`], { ...view, lines: [5, 6, 8, 9] });
        b[e.k] = e.v;
      } else if (e.type === "dead") {
        flush();
        push(2, ["Ngõ cụt", "Dead end"], [`Ô ở ${at(e.k)[0]} không còn số nào hợp lệ. Vậy <b>lần đoán gần nhất đã sai</b>.`, `The cell at ${at(e.k)[1]} has no legal digit. So <b>the latest guess was wrong</b>.`], { k: e.k, dead: true, lines: [7] });
      } else {
        const gone = [];
        for (; n < events.length && events[n].type === "undo"; n++) {
          const u = events[n];
          gone.push(u.k); b[u.k] = 0; shaky = shaky.filter((x) => x !== u.k);
          if (unsure.at(-1) === u.k) { unsure.pop(); if (!u.last) { n++; break; } }
        }
        n--;
        push(2, ["Lùi về chỗ đoán", "Step back to the guess"], [`Xóa ${gone.length} số đã điền kể từ lần đoán đó. Mọi ô trước đó <b>vẫn giữ nguyên</b>.`, `Erase the ${gone.length} digit${gone.length === 1 ? "" : "s"} written since that guess. Everything before it <b>stays</b>.`], { gone, lines: [11], panel: false });
      }
    }
    flush();
    b = [...smart.solution]; shaky = [];
    if (n < events.length || events.length >= 4000) push(2, ["Tua nhanh", "Fast forward"], [`Phần còn lại lặp lại đúng các bước vừa xem: điền, đoán, lùi. Tổng cộng ${big(smart.placed, 0)} lần đặt số.`, `The rest repeats the same moves: fill, guess, step back. In total ${big(smart.placed, 1)} digits are placed.`], { fresh: start.map((v, k) => v ? -1 : k), lines: [8, 9, 10, 11], panel: false });
    push(3, ["Xong", "Done"], [`Điền xong ${empties} ô, chỉ phải xóa ${big(smart.undone, 0)} số. Mỗi hàng, cột và khối đều có đủ 1 tới 9.`, `All ${empties} cells are filled and only ${big(smart.undone, 1)} digit${smart.undone === 1 ? " was" : "s were"} erased. Each row, column and box holds 1 to 9.`], { lines: [4], done: true });
    push(3, ["Chi phí", "Cost"], ["Xấu nhất vẫn là <b>hàm mũ</b>, vì đây là tìm kiếm có thử sai. Nhưng bảng cố định 9×9, và chọn ô ít lựa chọn nhất cắt bỏ phần lớn các nhánh. Bộ nhớ O(1).", "The worst case is still <b>exponential</b>, as with any trial and error. But the grid is fixed at 9×9, and the fewest-options rule prunes most branches. O(1) memory."], { done: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi quay lui, hãy xử lý <b>chỗ bị ràng buộc nhất trước</b>: đoán ít hơn, và nếu sai thì biết sớm hơn.", "When backtracking, handle the <b>most constrained spot first</b>: you guess less, and you find mistakes sooner."], { done: true });
    return { start, answer: b.join(""), steps };
  },

  draw(st, g, { start }) {
    const { W } = g, side = W >= 640, c = Math.min(side ? 38 : 36, (W - 4) / 9), grid = c * 9, chip = side ? 36 : Math.min(38, (W - 4) / 9);
    const x0 = side ? (W - grid - 60 - chip * 9) / 2 : (W - grid) / 2, y0 = 4, X = (k) => x0 + (k % 9 + .5) * c, Y = (k) => y0 + (Math.floor(k / 9) + .5) * c, box = PROBLEM.box, sees = (a, b) => Math.floor(a / 9) === Math.floor(b / 9) || a % 9 === b % 9 || box(a) === box(b);
    st.b.forEach((v, k) => {
      const here = k === st.k, given = start[k], area = st.k !== undefined && sees(k, st.k), fresh = st.fresh?.includes(k), gone = st.gone?.includes(k), shaky = st.shaky.includes(k);
      const color = here ? st.dead || gone ? "red" : st.guess ? "g1" : "g2" : gone ? "red" : given ? "line" : shaky ? "g1" : v ? "g2" : "line";
      g.box("c" + k, X(k), Y(k), c - 2, c - 2, { t: v || (here && st.dead ? "✗" : ""), size: c * .52, r: 3, c: color, bold: !!given, ink: given || !v ? here && st.dead ? "red" : "ink" : shaky || here && st.guess ? "g1" : "g2", fill: here || fresh || gone || area && st.panel ? "tint" : given ? "pane" : "none", on: here || fresh || gone, pop: here });
    });
    for (let q = 0; q <= 3; q++) {
      g.line("h" + q, x0, y0 + q * 3 * c, x0 + grid, y0 + q * 3 * c, { c: "ink", w: 2, layer: 2 });
      g.line("v" + q, x0 + q * 3 * c, y0, x0 + q * 3 * c, y0 + grid, { c: "ink", w: 2, layer: 2 });
    }
    const px = side ? x0 + grid + 60 : (W - chip * 9) / 2, py = side ? y0 + grid / 2 - 40 : y0 + grid + 26;
    if (st.panel && st.k !== undefined) {
      const b = st.before || st.b, k = st.k, r = Math.floor(k / 9) + 1;
      g.text("pt", px, py, [`Hàng ${r}, cột ${k % 9 + 1}: số nào còn dùng được?`, `Row ${r}, column ${k % 9 + 1}: which digits are free?`], { a: "start", size: side ? 17 : 15, c: "ink", bold: true });
      for (let v = 1; v <= 9; v++) {
        const why = [];
        b.forEach((w, q) => { if (w !== v || q === k) return; if (Math.floor(q / 9) === r - 1) why.push(0); if (q % 9 === k % 9) why.push(1); if (box(q) === box(k)) why.push(2); });
        const free = !why.length, mine = free && st.b[k] === v, x = px + (v - .5) * chip;
        g.box("d" + v, x, py + 36, chip - 5, chip - 5, { t: v, size: 18, c: free ? mine && !st.guess ? "g2" : "g1" : "line", fill: mine ? "solid" : free ? "tint" : "none", on: free, dim: !free && .55 });
        if (!free) g.text("y" + v, x, py + 36 + chip / 2 + 8, [["H", "R"], ["C", "C"], ["K", "B"]][why[0]], { size: 13, c: "soft" });
      }
      g.text("pk", px, py + 36 + chip / 2 + 30, side ? ["Bị chặn bởi: H hàng, C cột, K khối 3×3", "Blocked by: R row, C column, B 3×3 box"] : ["Chặn bởi: H hàng, C cột, K khối", "Blocked by: R row, C column, B box"], { a: "start", size: 14 });
    } else if (side) {
      const key = [["g2", ["số chắc chắn", "certain digit"]], ["g1", ["số điền thử", "digit on trial"]], ["soft", ["số cho sẵn", "given digit"]]];
      key.forEach(([color, words], q) => { g.box("ky" + q, px + 14, py + q * 36, 26, 26, { t: "5", size: 15, c: color === "soft" ? "line" : color, ink: color === "soft" ? "ink" : color, bold: color === "soft", fill: color === "soft" ? "pane" : "none", r: 3 }); g.text("kt" + q, px + 38, py + q * 36, words, { a: "start", size: 16, c: "ink" }); });
    }
    g.text("floor", 0, side ? 0 : py + 36 + chip / 2 + 30, "");
  },
};
