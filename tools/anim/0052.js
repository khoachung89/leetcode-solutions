const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 52, N-Queens II. Three rows of bits sit under the chessboard, line up with its columns and slide sideways as the search goes down a row, and the count of each branch adds up. Viewers play, pause, step or scrub, switch language, change speed and try other board sizes. It reads like a bitmask backtracking visualizer.",
  samples: {
    main: { name: ["Bàn cờ 4×4", "4×4 board"], input: [4] },
    eight: { name: ["Bàn cờ 8×8", "8×8 board"], input: [8] },
    five: { name: ["Bàn cờ 5×5", "5×5 board"], input: [5] },
  },
  random() { return [1 + Math.floor(Math.random() * 7)]; },
  code: [
    ["full = (1 << n) - 1  # n bit 1", "full = (1 << n) - 1  # n ones"],
    "def count(cols, diag, anti):",
    "    if cols == full: return 1",
    "    total = 0",
    "    free = full & ~(cols | diag | anti)",
    "    while free:",
    ["        bit = free & -free  # bit 1 thấp nhất", "        bit = free & -free  # lowest 1 bit"],
    "        free ^= bit",
    "        total += count(cols | bit,",
    "                       ((diag | bit) << 1) & full,",
    "                       (anti | bit) >> 1)",
    "    return total",
    "return count(0, 0, 0)",
  ],

  record([n]) {
    const steps = [], full = (1 << n) - 1, bin = (x) => x.toString(2).padStart(n, "0"), num = (x, k) => x.toLocaleString(k ? "en" : "vi");
    let calls = 0, placed = 0;
    const quick = (cols, diag, anti) => {
      if (cols === full) return 1;
      calls++;
      let total = 0;
      for (let free = full & ~(cols | diag | anti); free; free &= free - 1) { const bit = free & -free; placed++; total += quick(cols | bit, ((diag | bit) << 1) & full, (anti | bit) >> 1); }
      return total;
    };
    const answer = quick(0, 0, 0), counts = Array(n).fill(null), seen = calls * n, used = placed;
    // One valid board, for the introduction.
    const one = [], safe = (c) => one.every((x, k) => x !== c && Math.abs(x - c) !== one.length - k);
    const find = () => { if (one.length === n) return true; for (let c = 0; c < n; c++) if (safe(c)) { one.push(c); if (find()) return true; one.pop(); } return false; };
    find();
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, q: [], counts: [...counts], calc: part === 2 ? [{ c: "g2", t: [`đã đếm được <strong>${counts.reduce((a, b) => a + (b || 0), 0) + (extra.plus || 0)}</strong>`, `counted so far <strong>${counts.reduce((a, b) => a + (b || 0), 0) + (extra.plus || 0)}</strong>`] }] : undefined, ...extra });
    const s = (x) => x === 1 ? "" : "s", size = `${n}×${n}`;

    push(0, ["Có bao nhiêu cách đặt?", "How many ways are there?"], [`Đặt ${n} quân hậu lên bàn ${size} sao cho không quân nào ăn quân nào. Lần này chỉ cần <b>một con số</b>, không cần vẽ bàn cờ.`, `Put ${n} queen${s(n)} on a ${size} board so that none attacks another. This time we need only <b>a number</b>, not the boards.`]);
    push(0, answer ? [`Bàn ${size}: ${answer} cách`, `${size} board: ${answer} way${s(answer)}`] : [`Bàn ${size}: 0 cách`, `${size} board: 0 ways`], answer ? [`Đây là một cách đặt hợp lệ. Đáp án của bàn này là <b>${answer}</b>.`, `This is one valid arrangement. The answer for this board is <b>${answer}</b>.`] : ["Bàn này quá chật, quân nào cũng vướng nhau. Đáp án là <b>0</b>.", "This board is too tight, some pair always clashes. The answer is <b>0</b>."], answer ? { q: [...one], quiet: true } : {});

    push(1, ["Dùng lại bài 51 rồi đếm?", "Reuse problem 51 and count?"], [`Được, nhưng ta sẽ vẽ ${answer ? `cả <b>${answer}</b> bàn cờ` : "các bàn cờ"} chỉ để lấy một con số. Phần tìm kiếm cũng còn chỗ để nhanh hơn.`, `It works, but we would draw ${answer ? `all <b>${answer}</b> board${s(answer)}` : "boards"} just to get one number. The search itself can be faster too.`], answer ? { q: [...one], quiet: true } : {});
    push(1, ["Hỏi từng ô một", "Asking cell by cell"], [`Ở mỗi hàng, bài 51 hỏi lần lượt từng cột: ô này có bị ăn không? Bàn ${size} phải hỏi <b>${num(seen, 0)}</b> lần mà chỉ đặt được <b>${num(used, 0)}</b> lần.`, `In each row, problem 51 asks column by column: is this cell attacked? A ${size} board needs <b>${num(seen, 1)}</b> question${s(seen)} for only <b>${num(used, 1)}</b> placement${s(used)}.`], { ask: true, row: 0 });

    const mid = Math.floor(n / 2), M = 1 << mid;
    push(2, ["Cả hàng là một con số", "A whole row is one number"], [`Mỗi cột một bit: <b>1</b> là bị chặn, 0 là trống. Cột 0 nằm <b>bên phải</b>, giống bit thấp nhất. Quân hậu ở cột ${mid} cho cols = ${bin(M)}.`, `One bit per column: <b>1</b> means blocked, 0 means open. Column 0 is on the <b>right</b>, like the lowest bit. A queen in column ${mid} gives cols = ${bin(M)}.`], { q: [mid], row: 0, masks: true, fresh: true, lines: [0, 1] });
    push(2, ["Xuống một hàng, đường chéo trượt một ô", "One row down, diagonals slide one cell"], n > 1 ? [`Cột vẫn chặn chỗ cũ. Đường chéo ↙ sang trái một ô: <b>diag &lt;&lt; 1</b>. Đường chéo ↘ sang phải một ô: <b>anti &gt;&gt; 1</b>. Trượt ra ngoài bàn thì bỏ.`, `The column blocks the same place. The ↙ diagonal moves one cell left: <b>diag &lt;&lt; 1</b>. The ↘ one moves right: <b>anti &gt;&gt; 1</b>. Bits that leave the board are dropped.`]
      : ["Đường chéo ↙ sang trái một ô: <b>diag &lt;&lt; 1</b>. Đường chéo ↘ sang phải: <b>anti &gt;&gt; 1</b>. Bàn 1×1 quá nhỏ nên cả hai trượt ra ngoài.", "The ↙ diagonal moves one cell left: <b>diag &lt;&lt; 1</b>. The ↘ one moves right: <b>anti &gt;&gt; 1</b>. On a 1×1 board both slide off the edge."], { q: [mid], row: 1, masks: true, slide: true, lines: [8, 9, 10] });

    // The real run: details for the first branches, then one step per branch.
    let told = 0, spent = 0, q = [], got = 0;
    const budget = 24;
    const go = (cols, diag, anti) => {
      const r = q.length;
      if (spent >= budget) return quick(cols, diag, anti);
      if (cols === full) {
        got++; spent++;
        push(2, ["cols = full: đếm thêm 1", "cols = full: add 1"], [`cols = ${bin(cols)}, mọi cột đều đã có quân. Vậy đủ ${n} quân, hàm trả về <b>1</b>. Không cần vẽ lại bàn cờ.`, `cols = ${bin(cols)}, every column holds a queen. So all ${n} ${n === 1 ? "is" : "are"} placed and the call returns <b>1</b>. No board is drawn.`], { q: [...q], row: r, masks: true, win: true, plus: got, lines: [2] });
        return 1;
      }
      let free = full & ~(cols | diag | anti), total = 0, first = true;
      spent++;
      const open = [...Array(n).keys()].filter((c) => free >> c & 1);
      if (!free) {
        push(2, [`Hàng ${r}: free = 0`, `Row ${r}: free = 0`], [`Gộp ba dãy bit lại thì cột nào cũng bị chặn. Hàm trả về <b>0</b>, quay lại hàng ${r - 1}.`, `Together the three masks block every column. The call returns <b>0</b> and we go back to row ${r - 1}.`], { q: [...q], row: r, masks: true, dead: true, plus: got, lines: [4, 5, 11] });
        return 0;
      }
      push(2, r ? [`Xuống hàng ${r}: free = ${bin(free)}`, `Down to row ${r}: free = ${bin(free)}`] : [`Hàng 0: free = ${bin(free)}`, `Row 0: free = ${bin(free)}`], r ? [`diag trượt trái, anti trượt phải. Lật ngược phần bị chặn, ta có ngay ${open.length > 1 ? `các cột trống: <b>${open.join(", ")}</b>` : `cột trống duy nhất: <b>${open[0]}</b>`}.${r < 3 && !told++ ? " Không phải hỏi từng ô." : ""}`, `diag slides left, anti slides right. Flip the blocked bits and the free column${s(open.length)} appear${open.length === 1 ? "s" : ""} at once: <b>${open.join(", ")}</b>.${told === 1 ? " No cell by cell questions." : ""}`]
        : ["Chưa có quân nào nên cả ba dãy đều là 0, mọi cột đều trống.", "No queen yet, so all three masks are 0 and every column is free."], { q: [...q], row: r, masks: true, plus: got, lines: [3, 4] });
      for (; free; free &= free - 1) {
        const bit = free & -free, c = Math.log2(bit);
        if (r === 0 && (c >= 2 || spent >= budget)) {
          // Later branches repeat the same moves: one step each.
          const k = quick(bit, (bit << 1) & full, bit >> 1);
          counts[c] = k; total += k;
          push(2, [`Tua nhanh: quân đầu ở cột ${c}`, `Fast forward: first queen in column ${c}`], [`Vẫn các bước như trên. Nhánh này đếm được <b>${k}</b> cách, ghi lên phía trên cột ${c}.`, `The same moves again. This branch counts <b>${k}</b> way${s(k)}, written above column ${c}.`], { q: [c], row: 0, masks: true, branch: c, lines: [5, 6, 7, 8, 9, 10] });
          continue;
        }
        q.push(c);
        if (spent < budget) {
          spent++;
          push(2, first ? [`Lấy bit 1 thấp nhất: cột ${c}`, `Take the lowest 1 bit: column ${c}`] : [`Về hàng ${r}, lấy bit tiếp: cột ${c}`, `Back in row ${r}, next bit: column ${c}`], first ? [`free &amp; −free giữ lại đúng bit 1 bên phải nhất: <b>${bin(bit)}</b>. Đặt quân ở đó và bật bit ấy trong cả ba dãy.`, `free &amp; −free keeps only the rightmost 1: <b>${bin(bit)}</b>. Place the queen there and set that bit in all three masks.`]
            : [`Ba số cũ của hàng ${r} vẫn còn nguyên trong lời gọi này, <b>không phải gỡ dấu</b>. Đặt quân ở cột ${c}.`, `This call still has the old three numbers of row ${r}, so there is <b>nothing to unmark</b>. Place the queen in column ${c}.`], { q: [...q], row: r, masks: true, fresh: true, plus: got, lines: [5, 6, 7, 8] });
        }
        first = false;
        const k = go(cols | bit, ((diag | bit) << 1) & full, (anti | bit) >> 1);
        total += k;
        q.pop();
        if (r === 0) {
          got = 0; counts[c] = k;
          const cut = spent >= budget;
          push(2, [`Quân đầu ở cột ${c}: ${k} cách`, `First queen in column ${c}: ${k} way${s(k)}`], [`${cut ? "Tua nhanh phần còn lại của nhánh này. " : ""}Mọi hướng từ đây đã thử xong và cộng lại được <b>${k}</b>. Ghi lên phía trên cột ${c}.`, `${cut ? "Fast forward the rest of this branch. " : ""}Everything below this choice is done and adds up to <b>${k}</b>. Write it above column ${c}.`], { q: [c], row: 0, masks: true, branch: c, lines: [8, 9, 10, 11] });
        }
      }
      return total;
    };
    const total = go(0, 0, 0);
    if (total !== answer) throw new Error("recorded run differs from the plain count");

    const look = { sum: true, q: [...one], quiet: true };
    push(3, [`Kết quả: ${answer}`, `Result: ${answer}`], [n > 1 ? `Cộng các nhánh của hàng 0: ${[...counts].reverse().join(" + ")} = <b>${answer}</b>.` : `Chỉ có một nhánh: <b>${answer}</b> cách.`, n > 1 ? `Add up the branches of row 0: ${[...counts].reverse().join(" + ")} = <b>${answer}</b>.` : `There is a single branch: <b>${answer}</b> way.`], { ...look, lines: [11, 12] });
    push(3, ["Chi phí", "Cost"], ["Số nhánh vẫn xấu nhất <b>O(n!)</b> như bài 51, nhưng mỗi hàng chỉ tốn vài phép bit thay vì n lần hỏi. Bộ nhớ <b>O(n)</b> cho đệ quy, không cần bảng nào.", "The search is still <b>O(n!)</b> at worst, as in problem 51, but a row takes a few bit operations instead of n questions. <b>O(n)</b> memory for the recursion, and no tables."], look);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi trạng thái là một dãy “có hay không” ngắn, hãy nén nó vào <b>một số nguyên</b>: gộp bằng |, tìm chỗ trống bằng ~, dịch cả dãy bằng &lt;&lt; và &gt;&gt;.", "When the state is a short row of yes or no, pack it into <b>one integer</b>: merge with |, find gaps with ~, shift the whole row with &lt;&lt; and &gt;&gt;."], look);
    return { n, answer, steps };
  },

  draw(st, g, { n, answer }) {
    const { W } = g, side = W >= 640, lab = 48, note = side ? 262 : 0;
    const cw = Math.min(side ? 64 : 52, (W - 4 - lab - note) / n), ch = Math.min(cw, (side ? 206 : 190) / n), x0 = (W - cw * n - lab - note) / 2 + lab, y0 = 58;
    const X = (c) => x0 + (n - c - .5) * cw, Y = (r) => y0 + (r + .5) * ch, q = st.q, R = st.row;
    // Count of each branch of row 0, above its column.
    g.text("tn", x0 - 10, 16, ["đếm", "count"], { a: "end", size: 14, c: "g2", bold: true });
    for (let c = 0; c < n; c++) {
      const v = st.counts[c], hot = st.branch === c;
      g.box("tc" + c, X(c), 16, Math.min(44, cw - 4), 24, { t: v === null ? "" : v, size: 15, c: v === null ? "line" : "g2", fill: v === null ? "none" : hot ? "solid" : "tint", dash: v === null, on: hot, pop: hot });
      g.text("cx" + c, X(c), 43, String(c), { size: 14 });
    }
    g.text("cl", x0 - 10, 43, ["cột", "col"], { a: "end", size: 14 });
    if (st.sum && side) g.text("sum", x0 + cw * n + 18, 16, `= ${answer}`, { a: "start", size: 18, c: "g2", bold: true });
    const ways = (r, c) => q.slice(0, r).some((x, k) => x === c || Math.abs(x - c) === r - k);
    for (let r = 0; r < n; r++) {
      g.text("ry" + r, x0 - 12, Y(r), String(r), { size: 14, c: r === R ? "red" : "soft", bold: r === R });
      for (let c = 0; c < n; c++) {
        const queen = q[r] === c, cur = r === R && !st.quiet, bad = cur && ways(r, c), open = cur && !bad && !queen;
        let o = { c: queen ? "red" : open ? "g2" : "line", fill: queen || open ? "tint" : (r + c) % 2 ? "pane" : "none", on: queen && cur || open };
        if (st.quiet && queen || st.win && queen) o = { c: "g2", fill: "tint", on: true };
        else if (queen && !cur) o = { c: "line", fill: (r + c) % 2 ? "pane" : "none" };
        if (st.ask) o = r ? { c: "line", fill: "none" } : { c: "g1", fill: "tint", on: true };
        g.box(`b${r}-${c}`, X(c), Y(r), cw - 2, ch - 2, { layer: 0, r: 3, ...o, t: st.ask && !r ? "?" : bad ? "✗" : "", size: Math.min(cw, ch) * .46, ink: st.ask ? "g1" : st.dead ? "red" : "soft" });
      }
    }
    q.forEach((c, r) => g.text("q" + r, X(c), Y(r), "♛", { size: Math.min(cw, ch) * .74, c: "ink" }));
    if (st.masks && R < n) q.slice(0, R).forEach((c, r) => {
      const d = R - r, to = (key, x, color) => { if (x >= 0 && x < n) g.line(key + r, X(c), Y(r) + ch * .32, X(x), Y(R) - ch * .26, { c: color, w: 2.5, layer: 1 }); };
      to("lc", c, "g0"); to("ld", c + d, "g1"); to("la", c - d, "g3");
    });

    // The three masks and what is left, one bit under each column. A queen's bit keeps its key, so it slides.
    const my = y0 + ch * n + 24, gap = side ? 34 : 31, h = 26, names = ["cols", "diag", "anti", "free"], colors = ["g0", "g1", "g3", "g2"];
    const notes = [["cột đã có quân", "columns with a queen"], ["chéo ↙, xuống hàng thì << 1", "↙ diagonals, << 1 per row"], ["chéo ↘, xuống hàng thì >> 1", "↘ diagonals, >> 1 per row"], ["cột còn trống", "columns still free"]];
    if (st.masks) names.forEach((name, t) => {
      const y = my + t * gap;
      g.text("mn" + t, x0 - 8, y, name, { a: "end", size: 15, c: colors[t], bold: true });
      if (side) g.text("mt" + t, x0 + cw * n + 18, y, notes[t], { a: "start", size: 15 });
      const row = Math.min(R, n), at = (k) => q[k] + (t === 1 ? row - k : t === 2 ? k - row : 0);
      for (let c = 0; c < n; c++) {
        const blocked = q.some((x, k) => k < R && (x === c || Math.abs(x - c) === R - k)), on = t === 3 && !blocked, under = t < 3 && q.some((_, k) => at(k) === c);
        g.box(`m${t}-${c}`, X(c), y, cw - 4, h, { t: under ? "" : on ? "1" : "0", size: 15, r: 4, c: on ? "g2" : "line", fill: on ? "tint" : "none", on, ink: on ? "ink" : "soft", layer: 0 });
      }
      if (t < 3) q.forEach((_, k) => {
        const c = at(k), fresh = st.fresh && k === q.length - 1;
        if (c >= 0 && c < n) g.box(`k${t}-${k}`, X(c), y, cw - 4, h, { t: "1", size: 15, r: 4, c: colors[t], fill: "solid", on: fresh, pop: fresh, from: [X(q[k]), y] });
      });
      else if (st.fresh) g.box("pick", X(q.at(-1)), y, cw - 2, h + 4, { c: "red", fill: "none", on: true, r: 5 });
    });
    g.text("floor", 0, my + 3 * gap + 8, "");
  },
};
