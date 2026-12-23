const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 488, Zuma Game. Balls are inserted into a coloured row, groups of three vanish in chains, and a breadth-first search spreads wave by wave over the possible rows. Viewers play, pause, step or scrub, switch language, change speed and try random rows. It reads like a breadth-first search visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["RBYYBBRRB", "YRBGB"] },
    split: { name: ["Phải tách một cặp", "Splitting a pair"], input: ["RRWWRRBBRR", "WB"] },
    no: { name: ["Không xóa hết được", "Cannot be cleared"], input: ["WRRBBW", "RB"] },
  },
  random() {
    const pick = (x) => x[Math.floor(Math.random() * x.length)], colors = pick(["RYB", "RBGW", "YGW"]);
    let row = "";
    for (let len = 4 + Math.floor(Math.random() * 4); row.length < len;) { const c = pick(colors); if (!row.endsWith(c + c)) row += c; }
    return [row, Array.from({ length: 3 + Math.floor(Math.random() * 2) }, () => pick(colors)).join("")];
  },
  code: [
    "queue = deque([(board, sorted_hand, 0)])",
    "while queue:",
    "    cur, h, steps = queue.popleft()",
    "    for i, ball in all_insertions(cur, h):",
    ["        # cùng màu bên phải, hoặc tách một cặp", "        # same colour on the right, or splits a pair"],
    "        if not useful(cur, i, ball): continue",
    "        nxt = clean(cur[:i] + ball + cur[i:])",
    "        if not nxt: return steps + 1",
    "        if (nxt, rest) not in seen:",
    "            seen.add((nxt, rest))",
    "            queue.append((nxt, rest, steps + 1))",
    "return -1",
  ],

  record([board, hand]) {
    const steps = [];
    const clean = (s) => {
      const st = [];
      for (const c of s) {
        while (st.length && st.at(-1)[0] !== c && st.at(-1)[1] >= 3) st.pop();
        if (st.length && st.at(-1)[0] === c) st.at(-1)[1]++; else st.push([c, 1]);
      }
      if (st.length && st.at(-1)[1] >= 3) st.pop();
      return st.map(([c, k]) => c.repeat(k)).join("");
    };
    const moves = (cur, h, growOnly) => {
      const out = [];
      for (let i = 0; i <= cur.length; i++) for (let j = 0; j < h.length; j++) {
        const c = h[j];
        if (j && h[j - 1] === c || i && cur[i - 1] === c) continue;
        const grow = cur[i] === c, split = i > 0 && i < cur.length && cur[i - 1] === cur[i];
        if (grow || split && !growOnly) out.push({ i, c, grow, rest: h.slice(0, j) + h.slice(j + 1), next: clean(cur.slice(0, i) + c + cur.slice(i)) });
      }
      return out;
    };
    // Breadth-first search, remembering how each state was reached.
    const search = (b, h, growOnly) => {
      const start = { s: b, h: [...h].sort().join(""), path: [] }, seen = new Set([start.s + "#" + start.h]), waves = [];
      let queue = [start], shortest = start;
      while (queue.length) {
        const next = [];
        let tried = 0;
        for (const q of queue) for (const m of moves(q.s, q.h, growOnly)) {
          tried++;
          const path = q.path.length < 6 ? [...q.path, m] : q.path, node = { s: m.next, h: m.rest, path };
          if (!m.next) return { best: path.length, node, waves: [...waves, { from: queue.length, tried, next: [...next, node], win: true }], shortest: node };
          const key = m.next + "#" + m.rest;
          if (seen.has(key)) continue;
          seen.add(key);
          next.push(node);
          if (m.next.length < shortest.s.length) shortest = node;
        }
        waves.push({ from: queue.length, tried, next });
        queue = next;
      }
      return { best: -1, waves, shortest };
    };
    const start = (b, h, k) => ({ row: [...b].map((c, i) => ({ id: `${k}b${i}`, c })), hand: [...h].map((c, i) => ({ id: `${k}h${i}`, c })) });
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });
    const list = (s) => [...s].join(" ");

    /* Plays a path ball by ball: one picture per insertion and one per group that vanishes. */
    const replay = (part, b, h, k, path, say, extra = {}) => {
      let { row, hand: left } = start(b, h, k);
      const group = () => { for (let i = 0, j; i < row.length; i = j) { for (j = i; j < row.length && row[j].c === row[i].c; j++); if (j - i >= 3) return row.slice(i, j); } return null; };
      path.forEach((m, turn) => {
        const ball = left.find((x) => x.c === m.c);
        left = left.filter((x) => x !== ball);
        row = [...row.slice(0, m.i), ball, ...row.slice(m.i)];
        let hit = group();
        const word = say(m, turn);
        push(part, word[0], word[1], { row: [...row], hand: left, mark: hit?.map((x) => x.id), put: ball.id, lines: [6], turn: turn + 1, ...extra });
        while (hit) {
          const gone = hit, c = gone[0].c;
          row = row.filter((x) => !gone.includes(x));
          hit = group();
          push(part, [`${list(c.repeat(gone.length))} biến mất`, `${list(c.repeat(gone.length))} vanish`], hit
            ? [`Hai bên khép lại, tạo thành nhóm mới <b>${list(hit.map((x) => x.c).join(""))}</b>. Nhóm này cũng nổ theo.`, `The two sides close up and form a new group, <b>${list(hit.map((x) => x.c).join(""))}</b>. It goes off too.`]
            : row.length ? [`Hai bên khép lại, không còn nhóm nào đủ 3. Còn <b>${row.length} viên</b>.`, `The two sides close up and no group of 3 is left. <b>${row.length} ball${row.length === 1 ? "" : "s"}</b> remain${row.length === 1 ? "s" : ""}.`]
              : ["Hàng đã <b>trống</b>.", "The row is <b>empty</b>."], { row: [...row], hand: left, mark: hit?.map((x) => x.id), lines: [6], turn: turn + 1, ...extra });
        }
        if (row.map((x) => x.c).join("") !== m.next) throw new Error("replay differs from the search");
      });
    };

    const all = search(board, hand), best = all.best, home = start(board, hand, "m"), H = [...hand].sort().join("");
    push(0, ["Xóa sạch hàng bóng", "Clear the row of balls"], [`Mỗi lượt lấy một viên trong tay chèn vào hàng. Nhóm từ <b>3 viên liền nhau cùng màu</b> sẽ nổ. Chữ cái là tên màu.`, `Each turn, insert one ball from your hand into the row. <b>3 or more touching balls of one colour</b> vanish. The letters name the colours.`], home);
    push(0, ["Dùng ít viên nhất", "Use as few balls as possible"], best > 0
      ? [`Với hàng này, cần ít nhất <b>${best} viên</b>. Sau mỗi lần nổ, hai bên khép lại và có thể nổ tiếp.`, `This row needs at least <b>${best} ball${best === 1 ? "" : "s"}</b>. After a group vanishes, the two sides close up and may go off again.`]
      : [`Với hàng này, ${hand.length} viên trong tay <b>không đủ</b> để xóa hết, nên đáp án là −1.`, `Here the ${hand.length} balls in hand <b>cannot</b> clear the row, so the answer is −1.`], home);

    const kinds = new Set(hand).size;
    push(1, ["Thử mọi chỗ, mọi màu", "Try every spot and colour"], [`Lượt đầu có ${board.length + 1} chỗ chèn × ${kinds} màu = <b>${(board.length + 1) * kinds}</b> cách. Hàng 16 viên với 5 màu khác nhau trong tay có thể tới gần <b>300 triệu</b> dãy nước đi.`, `The first turn has ${board.length + 1} spots × ${kinds} colour${kinds === 1 ? "" : "s"} = <b>${(board.length + 1) * kinds}</b> options. A row of 16 with 5 different balls in hand can have nearly <b>300 million</b> move sequences.`], { ...home, gaps: true });
    const greedy = search(board, hand, true), own = best > 0 && greedy.best !== best, toy = own ? [board, hand] : ["RRWWRRBBRR", "WB"], stuck = search(...toy, true);
    const tk = own ? "m" : "t", other = own ? ["", ""] : [`Ví dụ khác: ${toy[0]}, tay ${toy[1]}. `, `Another row: ${toy[0]}, hand ${toy[1]}. `];
    push(1, ["Chỉ ghép cùng màu là đủ?", "Only join equal colours?"], [`${other[0]}Nghe hợp lý: viên nào cũng đặt cạnh viên cùng màu. Các chỗ như vậy được chỉ ra trên hàng.`, `${other[1]}It sounds sensible: always place a ball next to its own colour. Those spots are shown above the row.`], { ...start(...toy, tk), cand: moves(toy[0], [...toy[1]].sort().join(""), true) });
    push(1, ["Có khi lại kẹt", "It can get stuck"], stuck.best < 0
      ? [`Đi kiểu đó tốt nhất cũng còn lại <b>${list(stuck.shortest.s)}</b>. Vậy mà hàng này xóa được bằng <b>${search(...toy).best} viên</b>, nếu dám chèn một viên <b>vào giữa một cặp khác màu với nó</b>.`, `At best that leaves <b>${list(stuck.shortest.s)}</b>. Yet <b>${search(...toy).best} balls</b> can clear the row, if one of them goes <b>between a pair of another colour</b>.`]
      : [`Đi kiểu đó cần ${stuck.best} viên. Vậy mà chỉ <b>${search(...toy).best} viên</b> là đủ, nếu dám chèn một viên <b>vào giữa một cặp khác màu với nó</b>.`, `That way takes ${stuck.best} balls. Yet <b>${search(...toy).best}</b> are enough, if one of them goes <b>between a pair of another colour</b>.`],
      { row: [...stuck.shortest.s].map((c, i) => ({ id: `${tk}left${i}`, c })), hand: [...stuck.shortest.h].map((c, i) => ({ id: `${tk}lh${i}`, c })), over: true });

    const first = moves(board, H);
    push(2, ["Loang theo từng lượt", "Search turn by turn"], ["Một trạng thái gồm <b>hàng bóng và bóng trong tay</b>. Xét hết các trạng thái sau 1 viên, rồi sau 2 viên… Lần đầu hàng trống chính là ít viên nhất.", "A state is <b>the row plus the hand</b>. Look at all states after 1 ball, then after 2, and so on. The first empty row uses the fewest balls."], { ...home, lines: [0] });
    push(2, ["Chỉ giữ hai kiểu chèn", "Keep two kinds of insertion"], [`Đặt sát viên <b>cùng màu</b>, hoặc <b>tách đôi một cặp</b> khác màu. Các chỗ còn lại không giúp gì. Từ hàng đầu còn ${first.length} cách.`, `Next to a ball of the <b>same colour</b>, or <b>splitting a pair</b> of another colour. Other spots never help. The first row keeps ${first.length} option${first.length === 1 ? "" : "s"}.`], { ...home, cand: first, lines: [3, 4, 5] });
    let total = 1;
    all.waves.forEach((w, k) => {
      const v = k + 1, fresh = w.next.length;
      total += fresh;
      if (!fresh) {
        push(2, [`Lượt ${v}: hết đường`, `Turn ${v}: nowhere to go`], [w.tried ? `Mọi hàng tạo ra đều đã gặp. Hàng đợi cạn mà chưa lần nào trống, nên trả về <b>−1</b>.` : `Không trạng thái nào còn chỗ chèn có ích, hoặc tay đã hết bóng. Hàng đợi cạn, nên trả về <b>−1</b>.`, w.tried ? `Every row made was seen before. The queue runs dry with no empty row, so return <b>−1</b>.` : `No state has a useful insertion left, or the hand is empty. The queue runs dry, so return <b>−1</b>.`], { ...home, wave: v, boards: [], count: 0, lines: [1, 11] });
        return;
      }
      const order = w.win ? [w.next.at(-1), ...w.next.slice(0, -1).sort((a, b) => a.s.length - b.s.length)] : [...w.next].sort((a, b) => a.s.length - b.s.length);
      push(2, w.win ? [`Lượt ${v}: gặp hàng trống`, `Turn ${v}: an empty row`] : [`Lượt ${v}: ${fresh} trạng thái mới`, `Turn ${v}: ${fresh} new state${fresh === 1 ? "" : "s"}`], w.win
        ? [`Một trong các cách chèn làm hàng <b>trống trơn</b>. Mọi trạng thái ít viên hơn đã xét rồi, nên <b>${v}</b> là ít nhất.`, `One of the insertions leaves <b>nothing</b>. All states with fewer balls were already checked, so <b>${v}</b> is the minimum.`]
        : [`Từ ${w.from} trạng thái, thử ${w.tried} cách chèn, cho nổ, rồi bỏ những hàng <b>đã gặp</b>. Dưới đây là các hàng ngắn nhất.`, `From ${w.from} state${w.from === 1 ? "" : "s"}, try ${w.tried} insertion${w.tried === 1 ? "" : "s"}, let groups vanish, and drop rows <b>seen before</b>. The shortest ones are shown.`],
        { ...home, wave: v, boards: [...new Set(order.map((x) => x.s))].slice(0, 8), count: fresh, win: w.win, lines: w.win ? [1, 2, 3, 6, 7] : [1, 2, 3, 5, 6, 8, 9, 10] });
    });
    const place = (m, turn) => [[`Viên ${turn + 1}: đặt ${m.c}`, `Ball ${turn + 1}: place ${m.c}`], m.grow
      ? m.boom ? [`Đặt ${m.c} cạnh viên cùng màu và nhóm nổ.`, `Place ${m.c} next to its own colour, and the group goes off.`] : [`Đặt ${m.c} cạnh viên cùng màu.`, `Place ${m.c} next to its own colour.`]
      : [`Chèn ${m.c} vào giữa một cặp <b>khác màu</b>. Chưa nổ gì, nhưng cặp bị tách sẽ ghép lại đúng lúc sau này.`, `Insert ${m.c} between a pair of <b>another colour</b>. Nothing vanishes yet, but the split pair will join again at the right time.`]];
    if (best > 0) {
      let cur = board;
      for (const m of all.node.path) { m.boom = m.next.length < cur.length + 1; cur = m.next; }
      push(2, ["Xem lại đường đi đó", "Replay that route"], [`Các viên cần dùng, theo thứ tự: <b>${all.node.path.map((m) => m.c).join(", ")}</b>. Giờ đặt từng viên một.`, `The balls to use, in order: <b>${all.node.path.map((m) => m.c).join(", ")}</b>. Now place them one by one.`], { ...home, lines: [7] });
      replay(2, board, hand, "m", all.node.path, place);
    }
    const last = steps.at(-1), look = best > 0 ? { row: [], hand: last.hand, empty: true } : home;
    push(3, ["Đáp án", "Answer"], best > 0 ? [`Cần ít nhất <b>${best} viên</b> để xóa hết hàng.`, `At least <b>${best} ball${best === 1 ? " is" : "s are"}</b> needed to clear the row.`] : [`Đã xét mọi trạng thái đáng xét mà hàng không bao giờ trống: <b>−1</b>.`, `Every state worth checking was checked and the row is never empty: <b>−1</b>.`], { ...look, lines: best > 0 ? [7] : [11] });
    push(3, ["Chi phí", "Cost"], [`Ở đây chỉ gặp <b>${total}</b> trạng thái. Nói chung, chi phí tỉ lệ với số trạng thái khác nhau. Tay tối đa 5 viên nên loang không quá 5 lượt.`, `Only <b>${total}</b> state${total === 1 ? "" : "s"} came up here. In general the cost follows the number of distinct states. A hand holds at most 5 balls, so the search is at most 5 turns deep.`], look);
    push(3, ["Điều nên nhớ", "What to remember"], ["Cần <b>ít bước nhất</b> trên một không gian nhỏ thì loang theo chiều rộng. Cắt nhánh được, nhưng phải chắc nước đi bị bỏ là vô ích thật.", "For the <b>fewest moves</b> over a small space, use breadth-first search. Pruning is fine, but be sure the moves you drop are truly useless."], look);
    return { answer: best, steps, most: Math.max(board.length + 1, toy[0].length + 1), waves: all.waves.length };
  },

  draw(st, g, { most }) {
    const { W } = g, color = { R: "red", Y: "g1", B: "g0", G: "g2", W: "g3" }, wide = W > 600;
    const pitch = Math.min(wide ? 58 : 44, (W - 8) / (most + .6)), c = pitch - 3, y = 106, n = st.row.length, x = (i) => W / 2 + (i - (n - 1) / 2) * pitch;
    const ball = (key, px, py, d, ch, o = {}) => g.box(key, px, py, d, d, { t: ch, size: Math.max(13, d * .46), r: d / 2, c: color[ch], fill: "tint", edge: 2, ...o });
    const left = W / 2 - pitch * (most + 1) / 2 - 10, beside = left > 80;
    g.text("rl", beside ? left : 4, beside ? y : 14, ["Hàng bóng:", "Row:"], { a: beside ? "end" : "start", size: 14, c: "ink", bold: true });
    st.row.forEach((b, i) => ball(b.id, x(i), y, c, b.c, { on: st.mark?.includes(b.id) || st.put === b.id, pop: st.put === b.id }));
    if (st.mark) {
      const at = st.row.map((b, i) => st.mark.includes(b.id) ? i : -1).filter((i) => i >= 0), l = x(at[0]) - pitch / 2 - 1, r = x(at.at(-1)) + pitch / 2 + 1;
      g.box("ring", (l + r) / 2, y, r - l, c + 12, { r: (c + 12) / 2, c: "ink", fill: "none", edge: 2, dash: true, layer: 0 });
      g.text("boom", (l + r) / 2, y - c / 2 - 20, [`${at.length} viên: nổ`, `${at.length} balls: vanish`], { c: "ink", bold: true, size: 14 });
    }
    if (!n) g.text("none", W / 2, y, ["(hàng trống)", "(empty row)"], { size: 17, c: "g2", bold: true });
    if (st.over) g.text("over", W / 2, y - c / 2 - 20, ["còn sót lại", "left over"], { size: 14, c: "red", bold: true });
    if (st.gaps) for (let i = 0; i <= n; i++) g.line("gap" + i, x(i) - pitch / 2, y - c / 2 - 24, x(i) - pitch / 2, y - c / 2 - 3, { c: "ink", w: 2, arrow: true, layer: 2 });
    if (st.cand) {
      const level = {};
      for (const m of st.cand) {
        const k = level[m.i] = (level[m.i] || 0) + 1, d = 19;
        ball(`cand${m.i}${m.c}`, x(m.i) - pitch / 2, y - c / 2 - 16 - (k - 1) * 20, d, m.c, { edge: 1.5, dash: !m.grow });
        if (k === 1) g.line("cl" + m.i, x(m.i) - pitch / 2, y - c / 2 - 6, x(m.i) - pitch / 2, y + c / 2 - 6, { c: "soft", w: 1.5, layer: 2 });
      }
      if (st.cand.some((m) => !m.grow)) g.text("dash", W / 2, y + c / 2 + 14, ["viền đứt: tách đôi một cặp", "dashed: splits a pair"], { size: 14 });
    }
    // The hand.
    const hy = y + c / 2 + 52, hd = wide ? 34 : 30, hw = 88 + st.hand.length * (hd + 6), hx = W / 2 - hw / 2;
    g.text("hl", hx, hy, ["Trong tay:", "In hand:"], { a: "start", size: 15, c: "ink", bold: true });
    st.hand.forEach((b, i) => ball(b.id, hx + 88 + i * (hd + 6) + hd / 2, hy, hd, b.c));
    if (!st.hand.length) g.text("nohand", hx + 92, hy, ["hết", "none"], { a: "start", size: 15 });
    // The states found on this turn.
    if (st.boards) {
      const cols = wide ? 4 : 2, colW = Math.min(230, (W - 4) / cols), top = hy + 40, d = Math.min(20, (colW - 14) / most), x0 = W / 2 - colW * cols / 2;
      const more = st.count - st.boards.length;
      g.text("wl", W / 2, top, st.count ? more > 0 ? [`Các hàng sau ${st.wave} viên (còn ${more} trạng thái nữa)`, `Rows after ${st.wave} ball${st.wave === 1 ? "" : "s"} (${more} more not shown)`] : [`Các hàng sau ${st.wave} viên`, `Rows after ${st.wave} ball${st.wave === 1 ? "" : "s"}`] : ["Hàng đợi trống", "The queue is empty"], { size: 14, c: "ink", bold: true });
      st.boards.forEach((s, i) => {
        const bx = x0 + (i % cols) * colW, by = top + 26 + Math.floor(i / cols) * 28;
        if (!s) g.box("w0", bx + colW / 2, by, colW - 10, 24, { t: ["trống", "empty"], size: 14, c: "g2", fill: "solid", r: 12 });
        [...s].forEach((ch, q) => ball(`w${st.wave}-${i}-${q}`, bx + colW / 2 + (q - (s.length - 1) / 2) * d, by, d - 1.5, ch, { size: 13, edge: 1.2 }));
      });
      g.text("floor", 0, top + 26 + 28 * Math.ceil(8 / cols) - 18, "");
    }
  },
};
