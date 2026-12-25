const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 36, Valid Sudoku. Each digit on the 9 by 9 grid is checked against three notes, one for its row, one for its column and one for its 3 by 3 box, until a repeat shows up or the grid is done. Viewers play, pause, step or scrub, switch language, change speed and try random grids.",
  limit: 2000,
  samples: {
    main: { name: ["Trùng trong khối", "Repeat in a box"], input: [["53..7....", "6..195...", ".98....6.", "8...6...3", "4..8.3..1", "7...2...6", ".6....28.", "...419..5", "....8..72"].map((r) => [...r])] },
    good: { name: ["Hợp lệ", "Valid"], input: [["53..7....", "6..195...", ".98....6.", "8...6...3", "4..8.3..1", "7...2...6", ".6....28.", "...419..5", "....8..79"].map((r) => [...r])] },
    col: { name: ["Trùng trong cột", "Repeat in a column"], input: [["83..7....", "6..195...", ".98....6.", "8...6...3", "4..8.3..1", "7...2...6", ".6....28.", "...419..5", "....8..79"].map((r) => [...r])] },
  },
  random() {
    const mix = (x) => { for (let i = x.length - 1; i; i--) { const j = Math.floor(Math.random() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; } return x; };
    const lines = () => mix([0, 1, 2]).flatMap((b) => mix([0, 1, 2]).map((k) => b * 3 + k)), names = mix([1, 2, 3, 4, 5, 6, 7, 8, 9]), cols = lines();
    const board = lines().map((r) => cols.map((c) => Math.random() < .4 ? String(names[(r * 3 + Math.floor(r / 3) + c) % 9]) : "."));
    if (Math.random() < .6) board[Math.floor(Math.random() * 9)][Math.floor(Math.random() * 9)] = String(1 + Math.floor(Math.random() * 9));
    return [board];
  },
  code: [
    "rows, cols, boxes = [0] * 9, [0] * 9, [0] * 9",
    "for r in range(9):",
    "    for c in range(9):",
    "        if board[r][c] == '.': continue",
    "        bit = 1 << int(board[r][c])",
    "        b = (r // 3) * 3 + c // 3",
    "        if (rows[r] | cols[c] | boxes[b]) & bit:",
    "            return False",
    "        rows[r] |= bit",
    "        cols[c] |= bit",
    "        boxes[b] |= bit",
    "return True",
  ],

  record([board]) {
    const steps = [], cells = board.flat().map((v) => v === "." ? 0 : Number(v)), filled = cells.flatMap((v, k) => v ? [k] : []), box = (k) => Math.floor(k / 27) * 3 + Math.floor(k % 9 / 3), row = (k) => Math.floor(k / 9), col = (k) => k % 9;
    const notes = [0, 1, 2].map(() => Array.from({ length: 9 }, () => [])), of = [row, col, box], NAME = [["hàng", "row"], ["cột", "column"], ["khối", "box"]];
    let done = 0;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, done, ...extra });
    const view = (k) => [0, 1, 2].map((q) => [...notes[q][of[q](k)]]);
    // Truth by comparing every pair.
    const clash = (a, b) => cells[a] && cells[a] === cells[b] && of.some((f) => f(a) === f(b));
    const truth = !filled.some((a, i) => filled.slice(0, i).some((b) => clash(a, b)));
    const lines = [0, 1].map((q) => filled.some((a, i) => filled.slice(0, i).some((b) => cells[a] === cells[b] && of[q](a) === of[q](b))));

    push(0, ["Bảng này có phạm luật không?", "Does this grid break a rule?"], [`Bảng 9×9 đã điền ${filled.length} số. Hỏi: các số <b>đang có</b> có phạm luật Sudoku không?`, `A 9×9 grid with ${filled.length} digit${filled.length === 1 ? "" : "s"} filled in. Do the digits <b>already there</b> break a Sudoku rule?`]);
    const demo = filled.find((k) => row(k) > 2 && col(k) > 2 && row(k) < 6) ?? filled[0] ?? 40;
    push(0, ["Ba luật", "Three rules"], ["Trong mỗi <b>hàng</b>, mỗi <b>cột</b> và mỗi <b>khối 3×3</b>, không số nào được xuất hiện hai lần.", "In every <b>row</b>, every <b>column</b> and every <b>3×3 box</b>, no digit may appear twice."], { k: demo, area: true });
    push(0, ["Không cần giải Sudoku", "No need to solve it"], ["Chỉ hỏi số đã điền có trùng không. Bảng <b>không giải được</b> mà chưa trùng thì vẫn là hợp lệ.", "We only ask about repeats among the filled digits. A grid that <b>cannot be solved</b> but has no repeat still counts as valid."]);

    const late = filled.find((a, i) => filled.slice(0, i).some((b) => clash(a, b))), pair = !truth && !lines[0] && !lines[1] ? { k: late, twins: filled.filter((b) => b < late && clash(late, b)), digit: cells[late], boxed: true } : {};
    push(1, ["Bẫy 1: quên khối 3×3", "Trap 1: forgetting the boxes"], truth ? ["Chỉ xét hàng và cột thì hai số giống nhau nằm <b>chéo nhau trong một khối</b> sẽ lọt qua. Phải xét cả ba luật."  , "With rows and columns only, two equal digits placed <b>diagonally in one box</b> slip through. All three rules must be checked."]
      : lines[0] || lines[1] ? [`Bảng này sai ngay ở ${lines[0] ? "hàng" : "cột"}, nên dễ thấy. Nhưng hai số giống nhau nằm <b>chéo trong một khối</b> thì xét hàng và cột không thấy được.`, `This grid already fails in a ${lines[0] ? "row" : "column"}. But two equal digits placed <b>diagonally in one box</b> would slip past a row and column check.`]
      : ["Ở bảng này mọi hàng và mọi cột <b>đều không trùng</b>. Chỉ xét hàng và cột thì ta trả lời sai!", "In this grid every row and every column is <b>free of repeats</b>. Checking only those gives the wrong answer!"], pair);
    push(1, ["Bẫy 2: so từng số với hàng xóm", "Trap 2: compare with every neighbour"], [`Mỗi ô có <b>20 ô</b> chung hàng, cột hoặc khối. ${filled.length} số thì phải nhìn ${filled.length} × 20 = <b>${filled.length * 20}</b> ô, mà phần lớn là nhìn lại.`, `Each cell shares a row, column or box with <b>20 others</b>. For ${filled.length} digit${filled.length === 1 ? "" : "s"} that is ${filled.length} × 20 = <b>${filled.length * 20}</b> looks, most of them repeated.`], { k: demo, area: true });

    push(2, ["Ghi sổ thay vì nhìn lại", "Take notes instead"], ["Giữ cho mỗi hàng, cột, khối một <b>tờ ghi chú</b> các số đã gặp: 9 + 9 + 9 = 27 tờ. Mỗi ô chỉ hỏi ba tờ của nó.", "Keep a <b>note</b> of the digits seen for each row, column and box: 9 + 9 + 9 = 27 notes. Each cell asks only its own three."], { k: demo, area: true, notes: [[], [], []], lines: [0] });
    push(2, ["Ô này thuộc khối nào?", "Which box is a cell in?"], ["Đánh số khối 0 tới 8. Hàng chia 3 cho biết <b>dải ngang</b>, cột chia 3 cho biết <b>dải dọc</b>: khối = (hàng // 3) × 3 + cột // 3.", "Number the boxes 0 to 8. Row divided by 3 gives the <b>band</b>, column divided by 3 the <b>stack</b>: box = (row // 3) × 3 + column // 3."], { k: demo, numbers: true, calc: [{ t: `(${row(demo)} // 3) × 3 + ${col(demo)} // 3 = <strong>${box(demo)}</strong>`, c: "g3" }], lines: [5] });
    let answer = true, count = 0;
    const seen = [];
    for (let i = 0; i < filled.length && answer; i++) {
      const k = filled[i], v = cells[k], before = view(k), hits = [0, 1, 2].filter((q) => before[q].includes(v)), at = [`Hàng ${row(k)}, cột ${col(k)}, khối ${box(k)}`, `Row ${row(k)}, column ${col(k)}, box ${box(k)}`];
      if (hits.length) {
        const twins = filled.slice(0, i).filter((b) => clash(k, b)), names = (e) => hits.map((q) => `${NAME[q][e]} ${of[q](k)}`).join(e ? " and " : " và ");
        answer = false; done = k;
        push(2, [`Số ${v} đã có rồi!`, `${v} is already there!`], [`${at[0]}: tờ ghi của <b>${names(0)}</b> đã có số ${v}. Bảng phạm luật, <b>dừng ngay</b>.`, `${at[1]}: the note of <b>${names(1)}</b> already has a ${v}. The grid breaks a rule, so <b>stop here</b>.`], { k, area: true, notes: before, digit: v, hits, twins, lines: [6, 7] });
        break;
      }
      for (let q = 0; q < 3; q++) notes[q][of[q](k)].push(v);
      count++; seen.push(k);
      const next = filled[i + 1], clashNext = next !== undefined && filled.slice(0, i + 1).some((b) => clash(next, b));
      if (count <= 3) {
        done = k + 1;
        push(2, [`Số ${v}: chưa ai có`, `${v}: not seen yet`], [`${at[0]}: cả ba tờ đều chưa có ${v}. <b>Ghi ${v} vào cả ba</b> rồi đi tiếp.`, `${at[1]}: none of the three notes has a ${v}. <b>Write ${v} in all three</b> and go on.`], { k, area: true, notes: before, digit: v, fresh: true, lines: count === 1 ? [1, 2, 4, 5, 6, 8, 9, 10] : [4, 5, 6, 8, 9, 10] });
        seen.length = 0;
      } else if (next === undefined || row(next) !== row(k) || clashNext) {
        done = k + 1;
        const m = seen.length;
        push(2, m > 1 ? [`Hàng ${row(k)}: thêm ${m} số, không trùng`, `Row ${row(k)}: ${m} more, no repeat`] : [`Hàng ${row(k)}: thêm số ${v}, không trùng`, `Row ${row(k)}: one more, no repeat`], m > 1 ? [`Làm y như vậy với ${seen.map((x) => cells[x]).join(", ")}. Ba tờ ghi chú là của số cuối, <b>${v}</b>, ngay trước khi ghi.`, `The same for ${seen.map((x) => cells[x]).join(", ")}. The notes shown belong to the last one, <b>${v}</b>, just before writing it.`] : [`Ba tờ của số <b>${v}</b> đều chưa có nó. Ghi vào cả ba.`, `None of the three notes for <b>${v}</b> has it. Write it in all three.`], { k, area: true, notes: before, digit: v, fresh: true, batch: [...seen], lines: [1, 2, 3, 4, 5, 6, 8, 9, 10] });
        seen.length = 0;
      }
    }
    if (answer !== truth) throw new Error("differs from comparing all pairs");
    const end = answer ? { result: true } : { result: false, k: steps.at(-1).k, twins: steps.at(-1).twins, digit: steps.at(-1).digit };
    if (answer) { done = 81; push(2, ["Hết bảng, không có gì trùng", "End of the grid, no repeat"], ["Không tờ nào phải ghi một số hai lần, nên <b>cả 27 nhóm</b> đều đúng luật.", "No note had to take the same digit twice, so <b>all 27 groups</b> obey the rules."], { ...end, lines: [11] }); }
    push(3, answer ? ["Đáp án: true", "Answer: true"] : ["Đáp án: false", "Answer: false"], answer ? [`Đã xem ${filled.length} số, mỗi số đúng một lần.`, `We looked at ${filled.length} digit${filled.length === 1 ? "" : "s"}, each exactly once.`] : [`Số ${end.digit} xuất hiện hai lần trong cùng một nhóm. Chỉ cần <b>một chỗ sai</b> là đủ kết luận.`, `The digit ${end.digit} appears twice in one group. <b>One mistake</b> is enough to decide.`], { ...end, lines: [answer ? 11 : 7] });
    push(3, ["Chi phí", "Cost"], ["Mỗi ô xem một lần và hỏi 3 tờ. Bảng luôn có 81 ô nên là <b>O(1)</b>. Mỗi tờ chỉ là một số nguyên, bit d bật nghĩa là đã gặp số d.", "Each cell is visited once and asks 3 notes. The grid always has 81 cells, so this is <b>O(1)</b>. A note is one integer: bit d on means digit d was seen."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Để tìm trùng lặp, <b>ghi lại những gì đã gặp</b>. Một phần tử thuộc nhiều nhóm thì ghi vào sổ của từng nhóm.", "To find repeats, <b>write down what you have seen</b>. When an item belongs to several groups, keep one note per group."], end);
    return { cells, answer, steps };
  },

  draw(st, g, { cells }) {
    const { W } = g, side = W >= 640, c = side ? 38 : 30, grid = c * 9, slot = side ? Math.min(40, (W - grid - 60 - 76) / 9) : Math.min(31, (W - 62) / 9), lab = side ? 76 : 60, wide = side && (st.notes || st.result !== undefined);
    const x0 = wide ? (W - grid - 50 - lab - slot * 9) / 2 : (W - grid) / 2, y0 = 4, r0 = Math.floor(st.k / 9), c0 = st.k % 9, box = (k) => Math.floor(k / 27) * 3 + Math.floor(k % 9 / 3), X = (k) => x0 + (k % 9 + .5) * c, Y = (k) => y0 + (Math.floor(k / 9) + .5) * c, COL = ["g0", "g1", "g3"];
    cells.forEach((v, k) => {
      const here = k === st.k, twin = st.twins?.includes(k), bad = st.digit && !st.fresh, sets = st.area ? [Math.floor(k / 9) === r0, k % 9 === c0, box(k) === box(st.k)] : [false, false, false];
      const q = sets[2] ? 2 : sets[0] ? 0 : sets[1] ? 1 : -1, ok = st.result === true && v, read = st.part >= 2 && k < st.done && v, inner = (st.numbers || st.boxed) && box(k) === box(st.k);
      g.box("c" + k, X(k), Y(k), c - 2, c - 2, { t: v && !(st.numbers && !here) ? v : "", size: c * .52, r: 3, bold: true, c: twin || here && bad ? "red" : here ? "g2" : ok ? "g2" : q >= 0 ? COL[q] : inner ? "g3" : read || st.batch?.includes(k) ? "g2" : "line", ink: twin || here && bad ? "red" : read || ok ? "g2" : "ink", fill: here || twin || q >= 0 || inner ? "tint" : read || ok ? "pane" : "none", on: here || twin || st.batch?.includes(k), pop: (here || twin) && !st.numbers });
    });
    for (let q = 0; q <= 3; q++) {
      g.line("h" + q, x0, y0 + q * 3 * c, x0 + grid, y0 + q * 3 * c, { c: "ink", w: 2, layer: 2 });
      g.line("v" + q, x0 + q * 3 * c, y0, x0 + q * 3 * c, y0 + grid, { c: "ink", w: 2, layer: 2 });
    }
    if (st.twins?.length) for (const b of st.twins) g.line("tw" + b, X(b), Y(b), X(st.k), Y(st.k), { c: "red", dash: true, w: 2 });
    if (st.numbers) for (let b = 0; b < 9; b++) g.text("num" + b, x0 + (b % 3 * 3 + 1.5) * c, y0 + (Math.floor(b / 3) * 3 + 1.5) * c, b, { size: 44, c: "g3", bold: true });
    // The three notes this cell asks.
    const px = side ? x0 + grid + 50 : (W - lab - slot * 9) / 2, py = side ? y0 + grid / 2 - 62 : y0 + grid + 26, rh = side ? 62 : 34;
    if (st.notes) {
      g.text("nh", px, py - (side ? 44 : 9), st.digit ? [`Ba tờ ghi chú: đã có số ${st.digit} chưa?`, `The three notes: is there a ${st.digit}?`] : ["Ba tờ ghi chú của ô này", "The three notes of this cell"], { a: "start", size: 15, c: "ink", bold: true });
      st.notes.forEach((note, q) => {
        const y = py + (side ? 4 : 20) + q * rh, id = [r0, c0, box(st.k)][q];
        g.text("nl" + q, px, y, [`${["hàng", "cột", "khối"][q]} ${id}`, `${["row", "col", "box"][q]} ${id}`], { a: "start", size: 15, c: COL[q], bold: true });
        for (let v = 1; v <= 9; v++) {
          const has = note.includes(v), now = v === st.digit;
          g.box("n" + q + "_" + v, px + lab + (v - .5) * slot, y, slot - 4, Math.min(slot - 4, 34), { t: v, size: 16, bold: has || now, c: now ? has ? "red" : "g2" : has ? COL[q] : "line", ink: has ? now ? "red" : "ink" : now ? "g2" : "soft", fill: has ? "tint" : "none", on: now, dash: !has && !now, dim: !has && !now && .6, r: 4 });
        }
      });
    } else if (st.result !== undefined) g.box("res", side ? px + (lab + slot * 9) / 2 : W / 2, side ? y0 + grid / 2 : py + 40, 220, 54, { t: st.result ? ["true: hợp lệ", "true: valid"] : ["false: phạm luật", "false: not valid"], size: 20, c: st.result ? "g2" : "red", fill: "tint", on: true });
    g.text("end", 0, side ? y0 + grid - 4 : py + 20 + 2 * rh + 9, "");
  },
};
