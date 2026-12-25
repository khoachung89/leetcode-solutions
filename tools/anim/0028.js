const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 28, Find the Index of the First Occurrence in a String. The pattern slides along the text and, after a mismatch, jumps ahead using what it already matched. Viewers play, pause, step or scrub, switch language, change speed and try random strings. It reads like a KMP string matching visualizer.",
  limit: 40,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["aabaaabaaac", "aabaaac"] },
    early: { name: ["Có ngay ở đầu", "Right at the start"], input: ["sadbutsad", "sad"] },
    none: { name: ["Không có", "Not there"], input: ["leetcode", "leeto"] },
  },
  random() {
    const word = (k) => Array.from({ length: k }, () => Math.random() < .65 ? "a" : "b").join(""), text = word(7 + Math.floor(Math.random() * 5)), m = 2 + Math.floor(Math.random() * 3), at = Math.floor(Math.random() * (text.length - m));
    return [text, Math.random() < .7 ? text.slice(at, at + m) : word(m)];
  },
  code: [
    "lps, k = [0] * m, 0",
    "for i in range(1, m):",
    "    while k and needle[i] != needle[k]: k = lps[k - 1]",
    "    if needle[i] == needle[k]: k += 1",
    "    lps[i] = k",
    "k = 0",
    "for i, ch in enumerate(haystack):",
    "    while k and ch != needle[k]:",
    "        k = lps[k - 1]",
    "    if ch == needle[k]:",
    "        k += 1",
    "    if k == m:",
    "        return i - m + 1",
    "return -1",
  ],

  record([hay, needle]) {
    const n = hay.length, m = needle.length, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });
    let plain = -1;
    for (let a = 0; a + m <= n && plain < 0; a++) if (hay.slice(a, a + m) === needle) plain = a;
    const lps = [0];
    for (let i = 1, k = 0; i < m; i++) {
      while (k && needle[i] !== needle[k]) k = lps[k - 1];
      if (needle[i] === needle[k]) k++;
      lps.push(k);
    }
    const best = lps.lastIndexOf(Math.max(...lps)), len = lps[best];

    push(0, [`“${needle}” nằm ở đâu?`, `Where is “${needle}”?`], [`Tìm vị trí <b>đầu tiên</b> mà ${needle} xuất hiện trong ${hay}. Không có thì trả về −1.`, `Find the <b>first</b> position where ${needle} appears in ${hay}. If it never does, return −1.`], { at: 0 });
    push(0, plain < 0 ? ["Ở đây không có", "Here it is not there"] : [`Ở đây là vị trí ${plain}`, `Here it is position ${plain}`], plain < 0 ? ["Đặt vào đâu cũng lệch, nên đáp án là <b>−1</b>.", "It fails wherever we put it, so the answer is <b>−1</b>."] : [`Đặt vào vị trí <b>${plain}</b> thì mọi chữ đều khớp.`, `Placed at position <b>${plain}</b>, every letter matches.`], plain < 0 ? { at: 0 } : { at: plain, k: m, found: true });
    push(1, ["Thử từng vị trí?", "Try every position?"], [`Lệch thì dịch 1 ô và <b>so lại từ đầu</b>. Xấu nhất tốn <b>O(n·m)</b>: những chữ đã khớp bị so lại nhiều lần.`, "On a mismatch, shift by one and <b>start comparing again</b>. At worst that is <b>O(n·m)</b>: letters already matched are compared over and over."], { at: 0, all: true });
    push(1, ["Những chữ đã khớp cho ta biết điều gì?", "What do the matched letters tell us?"], ["Ta đã biết chúng là chữ gì. Nếu <b>đoạn cuối</b> vừa khớp cũng là <b>đoạn đầu</b> của mẫu, thì trượt mẫu tới đó và <b>so tiếp</b>, không lùi lại.", "We know exactly what they are. If the <b>end</b> of the matched part is also the <b>beginning</b> of the pattern, slide there and <b>carry on</b>, never going back."], { at: 0 });

    push(2, ["Bảng lps của mẫu", "The pattern's lps table"], [`Với mỗi vị trí, <b>lps</b> là độ dài đoạn đầu dài nhất cũng là đoạn cuối. ${len ? `Ví dụ “${needle.slice(0, best + 1)}” có đầu và cuối đều là “<b>${needle.slice(0, len)}</b>”, nên lps = ${len}.` : "Mẫu này không có đoạn nào lặp lại, nên toàn số 0."}`, `For each position, <b>lps</b> is the length of the longest beginning that is also an ending. ${len ? `“${needle.slice(0, best + 1)}” both starts and ends with “<b>${needle.slice(0, len)}</b>”, so its lps is ${len}.` : "Nothing repeats in this pattern, so it is all zeroes."}`], { at: 0, table: true, border: len ? [best, len] : undefined, lines: [0, 1, 2, 3, 4] });
    let k = 0, answer = -1;
    push(2, ["Bắt đầu quét", "Start scanning"], ["<b>k</b> là số chữ của mẫu đang khớp. Con trỏ i trên chuỗi dài <b>chỉ đi tới</b>, không bao giờ lùi.", "<b>k</b> is how many letters of the pattern match right now. The pointer i on the text <b>only moves forward</b>."], { at: 0, k: 0, i: 0, table: true, lines: [5] });
    for (let i = 0; i < n; i++) {
      const ch = hay[i], chip = () => [{ c: "g2", t: [`đang khớp k = <strong>${k}</strong>`, `matched k = <strong>${k}</strong>`] }];
      while (k && ch !== needle[k]) {
        const old = k;
        k = lps[k - 1];
        push(2, [`${ch} lệch với ${needle[old]}: trượt mẫu`, `${ch} is not ${needle[old]}: slide the pattern`], k ? [`Đã khớp ${old} chữ, lps cho biết <b>${k}</b> chữ cuối vẫn dùng được. Trượt tới và <b>giữ lại ${k} chữ</b>.`, `${old} letters matched, and lps says the last <b>${k}</b> still count. Slide forward and <b>keep ${k}</b>.`] : [`Đã khớp ${old} chữ nhưng không có đoạn nào dùng lại được. Trượt mẫu tới <b>ô ${i}</b>.`, `${old} letter${old === 1 ? "" : "s"} matched, but nothing can be reused. Slide the pattern to <b>cell ${i}</b>.`], { at: i - k, k, i, table: true, jump: old - 1, calc: chip(), lines: [6, 7, 8] });
      }
      if (ch === needle[k]) {
        k++;
        if (k === m) {
          answer = i - m + 1;
          push(2, ["Khớp trọn vẹn!", "A full match!"], [`Cả ${m} chữ đã khớp. Vị trí bắt đầu là ${i} − ${m} + 1 = <b>${answer}</b>.`, `All ${m} letter${m === 1 ? "" : "s"} match. It starts at ${i} − ${m} + 1 = <b>${answer}</b>.`], { at: answer, k, i, table: true, found: true, calc: chip(), lines: [9, 10, 11, 12] });
          break;
        }
        push(2, [`${ch} khớp`, `${ch} matches`], [`Đã khớp <b>${k}</b> trong ${m} chữ.`, `<b>${k}</b> of ${m} letters match.`], { at: i - k + 1, k, i, table: true, calc: chip(), lines: [6, 9, 10] });
      } else push(2, [`${ch} không khớp chữ đầu`, `${ch} does not match the first letter`], [`Mẫu bắt đầu bằng ${needle[0]}. Trượt mẫu qua <b>ô tiếp theo</b>.`, `The pattern starts with ${needle[0]}. Move it to <b>the next cell</b>.`], { at: i, k: 0, i, miss: true, table: true, calc: chip(), lines: [6, 9] });
    }
    if (answer !== plain) throw new Error("recorded run differs from trying every position");

    const end = answer < 0 ? { at: 0, k: 0, end: true } : { at: answer, k: m, found: true };
    push(3, ["Xong", "Done"], [`Đáp án là <b>${answer < 0 ? "−1" : answer}</b>.`, `The answer is <b>${answer < 0 ? "−1" : answer}</b>.`], { ...end, lines: answer < 0 ? [13] : [12] });
    push(3, ["Chi phí", "Cost"], ["Mỗi lần trượt chỉ dùng lại những chữ đã khớp trước đó, nên tổng cộng <b>O(n + m)</b>. Bảng lps tốn <b>O(m)</b> bộ nhớ.", "Every slide uses up letters matched earlier, so the total is <b>O(n + m)</b>. The lps table takes <b>O(m)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi thất bại, đừng vứt hết: hãy hỏi <b>phần đã khớp còn dùng được bao nhiêu</b>. Đây là thuật toán KMP.", "When a match fails, do not throw it all away: ask <b>how much of it still counts</b>. This is the KMP algorithm."], end);
    return { hay, needle, lps, answer, steps };
  },

  draw(st, g, { hay, needle, lps }) {
    const { W } = g, n = hay.length, m = needle.length, wide = Math.max(n, st.at + m), span = Math.max(n, m), pitch = Math.min(64, (W - 6) / span), c = Math.min(50, pitch - 4), y = 74, low = y + c + 26, X = (k) => W / 2 + (k - (span - 1) / 2) * pitch;
    [...hay].forEach((ch, k) => {
      const on = st.k && k >= st.at && k < st.at + st.k, now = st.i === k, miss = now && (st.miss || st.jump !== undefined);
      g.box("h" + k, X(k), y, c, c, { t: ch, size: c * .5, c: miss ? "red" : on ? "g2" : now ? "g0" : "line", fill: on || miss ? "tint" : "pane", on: now || st.found && on, dim: st.end && .6 });
      g.text("n" + k, X(k), y - c / 2 - 12, String(k), { size: Math.min(14, pitch * .42), c: now ? "ink" : "soft", bold: now });
    });
    [...needle].forEach((ch, k) => {
      if (st.at + k >= wide || X(st.at + k) + c / 2 > W) return;
      const on = k < (st.k || 0), head = st.border && k < st.border[1], tail = st.border && k > st.border[0] - st.border[1] && k <= st.border[0];
      g.box("p" + k, X(st.at + k), low, c, c, { t: ch, size: c * .5, c: head && tail ? "g3" : head ? "g0" : tail ? "g1" : on ? "g2" : "line", fill: on || head || tail ? "tint" : "pane", on: st.found || head || tail, dim: st.end && .6 });
      if (st.table) g.text("l" + k, X(st.at + k), low + c / 2 + 18, String(lps[k]), { size: Math.min(17, pitch * .45), c: st.jump === k ? "red" : "g3", bold: true });
    });
    if (st.table) g.text("lt", W / 2, low + c / 2 + 44, ["số tím: bảng lps", "purple numbers: the lps table"], { size: 14, c: "g3" });
    if (st.all) for (let a = 0; a + m <= n; a++) g.line("s" + a, X(a) - c / 2, low + c / 2 + 12 + a * 5, X(a + m - 1) + c / 2, low + c / 2 + 12 + a * 5, { c: a ? "soft" : "red", w: 2 });
    g.text("floor", 0, low + c / 2 + 48, "");
  },
};
