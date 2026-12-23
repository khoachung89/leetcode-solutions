const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 76, Minimum Window Substring. A window stretches to the right until it holds every needed letter, then lets go of spare letters on the left, while slots below show what is still missing. Viewers play, pause, step or scrub, switch language, change speed and try random strings. It reads like a sliding window visualizer.",
  limit: 60,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["ADOBECODEBANC", "ABC"] },
    twice: { name: ["Cần hai chữ A", "Two As needed"], input: ["ACABBAAC", "AAC"] },
    none: { name: ["Không có đoạn nào", "No such piece"], input: ["ABXABB", "ABC"] },
  },
  random() {
    const pick = (x) => x[Math.floor(Math.random() * x.length)], make = (n, x) => Array.from({ length: n }, () => pick(x)).join("");
    return [make(8 + Math.floor(Math.random() * 5), "AABBCCXYZ"), make(2 + Math.floor(Math.random() * 2), "ABC")];
  },
  code: [
    "need = Counter(t); missing = len(t); left = 0",
    "for right, c in enumerate(s):",
    "    if need[c] > 0: missing -= 1",
    "    need[c] -= 1",
    "    if missing == 0:",
    ["        # bỏ các chữ thừa bên trái", "        # drop spare letters on the left"],
    "        while need[s[left]] < 0:",
    "            need[s[left]] += 1; left += 1",
    "        if right - left + 1 < best_len:",
    "            best_start, best_len = left, right - left + 1",
    ["        # bỏ một chữ đang cần, tìm cửa sổ sau", "        # give up a needed letter, look for the next window"],
    "        need[s[left]] += 1; missing += 1; left += 1",
    "return s[best_start:best_start + best_len]",
  ],

  record([s, t]) {
    const n = s.length, kinds = [...new Set(t)], total = Object.fromEntries(kinds.map((c) => [c, [...t].filter((x) => x === c).length])), steps = [];
    // For each start, the shortest piece that covers t, by plain scanning.
    const spans = [];
    let reads = 0;
    for (let a = 0; a < n; a++) {
      const want = { ...total };
      let miss = t.length, b = a;
      for (; b < n && miss; b++) if (want[s[b]]-- > 0) miss--;
      reads += b - a;
      if (!miss) spans.push([a, b]);
    }
    const goal = spans.reduce((best, x) => !best || x[1] - x[0] < best[1] - best[0] ? x : best, null);

    let left = 0, right = 0, missing = t.length, best = null;
    const need = { ...total }, get = (c) => need[c] ?? 0;
    const count = (a, b) => Object.fromEntries(kinds.map((c) => [c, [...s.slice(a, b)].filter((x) => x === c).length]));
    const push = (part, title, text, extra = {}) => {
      const st = { part, title, text, left, right, have: count(left, right), best: best && [...best], ...extra };
      if (part === 2) st.calc = [{ c: "red", t: [`còn thiếu <strong>${missing}</strong>`, `missing <strong>${missing}</strong>`] }, { c: "g2", t: best ? [`ngắn nhất <strong>${best[1]}</strong>`, `shortest <strong>${best[1]}</strong>`] : ["ngắn nhất <strong>chưa có</strong>", "shortest <strong>none yet</strong>"] }];
      steps.push(st);
    };
    const es = (x) => x === 1 ? "" : "s", wants = kinds.map((c) => total[c] > 1 ? `${total[c]} ${c}` : c).join(", ");
    push(0, ["Tìm đoạn ngắn nhất chứa đủ chữ", "Shortest piece with every letter"], [`Trong s, tìm đoạn liền nhau ngắn nhất chứa đủ các chữ của t: <b>${wants}</b>. Thứ tự tùy ý, có lẫn chữ khác cũng được.`, `In s, find the shortest contiguous piece holding all letters of t: <b>${wants}</b>. Any order, and other letters may be mixed in.`]);
    push(0, goal ? [`Ở đây là “${s.slice(...goal)}”`, `Here it is “${s.slice(...goal)}”`] : ["Có khi không có đoạn nào", "Sometimes there is none"], goal ? [`Đoạn này dài <b>${goal[1] - goal[0]}</b> và chứa đủ mọi chữ cần. Không đoạn nào ngắn hơn.`, `It is <b>${goal[1] - goal[0]}</b> long and has every letter needed. No shorter piece does.`] : ["Cả chuỗi s cũng không đủ chữ. Khi đó trả về chuỗi rỗng.", "Even the whole of s lacks some letter. Then the answer is the empty string."], goal ? { show: goal, have: count(...goal) } : { show: [0, n], have: count(0, n) });

    push(1, ["Cách dễ nghĩ: thử mọi điểm đầu", "The obvious way: every start"], spans.length ? [`Từ mỗi điểm đầu, kéo sang phải tới khi đủ chữ. Mỗi thanh dưới đây là một lần kéo. Tổng cộng phải đọc <b>${reads}</b> chữ, dù s chỉ có ${n}.`, `From each start, go right until every letter is there. Each bar below is one such run. In total <b>${reads}</b> letters are read, though s has only ${n}.`] : [`Từ mỗi điểm đầu, kéo sang phải tới khi đủ chữ. Ở đây không lần nào đủ, mà vẫn đọc <b>${reads}</b> chữ dù s chỉ có ${n}.`, `From each start, go right until every letter is there. Here it never happens, yet <b>${reads}</b> letters are read though s has only ${n}.`], { bars: spans });
    push(1, ["Các thanh gối lên nhau", "The bars overlap"], spans.length > 1 ? ["Thanh sau đọc lại phần chung với thanh trước. Và đầu bên phải <b>không bao giờ lùi lại</b>: bỏ bớt chữ bên trái thì không thể đủ sớm hơn.", "Each bar rereads the part it shares with the one before. And the right end <b>never moves back</b>: with fewer letters on the left, we cannot be done earlier."] : ["Mỗi lần kéo lại đọc lại các chữ vừa đọc. Và nếu bắt đầu muộn hơn, ta <b>không thể đủ chữ sớm hơn</b>. Vậy đầu bên phải không cần lùi.", "Each run rereads letters just read. And from a later start we <b>cannot be done earlier</b>. So the right end never needs to go back."], { bars: spans, ends: true });

    push(2, ["Một cửa sổ, hai đầu chỉ tiến", "One window, both ends only advance"], ["<b>right</b> kéo dài cho tới khi đủ chữ, rồi <b>left</b> bỏ bớt cho tới khi vừa đủ. Các ô bên dưới cho biết còn thiếu gì.", "<b>right</b> stretches until every letter is in, then <b>left</b> lets go until it is just enough. The slots below show what is missing."], { lines: [0] });
    const join = (x) => x.length > 6 ? `${x.slice(0, 6)}…` : [...x].join(", ");
    while (right < n) {
      const c = s[right];
      if (!(c in total)) {
        const a = right;
        while (right < n && !(s[right] in total)) { need[s[right]] = get(s[right]) - 1; right++; }
        const w = s.slice(a, right);
        push(2, [`Đi qua ${join(w)}`, `Pass over ${join(w)}`], w.length > 1 ? ["Các chữ này không có trong t. Cửa sổ dài thêm nhưng <b>không bớt thiếu</b>.", "These letters are not in t. The window grows but <b>nothing missing is found</b>."] : ["Chữ này không có trong t. Cửa sổ dài thêm nhưng <b>không bớt thiếu</b>.", "This letter is not in t. The window grows but <b>nothing missing is found</b>."], { fresh: [a, right], lines: [1, 3] });
        continue;
      }
      const useful = need[c] > 0;
      if (useful) missing--;
      need[c]--; right++;
      push(2, useful ? missing ? [`Nhận ${c}: còn thiếu ${missing}`, `Take ${c}: ${missing} still missing`] : [`Nhận ${c}: đủ chữ!`, `Take ${c}: every letter is in!`] : [`${c} đã đủ, thành chữ dư`, `${c} is already covered: a spare`], useful ? missing ? [`${c} đang thiếu, nên lấp được một ô. Kéo tiếp sang phải.`, `${c} was missing, so it fills a slot. Keep stretching right.`] : ["Không còn thiếu gì. Cửa sổ này <b>hợp lệ</b>, giờ thử thu ngắn từ bên trái.", "Nothing is missing. This window is <b>valid</b>, now try to shorten it from the left."] : [`Cửa sổ có nhiều ${c} hơn mức cần. Chữ dư này sẽ giúp ta <b>bỏ bớt ${c} bên trái</b> về sau.`, `The window has more ${c} than it needs. The spare will let us <b>drop an ${c} on the left</b> later.`.replace(/an ([BCXYZ])/, "a $1")], { fresh: [right - 1, right], lines: useful ? [1, 2, 3] : [1, 3] });
      if (missing) continue;
      const from = left;
      while (need[s[left]] < 0) { need[s[left]]++; left++; }
      if (left > from) push(2, [`Bỏ ${join(s.slice(from, left))} bên trái`, `Drop ${join(s.slice(from, left))} on the left`], [`${left - from > 1 ? "Các chữ này không cần, hoặc đang dư" : "Chữ này không cần, hoặc đang dư"}. Bỏ đi mà cửa sổ <b>vẫn đủ</b>. Dừng ở ${s[left]} vì nó không dư.`, `${left - from > 1 ? "These are not needed, or spare" : "This one is not needed, or spare"}. The window <b>still has everything</b>. Stop at ${s[left]}, which is not spare.`], { gone: [from, left], lines: [4, 5, 6, 7] });
      const size = right - left, better = !best || size < best[1], old = best?.[1];
      if (better) best = [left, size];
      push(2, better ? [`Ghi nhận “${s.slice(left, right)}”, dài ${size}`, `Record “${s.slice(left, right)}”, length ${size}`] : [`Dài ${size}: không ngắn hơn ${old}`, `Length ${size}: not shorter than ${old}`], better ? [old ? `Ngắn hơn kỷ lục cũ là ${old}. Đây là cửa sổ <b>ngắn nhất kết thúc ở vị trí ${right - 1}</b>.` : `Cửa sổ hợp lệ đầu tiên. Nó là cửa sổ <b>ngắn nhất kết thúc ở vị trí ${right - 1}</b>.`, old ? `It beats the old record of ${old}. It is the <b>shortest window ending at position ${right - 1}</b>.` : `The first valid window. It is the <b>shortest one ending at position ${right - 1}</b>.`] : ["Cửa sổ này hợp lệ nhưng không tốt hơn. Giữ kỷ lục cũ.", "This window is valid but no better. Keep the old record."], { hit: better, lines: better ? [8, 9] : [8] });
      const gone = s[left];
      need[gone]++; missing++; left++;
      push(2, [`Bỏ ${gone}, tìm cửa sổ khác`, `Give up ${gone}, look for another`], right < n ? [`${gone} là chữ cần, bỏ nó thì thiếu 1. Cửa sổ sau muốn đủ thì <b>right phải tiến tiếp</b>.`, `${gone} is needed, so now 1 letter is missing. For the next valid window, <b>right must move on</b>.`] : [`${gone} là chữ cần, bỏ nó thì thiếu 1. Nhưng right đã hết chuỗi, nên không còn cửa sổ nào nữa.`, `${gone} is needed, so now 1 letter is missing. But right is at the end, so no window is left.`], { gone: [left - 1, left], lines: [10, 11] });
    }
    const answer = best ? s.slice(best[0], best[0] + best[1]) : "";
    if (answer.length !== (goal ? goal[1] - goal[0] : 0)) throw new Error("recorded run differs from trying every start");
    if (!best) push(2, ["Hết chuỗi mà vẫn thiếu", "End of the string, still missing"], [`right đã đi hết s mà còn thiếu <b>${missing}</b> chữ. Không đoạn nào của s chứa đủ t.`, `right has read all of s and <b>${missing}</b> letter${es(missing)} ${missing === 1 ? "is" : "are"} still missing. No piece of s covers t.`], { lines: [1] });
    const look = goal ? { show: [best[0], best[0] + best[1]], have: count(best[0], best[0] + best[1]) } : { show: [0, n], have: count(0, n) };
    push(3, goal ? [`Kết quả: “${answer}”`, `Result: “${answer}”`] : ["Kết quả: chuỗi rỗng", "Result: the empty string"], goal ? [`Đoạn ngắn nhất dài <b>${answer.length}</b>, từ vị trí ${best[0]} tới ${best[0] + best[1] - 1}.`, `The shortest piece is <b>${answer.length}</b> long, from position ${best[0]} to ${best[0] + best[1] - 1}.`] : ["Không có đoạn nào chứa đủ các chữ của t.", "No piece holds all the letters of t."], { ...look, lines: [12] });
    push(3, ["Chi phí", "Cost"], [`right và left mỗi bên đi qua s <b>nhiều nhất một lần</b>: thời gian <b>O(|s| + |t|)</b>. Bộ đếm chỉ tốn O(1) vì bảng chữ cái cố định.`, `right and left each cross s <b>at most once</b>: <b>O(|s| + |t|)</b> time. The counters take O(1), since the alphabet is fixed.`], look);
    push(3, ["Điều nên nhớ", "What to remember"], ["Cửa sổ trượt: <b>kéo dài tới khi đủ, thu ngắn tới khi vừa đủ</b>. Một biến đếm “còn thiếu” cho biết ngay đã đủ chưa, khỏi so lại cả bảng.", "Sliding window: <b>stretch until enough, shrink until just enough</b>. One “missing” counter tells at once if we are done, with no need to compare all counts."], look);
    return { s, t, n, kinds, total, answer, steps };
  },

  draw(st, g, { s, n, kinds, total }) {
    const { W } = g, side = W >= 640, cw = Math.min(side ? 58 : 44, (W - 6) / n), h = Math.min(46, Math.max(32, cw * 1.15)), x0 = (W - cw * n) / 2, y = 78, X = (i) => x0 + (i + .5) * cw, color = (c) => ["g0", "g1", "g3", "g4"][kinds.indexOf(c) % 4];
    const [a, b] = st.show || (st.bars ? [0, 0] : [st.left, st.right]), inside = (i) => i >= a && i < b;
    [...s].forEach((c, i) => {
      const known = kinds.includes(c), gone = st.gone && i >= st.gone[0] && i < st.gone[1], fresh = st.fresh && i >= st.fresh[0] && i < st.fresh[1], idle = (st.part === 2 || st.show) && !inside(i);
      g.box("c" + i, X(i), y, cw - Math.min(4, cw * .12), h - 6, { t: c, size: Math.min(24, Math.max(14, cw * .56)), c: gone ? "red" : known ? color(c) : "line", fill: gone ? "none" : known ? "tint" : "pane", on: fresh || gone, dash: gone, pop: fresh, dim: idle && !gone && .5 });
      if (cw > 17 || i % 2 === 0) g.text("i" + i, X(i), y + h / 2 + 10, String(i), { size: 13 });
    });
    const under = y + h / 2 + 24;
    if (b > a && !st.bars) {
      g.box("win", (X(a) + X(b - 1)) / 2, y, (b - a) * cw + 4, h + 6, { c: "red", fill: "none", on: true, r: 8, layer: 2 });
      g.text("wl", Math.max(78, Math.min(W - 78, (X(a) + X(b - 1)) / 2)), under + 8, st.hit ? [`dài ${b - a}, tốt nhất`, `length ${b - a}, best so far`] : st.part === 3 ? [`dài ${b - a}`, `length ${b - a}`] : [`cửa sổ dài ${b - a}`, `window length ${b - a}`], { c: "red", bold: true, size: 14 });
    }
    if (st.part === 2) {
      if (st.left < n) g.tag("L", X(st.left), y - h / 2 - 5, y - h / 2 - 20, "left", "ink");
      if (st.right > 0 && st.right - 1 !== st.left) g.tag("R", X(st.right - 1), y - h / 2 - 5, y - h / 2 - (Math.abs(X(st.right - 1) - X(st.left)) < 48 ? 36 : 20), "right", "ink");
    }
    if (st.bars) {
      const bh = Math.min(17, 190 / n);
      st.bars.forEach(([p, q], k) => {
        const yy = under + 6 + k * bh;
        g.box("b" + k, (X(p) + X(q - 1)) / 2, yy, (q - p) * cw - 4, bh - 6, { c: "g2", fill: "solid", r: 4 });
        if (st.ends) g.line("e" + k, X(q - 1) + cw / 2 - 2, yy - bh / 2 + 1, X(q - 1) + cw / 2 - 2, yy + bh / 2 - 1, { c: "red", w: 4, layer: 2 });
      });
      if (!st.bars.length) g.text("nb", W / 2, under + 30, ["Không lần nào đủ chữ", "No run ever has every letter"], { size: 16, c: "red", bold: true });
      else g.text("bt", W / 2, under + 12 + st.bars.length * bh, st.ends ? ["Mốc đỏ: đầu bên phải, chỉ tiến", "Red marks: right ends, only forward"] : ["Mỗi thanh: một điểm đầu", "One bar for each start"], { size: 15, c: st.ends ? "red" : "g2", bold: true });
      return;
    }
    // One slot for every copy that t asks for; spares stand after them.
    const top = under + 72, col = Math.min(230, W / kinds.length), left0 = (W - col * kinds.length) / 2;
    kinds.forEach((c, k) => {
      const mid = left0 + (k + .5) * col, want = total[c], have = st.have[c], slots = Math.max(want, have), sw = Math.min(32, (col - 8) / slots - 4), lack = want - have;
      g.text("n" + c, mid, top - 30, c, { size: 20, c: color(c), bold: true });
      for (let q = 0; q < slots; q++) g.box(`s${c}${q}`, mid + (q - (slots - 1) / 2) * (sw + 4), top, sw, 26, { t: q < have && q < want ? "✓" : q >= want ? "+" : "", size: 15, c: q >= want ? "soft" : color(c), fill: q >= want ? "pane" : q < have ? "solid" : "none", dash: q >= have });
      g.text("q" + c, mid, top + 28, lack > 0 ? [`thiếu ${lack}`, `${lack} missing`] : lack < 0 ? [`dư ${-lack}`, `${-lack} spare`] : ["vừa đủ", "just enough"], { size: 14, c: lack > 0 ? "red" : "soft", bold: lack > 0 });
    });
    const by = top + 66;
    if (st.part === 2) g.text("best", W / 2, by, st.best ? [`Ngắn nhất tới giờ: “${s.slice(st.best[0], st.best[0] + st.best[1])}”`, `Shortest so far: “${s.slice(st.best[0], st.best[0] + st.best[1])}”`] : ["Ngắn nhất tới giờ: chưa có", "Shortest so far: none yet"], { size: 16, c: "g2", bold: true });
    g.text("floor", 0, by + 4, "");
  },
};
