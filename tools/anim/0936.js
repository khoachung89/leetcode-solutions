const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 936, Stamping the Sequence. A finished row of letters is un-stamped from last stamp to first: windows with no wrong letter are erased to question marks until the row is blank, then the order is played forwards. Viewers play, pause, step or scrub, switch language, change speed and try random rows. It reads like a working-backwards visualizer.",
  samples: {
    main: { name: ["Đóng được", "It works"], input: ["tem", "tettemm"] },
    stuck: { name: ["Kẹt giữa chừng", "Stuck halfway"], input: ["tem", "temtetm"] },
    never: { name: ["Kẹt ngay từ đầu", "Stuck at once"], input: ["tem", "tteemm"] },
  },
  random() {
    const R = (a) => Math.floor(Math.random() * a), stamp = ["tem", "aba", "abc", "xo", "abb"][R(5)], m = stamp.length, n = 6 + R(3), t = Array(n).fill("");
    while (t.includes("")) { const i = R(n - m + 1); for (let k = 0; k < m; k++) t[i + k] = stamp[k]; }
    if (!R(4)) t[R(n)] = stamp[R(m)];
    return [stamp, t.join("")];
  },
  // Any valid order is accepted, so record() checks its own answer by stamping it out.
  expected: (c) => c.output.$check ? undefined : c.output,
  raw: (x) => x,
  code: [
    ["wrong[i] = letters of window i that differ   # số chữ lệch", "wrong[i] = letters of window i that differ"],
    ["undo every window with wrong[i] == 0         # gỡ cửa sổ khớp", "undo every window with wrong[i] == 0"],
    "while queue:",
    ["    p = queue.popleft()                      # ô vừa thành ?", "    p = queue.popleft()                      # a cell now ?"],
    "    for window i covering p, wrong at p:",
    "        wrong[i] -= 1",
    "        if wrong[i] == 0: undo(i)",
    "return moves[::-1] if all erased else []",
  ],

  record([stamp, target]) {
    const m = stamp.length, n = target.length, w = n - m + 1, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });
    const erased = Array(n).fill(false), moves = [], queue = [], log = [], todo = Array.from({ length: w }, (_, i) => [...stamp].filter((c, k) => c !== target[i + k]).length);
    const wrong = () => Array.from({ length: w }, (_, i) => [...stamp].filter((c, k) => !erased[i + k] && c !== target[i + k]).length);
    const take = (i) => {
      const before = [...erased], fresh = [];
      moves.push(i);
      for (let p = i; p < i + m; p++) if (!erased[p]) { erased[p] = true; fresh.push(p); queue.push(p); }
      log.push({ i, fresh, before, erased: [...erased], wrong: wrong(), moves: [...moves] });
    };
    const first = wrong();
    todo.forEach((c, i) => c || take(i));
    for (const p of queue) for (let i = Math.max(0, p - m + 1); i <= Math.min(w - 1, p); i++) if (target[p] !== stamp[p - i] && !--todo[i]) take(i);
    const ok = erased.every(Boolean), answer = ok ? [...moves].reverse() : [], boards = [Array(n).fill("")];
    const press = (b, i) => b.map((c, p) => p >= i && p < i + m ? stamp[p - i] : c);
    for (const i of answer) boards.push(press(boards.at(-1), i));
    if (ok && boards.at(-1).join("") !== target) throw new Error("the order does not give the target");
    if (n <= 8) {
      const seen = new Set([boards[0].join(",")]), q = [boards[0]];
      for (const b of q) for (let i = 0; i < w; i++) { const c = press(b, i), k = c.join(","); if (!seen.has(k)) { seen.add(k); q.push(c); } }
      if (seen.has([...target].join(",")) !== ok) throw new Error("search disagrees");
    }
    const blank = boards[0], a = 0, b = Math.min(w - 1, Math.max(1, m - 1)), one = press(blank, a), two = press(one, b), over = b < m && b > 0;

    push(0, ["Một con dấu và một dãy trống", "A stamp and a blank row"], [`Có ${n} ô trống và con dấu <b>"${stamp}"</b>. Mỗi lần đóng, cả con dấu phải nằm trọn trong dãy.`, `Here are ${n} blank cells and the stamp <b>"${stamp}"</b>. Each time, the whole stamp must fit inside the row.`], { board: blank, tool: true });
    push(0, ["Dấu sau đè lên dấu trước", "Later stamps cover earlier ones"], over ? [`Đóng ở vị trí ${a} rồi ở vị trí ${b}. Chỗ chồng nhau chỉ còn thấy <b>dấu đóng sau</b>.`, `Stamp at position ${a}, then at position ${b}. Where they overlap, only the <b>later one</b> shows.`] : [`Đóng ở vị trí ${a}${b ? ` rồi ở vị trí ${b}` : ""}. Nếu chồng nhau thì chỉ còn thấy <b>dấu đóng sau</b>.`, `Stamp at position ${a}${b ? `, then at position ${b}` : ""}. Where two overlap, only the <b>later one</b> shows.`], { board: two, press: b, tool: true });
    push(0, ["Hãy đóng ra đúng dãy này", "Produce exactly this row"], [`Cần ra <b>${target}</b>. Trả về danh sách vị trí theo thứ tự đóng, nhiều nhất ${10 * n} lần, hoặc danh sách rỗng nếu không thể.`, `The goal is <b>${target}</b>. Return the positions in stamping order, at most ${10 * n} of them, or an empty list if it cannot be done.`], { tool: true });
    push(1, ["Thử mọi thứ tự?", "Try every order?"], [`Mỗi lượt có ${w} chỗ để đóng. Chỉ ${n} lượt đã có tới <b>${w}<sup>${n}</sup></b> cách.`, `There ${w === 1 ? "is 1 place" : `are ${w} places`} to stamp each time. Just ${n} rounds already give <b>${w}<sup>${n}</sup></b> ways.`], { tool: true });
    push(1, ["Lấp dần từ trái sang?", "Fill from left to right?"], ["Đóng cho đúng chỗ này thì lần sau có thể <b>đè hỏng</b> chỗ vừa đúng. Nhìn xuôi thì không biết nên đóng chỗ nào trước.", "Get one spot right and a later stamp may <b>spoil it</b>. Going forwards, we cannot tell which spot comes first."], { tool: true });
    push(2, ["Nghĩ ngược từ dấu cuối", "Think back from the last stamp"], ["Dấu đóng cuối cùng không bị gì đè lên, nên nó còn <b>nguyên vẹn</b>. Đặt thử con dấu ở mọi vị trí và đếm số chữ lệch.", "Nothing covers the last stamp, so it is still <b>intact</b>. Lay the stamp at every position and count the wrong letters."], { erased: Array(n).fill(false), wrong: first, moves: [], lines: [0] });
    if (!log.length) push(2, ["Không vị trí nào khớp hẳn", "No position matches fully"], ["Vị trí nào cũng có chữ lệch, tức là <b>không có dấu cuối cùng</b>. Không thể đóng ra dãy này.", "Every position has a wrong letter, so there is <b>no last stamp</b>. This row cannot be produced."], { erased: Array(n).fill(false), wrong: first, moves: [], lines: [1, 7] });
    log.forEach((e, k) => {
      const f = e.fresh.length, seen = target.slice(e.i, e.i + m).split("").map((c, j) => e.before[e.i + j] ? "?" : c).join("");
      push(2, [`Gỡ dấu ở vị trí ${e.i}`, `Undo the stamp at ${e.i}`], !k ? [`"${seen}" khớp hoàn toàn. Gỡ nó ra: bên dưới từng là chữ gì cũng được, nên ghi <b>?</b> cho cả ${f} ô.`, `"${seen}" matches fully. Undo it: anything could have been underneath, so ${f === 1 ? "the cell becomes" : `all ${f} cells become`} <b>?</b>.`]
        : f ? [`Dấu ? khớp với mọi chữ, nên <b>"${seen}"</b> cũng khớp. Gỡ tiếp, thêm ${f} ô thành ?.`, `A ? matches any letter, so <b>"${seen}"</b> matches too. Undo it and ${f} more cell${f === 1 ? " becomes" : "s become"} ?.`]
          : ["Ở đây đã toàn dấu ?. Đóng thêm một lần <b>không hại gì</b>, vì dấu khác sẽ đè lên.", "Only ? marks are left here. One extra stamp <b>does no harm</b>, since others will cover it."], { ...e, focus: e.i, lines: k ? [2, 3, 4, 5, 6] : [1] });
    });
    const last = log.at(-1);
    if (ok) {
      push(2, ["Đã về dãy trống", "Back to a blank row"], [`Mọi ô đều là ?, tức là dãy trống ban đầu. <b>Đảo ngược</b> thứ tự gỡ sẽ được thứ tự đóng.`, `Every cell is ?, which is the blank row we began with. <b>Reverse</b> the undoing order to get the stamping order.`], { ...last, fresh: [], focus: undefined, lines: [7] });
      if (answer.length <= 8) answer.forEach((i, k) => push(2, [`Đóng xuôi, lần ${k + 1}`, `Forwards, stamp ${k + 1}`], k === answer.length - 1 ? [`Đóng ở vị trí <b>${i}</b> và dãy đã đúng là ${target}.`, `Stamp at <b>${i}</b>, and the row is exactly ${target}.`] : [`Đóng ở vị trí <b>${i}</b>.`, `Stamp at position <b>${i}</b>.`], { board: boards[k + 1], press: i, order: answer.slice(0, k + 1), lines: [7] }));
    } else if (log.length) push(2, ["Kẹt", "Stuck"], ["Vẫn còn chữ mà vị trí nào chưa gỡ cũng <b>có chữ lệch</b>. Gỡ bao giờ cũng chỉ có lợi, nên kẹt nghĩa là không thể.", "Letters remain, yet every position not undone <b>has a wrong letter</b>. Undoing never hurts, so being stuck means it is impossible."], { ...last, fresh: [], focus: undefined, lines: [7] });
    const end = ok ? { board: boards.at(-1), order: answer } : { erased: last?.erased || Array(n).fill(false), wrong: last?.wrong || first, moves };
    push(3, ok ? [`Kết quả: [${answer.length > 12 ? answer.slice(0, 12).join(", ") + ", …" : answer.join(", ")}]`, `Result: [${answer.length > 12 ? answer.slice(0, 12).join(", ") + ", …" : answer.join(", ")}]`] : ["Kết quả: []", "Result: []"], ok ? [`Đóng <b>${answer.length} lần</b> theo thứ tự này thì ra ${target}. Bài chấp nhận mọi thứ tự đúng.`, `<b>${answer.length} stamp${answer.length === 1 ? "" : "s"}</b> in this order give${answer.length === 1 ? "s" : ""} ${target}. Any valid order is accepted.`] : [`Con dấu "${stamp}" <b>không thể</b> tạo ra ${target}.`, `The stamp "${stamp}" <b>cannot</b> produce ${target}.`], { ...end, lines: [7] });
    push(3, ["Chi phí", "Cost"], ["Mỗi ô chỉ bị xóa một lần và chạm tối đa m vị trí: <b>O(n · m)</b>. Mỗi vị trí gỡ nhiều nhất một lần nên không vượt giới hạn.", "Each cell is erased once and touches at most m positions: <b>O(n · m)</b>. Each position is undone at most once, well within the limit."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi bước sau <b>đè lên</b> bước trước, hãy đi ngược từ cuối: bước cuối luôn còn nguyên để nhận ra.", "When later steps <b>cover</b> earlier ones, work back from the end: the last step is always intact and easy to spot."], end);
    return { answer, steps, stamp, target, n, m, w };
  },

  draw(st, g, { stamp, target, n, m, w }) {
    const { W } = g, side = W > 640, u = Math.min(side ? 48 : 40, (W - 92) / n), x0 = W / 2 - n * u / 2 - (side ? 0 : 22), X = (i) => x0 + (i + .5) * u, y = 40, s = u - 4, fs = Math.min(22, u * .56);
    const press = st.press, row = st.board || [...target].map((c, i) => st.erased?.[i] ? "?" : c);
    for (let i = 0; i < n; i++) {
      const hot = press !== undefined ? i >= press && i < press + m : st.fresh?.includes(i), q = row[i] === "?", now = st.focus !== undefined && i >= st.focus && i < st.focus + m;
      g.text("ix" + i, X(i), 10, String(i), { size: 14, bold: i === (press ?? st.focus) });
      g.box("t" + i, X(i), y, s, 36, { t: row[i], size: fs, bold: true, c: hot ? press !== undefined ? "g0" : "g2" : q || !row[i] ? "line" : "ink", fill: hot ? "tint" : q || !row[i] ? "pane" : "none", on: hot || now, dash: !row[i], pop: hot, r: 5 });
    }
    const top = 72, rh = 31, tx = X(n - 1) + u / 2 + 28;
    g.text("floor", 0, top + 20 + w * rh + 58, "");
    if (st.tool) {
      const cy = top + 62;
      g.text("tl", W / 2, cy - 34, ["Con dấu", "The stamp"], { size: 15, bold: true, c: "g0" });
      [...stamp].forEach((c, k) => g.box("s" + k, W / 2 + (k - (m - 1) / 2) * u, cy, s, 38, { t: c, size: fs, bold: true, c: "g0", fill: "tint", r: 5 }));
      return;
    }
    const used = st.order || st.moves;
    if (st.wrong) g.text("wh", tx, top + 6, ["Lệch", "Wrong"], { size: 14, bold: true });
    for (let i = 0; i < w; i++) {
      const cy = top + 20 + (i + .5) * rh, cur = i === (press ?? st.focus), gone = used.includes(i), bad = st.wrong?.[i];
      if (st.board && !gone) continue;
      [...stamp].forEach((c, k) => {
        const p = i + k, wild = st.erased?.[p], miss = !st.board && !wild && target[p] !== c;
        g.box(`w${i}_${k}`, X(p), cy, s, rh - 5, { t: c, size: Math.min(17, fs), bold: cur, c: cur ? st.board ? "g0" : "g2" : miss ? "red" : gone && !st.board ? "line" : wild || st.board ? "line" : "g2", fill: cur || miss || !wild && !gone ? "tint" : "pane", on: cur, r: 4, dim: gone && !cur && !st.board && .45 });
      });
      if (st.wrong) g.text("c" + i, tx, cy, gone ? cur ? "0" : "✓" : String(bad), { size: 16, bold: true, c: gone || !bad ? "g2" : "red" });
    }
    const by = top + 20 + w * rh + 40, lab = Math.min(32, (W - 4) / Math.max(1, used.length));
    if (used.length) g.text("ol", W / 2, by - 25, st.order ? ["Thứ tự đóng", "Stamping order"] : ["Thứ tự gỡ", "Undoing order"], { size: 14, bold: true });
    used.forEach((v, k) => g.box("o" + v, W / 2 + (k - (used.length - 1) / 2) * lab, by, lab - 4, 27, { t: String(v), size: 16, bold: true, c: st.order ? "g0" : "g2", fill: "tint", on: k === used.length - 1 && (press !== undefined || st.focus !== undefined), r: 5 }));
  },
};
