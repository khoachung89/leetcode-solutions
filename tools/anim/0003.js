const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3, Longest Substring Without Repeating Characters. A window grows to the right over a string, and when a character repeats, its left edge jumps just past the earlier copy, found in a table of last positions. Viewers play, pause, step or scrub, switch language, change speed and try random strings. It reads like a sliding window visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["abcabcbb"] },
    old: { name: ["Bản sao đã ở ngoài", "A copy left behind"], input: ["tmmzuxt"] },
    abba: { name: ["Đừng lùi: abba", "Never go back: abba"], input: ["abba"] },
  },
  random() {
    const bag = "abcde".slice(0, 3 + Math.floor(Math.random() * 3));
    return [Array.from({ length: 5 + Math.floor(Math.random() * 5) }, () => bag[Math.floor(Math.random() * bag.length)]).join("")];
  },
  code: [
    ["last = {}  # chữ -> vị trí gặp gần nhất", "last = {}  # char -> last index seen"],
    "best = left = 0",
    "for right, ch in enumerate(s):",
    "    if last.get(ch, -1) >= left:",
    "        left = last[ch] + 1",
    "    last[ch] = right",
    "    best = max(best, right - left + 1)",
    "return best",
  ],

  record([s]) {
    const n = s.length, steps = [], show = (c) => c === " " ? "␣" : c === "<" ? "&lt;" : c === "&" ? "&amp;" : c, cut = (a, b) => [...s.slice(a, b)].map(show).join("");
    let left = 0, right = -1, best = [0, 0];
    const last = {};
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, left, right, best: [...best], last: { ...last }, table: part === 2, ...extra });
    // Try every start on its own: the introduction uses it, and it verifies the recorded run.
    const runs = [];
    let reads = 0;
    for (let i = 0; i < n; i++) {
      let j = i;
      while (j < n && !s.slice(i, j).includes(s[j])) j++;
      runs.push(j - i);
      reads += Math.min(j + 1, n) - i;
    }
    const top = Math.max(0, ...runs), at = Math.max(0, runs.indexOf(top));

    push(0, ["Tìm đoạn không lặp chữ", "Find a stretch with no repeats"], n ? [`Trong “${cut(0, n)}”, tìm đoạn <b>liền nhau</b> dài nhất mà không chữ nào xuất hiện hai lần.`, `In “${cut(0, n)}”, find the longest <b>unbroken</b> stretch where no character appears twice.`] : ["Chuỗi này rỗng, không có chữ nào để xét.", "This string is empty, so there is nothing to look at."]);
    push(0, top ? [`Dài nhất ở đây là ${top}`, `The longest here is ${top}`] : ["Đáp án là 0", "The answer is 0"], top ? [`Ví dụ “${cut(at, at + top)}” dài <b>${top}</b>. Chỉ cần trả về độ dài. Bỏ cách quãng thì không tính.`, `For example “${cut(at, at + top)}” has length <b>${top}</b>. Only the length is returned. Skipping characters is not allowed.`] : ["Đoạn dài nhất trong chuỗi rỗng có độ dài <b>0</b>.", "The longest stretch in an empty string has length <b>0</b>."], { left: at, right: at + top - 1, answer: true });

    push(1, ["Cách dễ nghĩ: thử từng chỗ bắt đầu", "The obvious way: try every start"], runs.length ? [`Bắt đầu ở 0 và đọc tới khi gặp chữ lặp: được ${runs[0]} chữ. Rồi làm lại từ đầu với chỗ bắt đầu 1, 2, ...`, `Start at 0 and read until a character repeats: that gives ${runs[0]}. Then do it all again from start 1, 2, ...`] : ["Không có chỗ bắt đầu nào, nên không phải thử gì.", "There is no start at all, so nothing to try."], { left: 0, right: (runs[0] || 0) - 1 });
    push(1, ["Đọc đi đọc lại cùng một chữ", "Reading the same characters again"], reads > n ? [`Mỗi thanh là một lần thử. Chuỗi có ${n} chữ mà phải đọc <b>${reads} lần</b>. Các lần thử sát nhau đọc trùng rất nhiều chữ.`, `Each bar is one try. The string has ${n} characters, yet we read <b>${reads} times</b>. Neighbouring tries read many of the same characters.`] : [`Ở đây chỉ đọc ${reads} lần nên không sao. Nhưng với chuỗi dài, mỗi chữ có thể bị đọc lại rất nhiều lần.`, `Only ${reads} read${reads === 1 ? "" : "s"} here, so no harm. In a long string, though, each character may be read many times.`], { left: 0, right: -1, bars: true });

    push(2, ["Giữ một cửa sổ không có chữ lặp", "Keep one window without repeats"], ["Mép phải chỉ tiến. Khi chữ mới bị trùng, mọi đoạn còn chứa bản cũ đều hỏng, nên <b>mép trái nhảy qua luôn bản cũ</b>.", "The right edge only moves forward. When the new character repeats, every stretch still holding the old copy is spoiled, so <b>the left edge jumps past that copy</b>."], { lines: [0, 1] });
    for (right = 0; right < n; right++) {
      const ch = s[right], c = show(ch), old = last[ch] ?? -1;
      if (old >= left) {
        push(2, [`“${c}” bị trùng`, `“${c}” is a repeat`], [`Bảng last cho biết “${c}” đã có ở vị trí <b>${old}</b>, nằm trong cửa sổ (${old} ≥ left = ${left}).`, `The table says “${c}” was last at <b>${old}</b>, which is inside the window (${old} ≥ left = ${left}).`], { dup: old, lines: [2, 3] });
        const jump = old + 1 - left;
        left = old + 1; last[ch] = right;
        push(2, [`left nhảy tới ${left}`, `left jumps to ${left}`], [`Đặt left = ${old} + 1 = <b>${left}</b>. ${jump > 1 ? `Bỏ một lượt ${jump} chữ, không` : "Không"} phải đếm lại chữ nào. Cửa sổ dài ${right - left + 1}, kỷ lục vẫn là ${best[1]}.`, `Set left = ${old} + 1 = <b>${left}</b>. ${jump > 1 ? `That drops ${jump} characters at once, with` : "There is"} no recount. The window has length ${right - left + 1}; the best stays ${best[1]}.`], { fresh: ch, gone: old, lines: [4, 5, 6] });
        if (right - left + 1 > best[1]) throw new Error("a jump cannot raise the best");
        continue;
      }
      last[ch] = right;
      const len = right - left + 1, up = len > best[1];
      if (up) best = [left, len];
      push(2, [`Nhận “${c}”`, `Take in “${c}”`], [
        (old >= 0 ? `“${c}” từng ở vị trí ${old}, nhưng chỗ đó đã <b>ngoài cửa sổ</b> (${old} &lt; left = ${left}). Không được lùi left. ` : `“${c}” chưa gặp bao giờ. `) + (up ? `Cửa sổ dài <b>${len}</b>, kỷ lục mới.` : `Cửa sổ dài ${len}, kỷ lục vẫn là ${best[1]}.`),
        (old >= 0 ? `“${c}” was once at ${old}, but that is <b>outside the window</b> (${old} &lt; left = ${left}). Do not move left back. ` : `“${c}” is new. `) + (up ? `The window has length <b>${len}</b>, a new best.` : `The window has length ${len}; the best stays ${best[1]}.`)],
        { fresh: ch, up, stale: old >= 0 ? old : null, lines: [2, 3, 5, 6] });
    }
    if (best[1] !== top) throw new Error("recorded run differs from trying every start");
    right = n - 1;
    const end = { left: best[0], right: best[0] + best[1] - 1, answer: true };
    push(3, [`Đáp án: ${top}`, `Answer: ${top}`], top ? [`Đoạn dài nhất tìm được là “<b>${cut(best[0], best[0] + top)}</b>”.`, `The longest stretch found is “<b>${cut(best[0], best[0] + top)}</b>”.`] : ["Vòng lặp không chạy lần nào, best vẫn là <b>0</b>.", "The loop never runs, so best is still <b>0</b>."], { ...end, lines: [7] });
    push(3, ["Chi phí", "Cost"], [`Mỗi chữ được xét đúng một lần: thời gian <b>O(n)</b>. Bảng last giữ mỗi chữ khác nhau một ô: bộ nhớ O(k), k là số chữ khác nhau.`, `Each character is handled exactly once: <b>O(n)</b> time. The table has one entry per distinct character: O(k) memory, where k is how many there are.`], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Nhớ <b>vị trí gần nhất</b> của từng chữ thì mép trái nhảy được ngay. Luôn kiểm tra vị trí đó <b>còn trong cửa sổ</b> không, kẻo left bị kéo lùi.", "Remember the <b>last position</b> of each character and the left edge can jump at once. Always check that it is <b>still in the window</b>, or left would move back."], end);
    return { s, n, runs, chars: [...new Set(s)], answer: best[1], steps };
  },

  draw(st, g, { s, n, runs, chars }) {
    const { W } = g, cw = Math.min(66, (W - 8) / Math.max(n, 1)), x0 = (W - cw * n) / 2, h = Math.min(54, cw * 1.05), y = 78, X = (i) => x0 + (i + .5) * cw, bottom = y + h / 2, show = (c) => c === " " ? "␣" : c;
    if (!n) { g.box("empty", W / 2, y, 180, 50, { t: ["chuỗi rỗng", "empty string"], dash: true, size: 16 }); g.text("floor", 0, 240, ""); return; }
    const inside = (i) => i >= st.left && i <= st.right, tone = st.answer ? "g2" : "g0";
    [...s].forEach((ch, i) => {
      const clash = st.dup !== undefined && (i === st.dup || i === st.right), in_ = inside(i);
      g.box("c" + i, X(i), y, cw - 5, h, { t: show(ch), size: Math.min(26, cw * .5), c: clash ? "red" : in_ ? tone : "line", fill: in_ ? "tint" : "pane", on: clash || i === st.right && st.part === 2, pop: st.part === 2 && i === st.right, dim: st.part === 2 && i > st.right || st.part === 2 && i < st.left ? .5 : false });
      g.text("i" + i, X(i), bottom + 13, String(i), { size: 13, c: i === st.dup || i === st.stale ? "red" : "soft" });
    });
    // From the new character back to its earlier copy.
    const back = st.dup ?? st.stale;
    if (back !== undefined && back !== null) {
      const live = st.dup !== undefined, mid = (X(back) + X(st.right)) / 2, top = y - h / 2 - 4, wide = live ? 120 : 190;
      g.line("arc", X(st.right), top, X(back), top, { bend: -Math.min(20, 8 + (st.right - back) * 3), arrow: true, c: live ? "red" : "soft", dash: !live, w: 2.5 });
      g.text("arct", Math.max(wide / 2, Math.min(W - wide / 2, mid)), 10, live ? ["cùng một chữ", "same character"] : ["bản cũ đã ở ngoài", "old copy is outside"], { c: live ? "red" : "soft", bold: live, size: 14 });
    }
    if (st.bars) {
      runs.forEach((r, i) => {
        g.box("r" + i, (X(i) + X(i + r - 1)) / 2, bottom + 36 + i * 17, r * cw - 6, 11, { c: "g1", fill: i ? "tint" : "solid", r: 4 });
      });
      return;
    }
    if (st.right >= st.left) g.box("win", (X(st.left) + X(st.right)) / 2, y, (st.right - st.left + 1) * cw + 2, h + 8, { c: tone, fill: "none", on: true, r: 9, layer: 1 });
    const l1 = bottom + 47;
    if (st.part === 2 && st.right >= 0) {
      const same = st.left === st.right;
      g.tag("L", X(st.left), bottom + 25, l1, same ? "left = right" : "left", "g0");
      if (!same) g.tag("R", X(st.right), bottom + 25, l1, "right", "red");
    } else if (st.part === 1) g.text("cnt", Math.max(50, Math.min(W - 50, (X(st.left) + X(st.right)) / 2)), l1, [`${runs[0]} chữ`, runs[0] === 1 ? "1 character" : `${runs[0]} characters`], { c: "g0", bold: true });
    else if (st.answer) g.text("cnt", Math.max(50, Math.min(W - 50, (X(st.left) + X(st.right)) / 2)), l1, [`dài ${st.right - st.left + 1}`, `length ${st.right - st.left + 1}`], { c: "g2", bold: true });
    if (!st.table) return;
    // Best stretch so far, drawn under its own cells.
    const by = l1 + 27;
    if (st.best[1]) {
      const a = X(st.best[0]) - cw / 2 + 3, z = X(st.best[0] + st.best[1] - 1) + cw / 2 - 3;
      g.box("best", (a + z) / 2, by, z - a, 8, { c: "g2", fill: "solid", r: 4 });
      g.text("bt", Math.max(70, Math.min(W - 70, (a + z) / 2)), by + 19, [`best = ${st.best[1]}`, `best = ${st.best[1]}`], { c: "g2", bold: true });
    }
    // Last positions: one column per distinct character.
    const ty = by + 58, side = W < 500 ? 44 : 90, tw = Math.min(62, (W - side) / chars.length), tx = (W - side - tw * chars.length) / 2 + side, first = tx - side;
    g.text("tn", first, ty, "last", { a: "start", c: "g3", bold: true });
    chars.forEach((c, k) => {
      const v = st.last[c], x = tx + (k + .5) * tw, hot = st.dup !== undefined && c === s[st.right];
      g.box("k" + c, x, ty, tw - 6, 28, { t: show(c), size: 17, c: "g3", fill: v === undefined ? "none" : "tint", dim: v === undefined, r: 6 });
      g.box("v" + c, x, ty + 32, tw - 6, 30, { t: v === undefined ? "" : String(v), size: 17, c: hot ? "red" : v !== undefined && v < st.left ? "line" : "g3", ink: v !== undefined && v < st.left ? "soft" : undefined, on: hot || st.fresh === c, dash: v === undefined });
    });
  },
};
