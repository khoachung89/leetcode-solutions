const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 680, Valid Palindrome II. Two pointers close in, and the first mismatch leaves only two letters worth deleting. Viewers play, pause, step or scrub, switch language, change speed and try random words. It reads like a two pointer visualizer.",
  limit: 60,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["abcdcbea"] },
    no: { name: ["Không cứu được", "Beyond saving"], input: ["abcxydba"] },
    fine: { name: ["Đã đối xứng", "Already a palindrome"], input: ["abccba"] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n), half = Array.from({ length: 2 + f(3) }, () => "abcd"[f(4)]), s = [...half, ...(f(2) ? ["x"] : []), ...[...half].reverse()]; for (let k = 1 + f(2); k--;) s.splice(f(s.length + 1), 0, "abcd"[f(4)]); return [s.join("")]; },
  code: [
    "def is_pal(i, j):",
    "    while i < j:",
    "        if s[i] != s[j]: return False",
    "        i += 1; j -= 1",
    "    return True",
    "i, j = 0, len(s) - 1",
    "while i < j:",
    "    if s[i] != s[j]:",
    "        return is_pal(i + 1, j) or is_pal(i, j - 1)",
    "    i += 1; j -= 1",
    "return True",
  ],

  record([s]) {
    const n = s.length, steps = [], flip = (t) => t === [...t].reverse().join("");
    // Reference answer: really delete each letter in turn.
    const spots = [...s].map((_, k) => k).filter((k) => flip(s.slice(0, k) + s.slice(k + 1))), plain = flip(s) || spots.length > 0;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, ok: 0, ...extra });

    push(0, ["Bỏ nhiều nhất một chữ để thành đối xứng?", "A palindrome after at most one deletion?"], ["Đối xứng là <b>đọc xuôi, đọc ngược như nhau</b>. Được xóa 1 chữ, hoặc không xóa chữ nào.", "A palindrome <b>reads the same both ways</b>. One letter may be deleted, or none."]);
    push(0, plain ? ["Ở đây là được", "Here the answer is yes"] : ["Ở đây là không", "Here the answer is no"], flip(s) ? ["Nó đã đối xứng sẵn.", "It already is one."] : plain ? [`Bỏ chữ <b>${s[spots[0]]}</b> ở vị trí ${spots[0]}.`, `Delete the <b>${s[spots[0]]}</b> at place ${spots[0]}.`] : ["Bỏ chữ nào cũng vẫn lệch.", "Whichever letter goes, a mismatch remains."], { skip: !flip(s) && plain ? spots[0] : undefined });
    push(1, ["Thử xóa từng chữ rồi kiểm tra?", "Delete each letter in turn and check?"], [`${n} cách xóa, mỗi cách đọc lại cả chuỗi: <b>O(n²)</b>.`, `${n} deletion${n === 1 ? "" : "s"}, each needing a full reading: <b>O(n²)</b>.`]);
    push(1, ["Chỗ lệch đầu tiên chỉ ra thủ phạm", "The first mismatch names the suspects"], ["Đi từ hai đầu vào. Khi gặp cặp lệch, <b>một trong hai chữ đó phải bị xóa</b>. Chỉ có hai cách để thử.", "Close in from both ends. At a mismatch, <b>one of those two letters must go</b>. That leaves just two things to try."]);

    let i = 0, j = n - 1, answer = true, skip, line = 10;
    push(2, ["Hai con trỏ ở hai đầu", "Pointers at both ends"], [`i = 0, j = ${j}.`, `i = 0, j = ${j}.`], { i, j, lines: [5] });
    while (i < j) {
      if (s[i] === s[j]) { push(2, [`${s[i]} = ${s[j]}`, `${s[i]} = ${s[j]}`], ["Khớp. Cả hai tiến vào.", "They match. Both move in."], { i, j, hit: true, ok: i + 1, lines: [6, 7, 9] }); i++; j--; continue; }
      push(2, [`${s[i]} ≠ ${s[j]}`, `${s[i]} ≠ ${s[j]}`], ["Lệch! Phải bỏ chữ bên trái hoặc chữ bên phải.", "A mismatch! Either the left letter or the right one must go."], { i, j, miss: true, ok: i, lines: [6, 7, 8] });
      answer = false; line = 8;
      for (const [gone, a0, b0, vi, en] of [[i, i + 1, j, "trái", "left"], [j, i, j - 1, "phải", "right"]]) {
        let a = a0, b = b0;
        while (a < b && s[a] === s[b]) { a++; b--; }
        const good = a >= b;
        push(2, [`Thử bỏ ${s[gone]} bên ${vi}`, `Try without the ${en} ${s[gone]}`], good ? ["Phần còn lại <b>khớp hết</b>.", "Everything left <b>matches</b>."] : [`Vẫn lệch: ${s[a]} ≠ ${s[b]}.`, `Still a mismatch: ${s[a]} ≠ ${s[b]}.`], { skip: gone, ok: i, range: [a0, b0], bad: good ? undefined : [a, b], good, lines: good ? [8, 0, 1, 4] : [8, 0, 1, 2] });
        if (good) { answer = true; skip = gone; break; }
      }
      break;
    }
    if (answer !== plain) throw new Error("recorded run differs from deleting each letter");

    const end = { skip, win: answer, lost: !answer };
    push(3, ["Xong", "Done"], [`Trả về <b>${answer}</b>.`, `Return <b>${answer}</b>.`], { ...end, lines: [line] });
    push(3, ["Chi phí", "Cost"], ["Mỗi chữ được nhìn nhiều nhất ba lần: thời gian <b>O(n)</b>, bộ nhớ <b>O(1)</b>.", "Each letter is looked at three times at most: <b>O(n)</b> time, <b>O(1)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Phải thử <b>cả hai phía</b>. Chỉ đoán một phía là lỗi hay gặp nhất của bài này.", "Try <b>both sides</b>. Guessing just one is the most common mistake here."], end);
    return { s, answer, steps };
  },

  draw(st, g, { s }) {
    const { W } = g, n = s.length, cols = Math.min(n, W < 500 ? 12 : 24), p = Math.min(58, (W - 12) / Math.max(cols, 5)), c = p - Math.min(6, p * .12), rh = c + 58, X = (k) => W / 2 + (k % cols - (cols - 1) / 2) * p, Y = (k) => 44 + Math.floor(k / cols) * rh, [r0, r1] = st.range ?? [0, -1];
    [...s].forEach((ch, k) => {
      const now = k === st.i || k === st.j, gone = st.skip === k, bad = st.bad?.includes(k) || now && st.miss, paired = k < st.ok || k >= n - st.ok, inRange = k >= r0 && k <= r1, good = st.win || paired || now && st.hit || inRange && st.good;
      g.box("c" + k, X(k), Y(k) - (gone ? 8 : 0), c, c, { t: ch, size: c * .52, c: gone || bad ? "red" : good ? "g2" : "g0", fill: gone ? "none" : good || bad ? "tint" : "pane", dash: gone, on: now || st.bad?.includes(k), dim: gone && .5 });
      if (gone) g.text("x" + k, X(k), Y(k) + c / 2 + 12, "✗", { size: 18, bold: true, c: "red" });
    });
    if (st.i !== undefined) [["i", st.i, "g0"], ["j", st.j, "g1"]].forEach(([t, k, col]) => g.tag(t, X(k), Y(k) + c / 2 + 4, Y(k) + c / 2 + 24, t, col));
    g.text("floor", 0, Y(n - 1) + c / 2 + 40, "");
  },
};
