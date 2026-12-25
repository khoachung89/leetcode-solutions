const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 79, Word Search. A path grows through the letter grid one cell at a time, only into neighbours that hold the next letter, and shrinks back at dead ends. Letters are counted first and the word may be spelled from its rarer end. Viewers play, pause, step or scrub, switch language, change speed and try random grids.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["BANN", "NANA", "AANB"].map((r) => [...r]), "BANANA"] },
    back: { name: ["Đánh vần ngược", "Spelled backwards"], input: [["ABCE", "SFCS", "ADEE"].map((r) => [...r]), "ABCCED"] },
    no: { name: ["Không có từ này", "Word not there"], input: [["ABCE", "SFCS", "ADEE"].map((r) => [...r]), "ABCB"] },
  },
  random() {
    const R = (n) => Math.floor(Math.random() * n), rows = 3 + R(2), cols = 3 + R(2), abc = "ABCDE".slice(0, 3 + R(3));
    const b = Array.from({ length: rows }, () => Array.from({ length: cols }, () => abc[R(abc.length)]));
    let r = R(rows), c = R(cols), word = b[r][c];
    // Most words follow a walk without reuse, so that they are really there.
    const seen = new Set([r * cols + c]), len = 3 + R(4), honest = Math.random() < .7;
    while (word.length < len) {
      const next = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([y, x]) => [r + y, c + x]).filter(([y, x]) => y >= 0 && y < rows && x >= 0 && x < cols && !(honest && seen.has(y * cols + x)));
      if (!next.length) break;
      [r, c] = next[R(next.length)]; seen.add(r * cols + c); word += b[r][c];
    }
    return [b, word];
  },
  code: [
    "if any(have[c] < need[c] for c in need): return False",
    "if have[word[0]] > have[word[-1]]: word = word[::-1]",
    "def dfs(r, c, i):",
    "    if i == len(word): return True",
    ["    # ra ngoài lưới, hoặc sai chữ (ô đã dùng là '#')", "    # outside, or wrong letter (a used cell is '#')"],
    "    if outside(r, c) or board[r][c] != word[i]: return False",
    ["    board[r][c] = '#'      # đánh dấu đã dùng", "    board[r][c] = '#'      # mark as used"],
    "    found = (dfs(r+1, c, i+1) or dfs(r-1, c, i+1) or",
    "             dfs(r, c+1, i+1) or dfs(r, c-1, i+1))",
    ["    board[r][c] = word[i]  # trả lại chữ cũ", "    board[r][c] = word[i]  # put the letter back"],
    "    return found",
    "return any(dfs(r, c, 0) for every cell (r, c))",
  ],

  record([board, given]) {
    const rows = board.length, cols = board[0].length, size = rows * cols, cell = board.flat(), L = given.length, steps = [], big = (x, k) => x.toLocaleString(k ? "en" : "vi");
    const near = (k) => { const r = Math.floor(k / cols), c = k % cols, out = []; if (r + 1 < rows) out.push(k + cols); if (r) out.push(k - cols); if (c + 1 < cols) out.push(k + 1); if (c) out.push(k - 1); return out; };
    const at = (k) => [`hàng ${Math.floor(k / cols) + 1}, cột ${k % cols + 1}`, `row ${Math.floor(k / cols) + 1}, column ${k % cols + 1}`], pl = (x, w) => `${x} ${w}${x === 1 ? "" : "s"}`;
    let order = [...given].map((_, i) => i), path = [], word = given;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, order, word, path: [...path], ...extra });
    // The search itself, on either spelling; `note` hears every move.
    const run = (w, note) => {
      const used = new Set(), stack = [];
      const dfs = (k) => {
        used.add(k); stack.push(k); note?.({ put: k });
        const i = stack.length;
        let ok = i === w.length;
        if (!ok) for (const q of near(k)) if (!used.has(q) && cell[q] === w[i] && dfs(q)) { ok = true; break; }
        if (ok) return true;
        used.delete(k); stack.pop(); note?.({ undo: k });
        return false;
      };
      for (let k = 0; k < size; k++) if (cell[k] === w[0] && dfs(k)) return [...stack];
      return null;
    };
    const count = (s, x) => [...s].filter((y) => y === x).length, letters = [...new Set(given)], table = letters.map((x) => ({ x, need: count(given, x), have: count(cell, x) })), short = table.find((q) => q.have < q.need);
    const truth = short ? null : run(given);

    push(0, [`Tìm từ ${given} trong lưới`, `Find ${given} in the grid`], [`Đi từ ô này sang ô <b>kề bên</b> (trên, dưới, trái, phải), ghép các chữ trên đường đi thành từ ${given}.`, `Walk from a cell to a cell <b>next to it</b> (up, down, left, right) so that the letters on the way spell ${given}.`]);
    push(0, truth ? ["Ở đây có một đường như vậy", "Here such a path exists"] : ["Ở đây không có đường nào", "Here no such path exists"], truth ? [`Trả về <b>true</b>. ${L > 1 ? "Mỗi ô chỉ được dùng <b>một lần</b> trong một đường." : "Từ chỉ có một chữ nên chỉ cần một ô."}`, `Return <b>true</b>. ${L > 1 ? "A path may use each cell only <b>once</b>." : "The word has one letter, so one cell is enough."}`] : ["Trả về <b>false</b>. Mỗi ô chỉ được dùng <b>một lần</b> trong một đường.", "Return <b>false</b>. A path may use each cell only <b>once</b>."], { path: truth || [] });

    const paths = L === 1 ? size : size * 4 * 3 ** (L - 2);
    push(1, ["Thử mọi đường rồi mới so chữ?", "Try all paths, then compare?"], L === 1 ? [`Có ${size} ô để xem. Nhưng với từ 10 chữ, số đường đi <b>nhân gần 3 sau mỗi bước</b>: quá nhiều.`, `There ${size === 1 ? "is 1 cell" : `are ${size} cells`} to look at. But for a 10-letter word the number of paths <b>grows almost 3 times per step</b>: too many.`]
      : [`${size} ô bắt đầu, 4 hướng đầu tiên, rồi 3 hướng mỗi bước sau: tới <b>${big(paths, 0)} đường</b> dài ${L} ô, dù phần lớn đã sai chữ ngay từ đầu.`, `${pl(size, "starting cell")}, 4 first moves, then 3 for each later one: up to <b>${big(paths, 1)} paths</b> of ${L} cells, though most have a wrong letter early on.`]);
    // A walk that spells the word but steps on some cell twice.
    let twice = null, tries = 0;
    const loose = (w) => { if (twice || tries++ > 3000) return; if (w.length === L) { if (new Set(w).size < L) twice = [...w]; return; } for (const q of w.length ? near(w[w.length - 1]) : cell.map((_, k) => k)) if (cell[q] === given[w.length]) loose([...w, q]); };
    loose([]);
    if (twice) { const again = twice.find((k, i) => twice.indexOf(k) !== i); push(1, ["Quên đánh dấu ô đã đi", "Forget which cells were used"], [`Đường này cũng ra ${given}, nhưng nó dùng ô ở ${at(again)[0]} <b>nhiều lần</b>. ${truth ? "Đường đó không hợp lệ." : "Nếu không để ý, ta sẽ trả lời true, và <b>sai</b>."}`, `This walk spells ${given} too, but it uses the cell at ${at(again)[1]} <b>more than once</b>. ${truth ? "That is not allowed." : "Without a check we would answer true, which is <b>wrong</b>."}`], { path: twice, again }); }
    else push(1, ["Phải nhớ các ô đã đi", "Remember the cells already used"], ["Với từ như ABA, đường đi có thể bước từ A sang B rồi <b>quay lại đúng ô A cũ</b>. Không đánh dấu thì có thể trả lời sai.", "With a word like ABA, a path could step from A to B and <b>back to the same A</b>. Without marks the answer can be wrong."]);

    push(2, ["Ghép từng chữ, sai là dừng", "Letter by letter, stop when wrong"], ["Chỉ bước sang ô kề giữ <b>đúng chữ tiếp theo</b>. Ô trên đường được <b>đánh dấu</b>. Hết đường thì lùi lại và thử hướng khác.", "Step only into a neighbour that holds <b>the next letter</b>. Cells on the path are <b>marked</b>. When stuck, step back and try another way."], { lines: [2, 5, 6, 7, 8, 9] });
    if (short) push(2, ["Đếm chữ trước khi tìm", "Count letters before searching"], [`Từ cần ${short.need} chữ ${short.x}, lưới chỉ có ${short.have}. Vậy <b>không cần tìm</b> nữa: trả về false.`, `The word needs ${short.need} of ${short.x}; the grid has ${short.have}. So <b>no search is needed</b>: return false.`], { table, short: short.x, lines: [0] });
    else {
      push(2, ["Đếm chữ trước khi tìm", "Count letters before searching"], [`Lưới phải có đủ mỗi chữ mà từ cần. Ở đây <b>đủ cả</b>, nên phải tìm thật.`, `The grid must hold enough of every letter in the word. Here it <b>does</b>, so we really have to search.`], { table, lines: [0] });
      const a = given[0], z = given[L - 1], ha = count(cell, a), hz = count(cell, z);
      if (ha > hz) { word = [...given].reverse().join(""); order = [...order].reverse(); }
      push(2, ha > hz ? [`Đánh vần ngược: ${word}`, `Spell it backwards: ${word}`] : [`Bắt đầu từ chữ ${a}`, `Start from the letter ${a}`], L === 1 ? [`Từ chỉ có một chữ. Tìm một ô ${a} là xong.`, `The word is a single letter. Find one ${a} and we are done.`] : ha > hz ? [`Lưới có ${ha} chữ ${a} nhưng chỉ ${hz} chữ ${z}. Đường đi ngược lại vẫn là đường đó, nên bắt đầu từ <b>đầu hiếm hơn</b> để có ít điểm xuất phát.`, `The grid has ${ha} of ${a} but only ${hz} of ${z}. A path read backwards is the same path, so start at the <b>rarer end</b>: fewer places to begin.`]
        : a === z ? [`Từ bắt đầu và kết thúc bằng cùng một chữ, lưới có ${ha} chữ ${a}. Đổi chiều không lợi gì, nên <b>giữ nguyên</b>.`, `The word starts and ends with the same letter, and the grid has ${ha} of ${a}. Turning it round gains nothing, so <b>keep it</b>.`]
        : [`Lưới có ${ha} chữ ${a} và ${hz} chữ ${z}. ${ha < hz ? `${a} là đầu hiếm hơn` : "Hai đầu nhiều như nhau"}, nên <b>giữ nguyên</b> chiều của từ.`, `The grid has ${ha} of ${a} and ${hz} of ${z}. ${ha < hz ? `${a} is the rarer end` : "Neither end is rarer"}, so <b>keep the word</b> as it is.`], { starts: cell.map((x, k) => x === word[0] ? k : -1).filter((k) => k >= 0), lines: [1] });
      const events = [];
      let moves = 0;
      const real = run(word, (e) => { moves++; if (events.length < 600) events.push(e); });
      if (!!real !== !!truth) throw new Error("reversed word gives another answer");
      let shown = 0;
      for (let q = 0; q < events.length; q++) {
        if (steps.length > 30 && events.length - q > 3) break;
        const e = events[q];
        shown = q + 1;
        if (e.put !== undefined) {
          const k = e.put; path.push(k);
          const i = path.length, need = word[i];
          if (i === L) { push(2, [`Chữ cuối ${word[i - 1]}: đủ từ rồi`, `Last letter ${word[i - 1]}: word complete`], [`Đã ghép đủ ${L} chữ. dfs trả về <b>true</b>, và mọi lời gọi phía trên dừng theo.`, `${L === 1 ? "The only letter is" : `All ${L} letters are`} matched. dfs returns <b>true</b> and every call above it stops too.`], { now: k, done: true, lines: [3] }); continue; }
          const ways = near(k).filter((x) => cell[x] === need && !path.includes(x)), block = near(k).filter((x) => cell[x] === need && path.includes(x));
          const dead = !ways.length, bv = block.length ? ` Ô ${need} viền cam đã nằm trên đường, <b>không được dùng lại</b>.` : "", be = block.length ? ` The ${need} with an orange edge is already on the path and <b>may not be reused</b>.` : "";
          push(2, i === 1 ? [`Xuất phát ở ${at(k)[0]}`, `Start at ${at(k)[1]}`] : [`Chữ ${i}: ${word[i - 1]} ở ${at(k)[0]}`, `Letter ${i}: ${word[i - 1]} at ${at(k)[1]}`], dead ? [`Cần chữ ${need} tiếp theo.${bv || ` Không ô kề nào giữ chữ ${need}.`} <b>Ngõ cụt</b>.`, `Next we need ${need}.${be || ` No neighbour holds ${need}.`} <b>Dead end</b>.`]
            : [`Đánh dấu ô này. Cần chữ ${need}: ${ways.length > 1 ? `có ${ways.length} ô kề hợp lệ, thử từng ô` : "có <b>một</b> ô kề hợp lệ"}.${bv}`, `Mark this cell. Next we need ${need}: ${ways.length > 1 ? `${ways.length} neighbours fit; try them in turn` : "<b>one</b> neighbour fits"}.${be}`], { now: k, ways, block, dead, lines: [5, 6, 7, 8] });
        } else {
          const gone = [];
          let next;
          // Leave every cell whose other ways have all failed too.
          while (q < events.length && events[q].undo !== undefined) { gone.push(events[q].undo); path.pop(); q++; }
          q--; shown = q + 1; next = events[q + 1]?.put;
          const top = path[path.length - 1];
          push(2, path.length ? [`Lùi lại ${gone.length} ô`, `Step back ${pl(gone.length, "cell")}`] : ["Điểm xuất phát này thất bại", "This start fails"], path.length ? [`Xóa dấu để ${gone.length > 1 ? "các ô đó" : "ô đó"} dùng lại được cho đường khác. Ô ở ${at(top)[0]} còn hướng <b>chưa thử</b>.`, `Remove the mark${gone.length > 1 ? "s" : ""} so other paths may use ${gone.length > 1 ? "those cells" : "that cell"}. The cell at ${at(top)[1]} still has a way <b>not tried</b>.`]
            : [`Mọi hướng từ đây đều cụt, nên xóa hết dấu. ${next === undefined ? `Cũng không còn ô ${word[0]} nào để bắt đầu.` : `Thử ô ${word[0]} <b>tiếp theo</b>.`}`, `Every way from here is dead, so all marks are removed. ${next === undefined ? `No ${word[0]} is left to start from.` : `Try the <b>next ${word[0]}</b>.`}`], { gone, ways: next !== undefined && path.length ? [next] : undefined, now: top, over: next === undefined, lines: [9, 10, ...(path.length ? [7, 8] : [11])] });
        }
      }
      if (shown < moves) { path = real || []; push(2, ["Tua nhanh", "Fast forward"], [`Các bước sau lặp lại đúng như vậy: tiến, cụt, lùi. ${real ? "Cuối cùng một đường <b>ghép đủ từ</b>." : "Cuối cùng <b>mọi hướng đều cụt</b>."}`, `The rest repeats the same moves: forward, stuck, back. ${real ? "In the end one path <b>spells the whole word</b>." : "In the end <b>every way is dead</b>."}`], { done: !!real, lines: [5, 6, 7, 8, 9] }); }
      path = real || [];
    }
    const answer = !!truth, end = { done: answer, verdict: answer };
    push(3, answer ? ["Đáp án: true", "Answer: true"] : ["Đáp án: false", "Answer: false"], answer ? [`Đường này ghép thành <b>${word}</b>${word !== given ? `, đọc ngược lại là <b>${given}</b>` : ""}, và không ô nào dùng hai lần.`, `This path spells <b>${word}</b>${word !== given ? `, which read backwards is <b>${given}</b>` : ""}, and no cell is used twice.`] : short ? [`Thiếu chữ ${short.x} nên chắc chắn không ghép được ${given}.`, `There are too few ${short.x} in the grid, so ${given} cannot be spelled.`] : [`Đã thử mọi điểm xuất phát, không đường nào ghép được <b>${given}</b>.`, `Every starting cell was tried and no path spells <b>${given}</b>.`], { ...end, lines: short ? [0] : [answer ? 3 : 11] });
    push(3, ["Chi phí", "Cost"], ["Mỗi ô là một điểm xuất phát, mỗi bước sau bước đầu có nhiều nhất 3 hướng: xấu nhất là <b>O(m · n · 3^L)</b>. Bộ nhớ <b>O(L)</b> cho đệ quy.", "Every cell may be a start, and after the first move each step has at most 3 ways: <b>O(m · n · 3^L)</b> at worst. The recursion takes <b>O(L)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Quay lui trên lưới: <b>đánh dấu, đi tiếp, xóa dấu</b>. Ghi dấu thẳng vào lưới nên không cần thêm bảng visited.", "Backtracking on a grid: <b>mark, go on, unmark</b>. The mark is written in the grid itself, so no visited table is needed."], end);
    return { rows, cols, cell, L, answer, steps };
  },

  draw(st, g, { rows, cols, cell, L }) {
    const { W } = g, side = W >= 640, pitch = Math.min(side ? 84 : 58, (side ? 380 : 236) / rows, (side ? W * .5 : W - 4) / cols), c = pitch * .78, gw = pitch * cols, gh = pitch * rows;
    const pw = side ? Math.min(420, W * .42) : W, gap = 60, x0 = side ? (W - gw - gap - pw) / 2 : (W - gw) / 2, px = side ? x0 + gw + gap : 0;
    const tw = Math.min(side ? 50 : 42, (pw - 4) / L), wy = side ? 66 : 40, y0 = side ? 6 : 66, X = (k) => x0 + (k % cols + .5) * pitch, Y = (k) => y0 + (Math.floor(k / cols) + .5) * pitch;
    const mid = px + pw / 2, shown = st.path.length, need = !st.done && !st.over && st.part === 2 && (shown || st.gone) ? shown : -1, good = st.done || st.verdict || st.part === 0;
    g.text("wt", mid, side ? 22 : 9, ["từ cần ghép", "the word"], { size: 14 });
    st.order.forEach((id, i) => {
      const got = i < shown;
      g.box("w" + id, mid + (i - (L - 1) / 2) * tw, wy, tw - 5, tw - 5 > 34 ? tw - 5 : Math.min(34, tw + 6), { t: st.word[i], size: Math.min(21, tw * .56), bold: got, c: got ? good ? "g2" : "g0" : i === need ? "g3" : "line", fill: got ? "tint" : "pane", on: got || i === need });
    });
    cell.forEach((v, k) => {
      const p = st.path.indexOf(k), now = st.now === k && !st.done, way = st.ways?.includes(k), block = st.block?.includes(k), gone = st.gone?.includes(k), on = p >= 0, start = st.starts?.includes(k), again = st.again === k, many = on && st.path.lastIndexOf(k) > p;
      const col = again || now || gone ? "red" : block ? "g1" : on ? good ? "g2" : "g0" : way || start ? "g3" : "line";
      g.box("c" + k, X(k), Y(k), c, c, { t: many ? "" : v, size: c * .46, bold: on, c: col, fill: on ? "tint" : gone ? "none" : "pane", on: on || way || start || gone, dash: gone || way, pop: now });
      if (many) g.text("m" + k, X(k), Y(k) + c * .17, v, { size: c * .42, bold: true, c: "ink" });
      if (on) g.text("n" + k, X(k) - c / 2 + 5, Y(k) - c / 2 + 9, st.path.map((q, i) => q === k ? i + 1 : 0).filter(Boolean).join(","), { size: 13, c: col, bold: true, a: "start" });
    });
    st.path.forEach((k, i) => { if (i) { const a = st.path[i - 1]; g.line("p" + i, X(a), Y(a), X(k), Y(k), { c: good ? "g2" : st.again !== undefined ? "red" : "g0", w: 7 }); } });
    st.ways?.forEach((k, i) => { const a = st.now, dx = Math.sign(X(k) - X(a)), dy = Math.sign(Y(k) - Y(a)); g.line("q" + i, X(a) + dx * c * .6, Y(a) + dy * c * .6, X(k) - dx * c * .5, Y(k) - dy * c * .5, { c: "g3", w: 3, arrow: true, layer: 2 }); });
    // Under the grid (phone) or beside it: letter counts, then what is going on around the current cell.
    const ty = side ? 122 : y0 + gh + 16;
    if (st.table) {
      const n = st.table.length, cw = Math.min(64, (pw - 74) / n), tx = px + 66 + (pw - 74 - cw * n) / 2, rh = 24;
      g.text("t0", tx - 8, ty + rh, ["cần", "need"], { a: "end", size: 15 }); g.text("t1", tx - 8, ty + rh * 2, ["có", "have"], { a: "end", size: 15 });
      st.table.forEach((q, i) => {
        const x = tx + (i + .5) * cw, bad = st.short === q.x;
        g.text("h" + i, x, ty, q.x, { size: 17, bold: true, c: bad ? "red" : "ink" });
        g.text("a" + i, x, ty + rh, q.need, { size: 16, c: bad ? "red" : "ink" });
        g.text("b" + i, x, ty + rh * 2, cw < 32 ? q.have : bad ? `${q.have} ✗` : `${q.have} ✓`, { size: 16, bold: true, c: bad ? "red" : "g2" });
      });
    } else if (st.verdict !== undefined) g.box("ans", mid, ty + (side ? 40 : 24), 160, 42, { t: String(st.verdict), size: 21, c: st.verdict ? "g2" : "red", fill: "tint", on: true });
    else if (need >= 0) {
      g.text("nt", mid, ty + 4, [`Chữ tiếp theo: ${st.word[need]}`, `Next letter: ${st.word[need]}`], { size: side ? 19 : 17, bold: true, c: "g3" });
      const key = st.dead ? st.block.length ? ["Viền cam: đã dùng. Không còn đường đi", "Orange edge: already used. No way on"] : ["Không ô kề nào khớp", "No neighbour fits"] : st.block?.length ? ["Mũi tên: đi được. Viền cam: đã dùng", "Arrow: can go. Orange: already used"] : st.gone ? ["Viền đỏ đứt nét: ô vừa được xóa dấu", "Dashed red: mark just removed"] : ["Mũi tên: ô kề khớp chữ, chưa dùng", "Arrow: neighbour fits and is unused"];
      g.text("nk", mid, ty + (side ? 34 : 28), key, { size: 14 });
    }
    g.text("floor", 0, side ? y0 + gh : ty + 50, "");
  },
};
