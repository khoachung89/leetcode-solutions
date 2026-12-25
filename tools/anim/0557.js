const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 557, Reverse Words in a String III. Every space closes a word, which is then reversed in place with two pointers. Viewers play, pause, step or scrub, switch language, change speed and try random sentences. It reads like an in-place reversal visualizer.",
  limit: 60,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["Let's take it"] },
    two: { name: ["Hai từ", "Two words"], input: ["Mr Ding"] },
    mirror: { name: ["Từ đối xứng", "A palindrome word"], input: ["level 123"] },
  },
  random() { const f = () => Array.from({ length: 1 + Math.floor(Math.random() * 5) }, () => "abcdefghijkl"[Math.floor(Math.random() * 12)]).join(""); return [Array.from({ length: 2 + Math.floor(Math.random() * 2) }, f).join(" ")]; },
  code: [
    "chars, start = list(s), 0",
    "for i in range(len(chars) + 1):",
    "    if i == len(chars) or chars[i] == \" \":",
    "        lo, hi = start, i - 1",
    "        while lo < hi:",
    "            chars[lo], chars[hi] = chars[hi], chars[lo]",
    "            lo += 1; hi -= 1",
    "        start = i + 1",
    "return \"\".join(chars)",
  ],

  record([s]) {
    const n = s.length, plain = s.split(" ").map((w) => [...w].reverse().join("")).join(" "), steps = [], at = [...s].map((_, i) => i), words = s.split(" ").length, long = n > 18;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, at: [...at], ...extra }), read = (a, b) => at.slice(a, b).map((i) => s[i]).join("");

    push(0, ["Đảo ngược từng từ", "Reverse each word"], ["Các từ <b>giữ nguyên chỗ</b>, chỉ có chữ trong mỗi từ bị đảo. Giữa hai từ có đúng một khoảng trắng.", "Words <b>keep their places</b>; only the letters inside each are reversed. Exactly one space separates two words."]);
    push(0, ["Kết quả mong muốn", "What we want"], [`<b>${plain}</b>`, `<b>${plain}</b>`], { bands: true });
    push(1, ["Cắt thành mảng, đảo, rồi nối lại?", "Split, reverse and join?"], ["Đúng và ngắn gọn, nhưng tạo ra nhiều chuỗi con. Có thể làm <b>ngay tại chỗ</b>.", "Right and short, but it creates many small strings. It can be done <b>in place</b>."]);
    push(1, ["Khoảng trắng báo hiệu hết từ", "A space tells that a word has ended"], ["Đi từ trái sang. Gặp khoảng trắng, hay <b>hết chuỗi</b>, thì đảo đoạn vừa đi qua bằng hai con trỏ.", "Walk from the left. At a space, or <b>at the end</b>, reverse the stretch just passed with two pointers."]);

    push(2, ["start = 0", "start = 0"], ["Từ đầu tiên bắt đầu ở vị trí 0.", "The first word starts at place 0."], { start: 0, lines: [0] });
    let start = 0;
    for (let i = 0; i <= n; i++) {
      if (i < n && s[i] !== " ") continue;
      const before = read(start, i);
      push(2, i < n ? [`Khoảng trắng ở ${i}: hết từ ${before}`, `Space at ${i}: end of ${before}`] : [`Hết chuỗi: từ cuối là ${before}`, `End of text: the last word is ${before}`], [i - start > 1 ? `Đặt lo ở ${start}, hi ở ${i - 1}.` : "Chỉ có một chữ, không cần đổi.", i - start > 1 ? `Put lo at ${start}, hi at ${i - 1}.` : "Just one letter, nothing to swap."], { start, end: i, lo: start, hi: i - 1, lines: [1, 2, 3] });
      let lo = start, hi = i - 1;
      if (long) { const cut = at.slice(start, i).reverse(); at.splice(start, cut.length, ...cut); if (hi > lo) push(2, [`${before} thành ${read(start, i)}`, `${before} becomes ${read(start, i)}`], ["Đổi từng cặp từ hai đầu vào giữa.", "Swap pairs from both ends inwards."], { start, end: i, lines: [4, 5, 6] }); }
      else while (lo < hi) {
        [at[lo], at[hi]] = [at[hi], at[lo]];
        push(2, [`Đổi ${s[at[hi]]} và ${s[at[lo]]}`, `Swap ${s[at[hi]]} and ${s[at[lo]]}`], hi - lo <= 2 ? [`Hai con trỏ gặp nhau: từ này thành <b>${read(start, i)}</b>.`, `The pointers meet: the word is now <b>${read(start, i)}</b>.`] : ["Tiến vào giữa.", "Move inwards."], { start, end: i, lo, hi, swap: true, lines: [4, 5, 6] });
        lo++; hi--;
      }
      start = i + 1;
    }
    const answer = read(0, n);
    if (answer !== plain) throw new Error("recorded run differs from splitting");

    push(3, ["Xong", "Done"], [`Trả về <b>${answer}</b>.`, `Return <b>${answer}</b>.`], { bands: true, lines: [8] });
    push(3, ["Chi phí", "Cost"], ["Mỗi chữ đổi chỗ nhiều nhất một lần: thời gian <b>O(n)</b>. Python cần mảng ký tự <b>O(n)</b>; nếu sửa được chuỗi thì chỉ <b>O(1)</b>.", "Each letter is swapped at most once: <b>O(n)</b> time. Python needs an <b>O(n)</b> list; with mutable strings it is <b>O(1)</b>."], { bands: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Cho vòng lặp chạy <b>thêm một bước</b> qua cuối chuỗi, nếu không sẽ <b>quên từ cuối cùng</b>.", "Let the loop run <b>one step past</b> the end, or <b>the last word is forgotten</b>."], { bands: true });
    return { s, words, answer, steps };
  },

  draw(st, g, { s }) {
    const { W } = g, n = s.length, tones = ["g0", "g1", "g2", "g3", "g4"], cols = W < 500 ? Math.min(n, 14) : Math.min(n, 28), p = Math.min(54, (W - 10) / Math.max(cols, 4)), c = p - Math.min(5, p * .12), rows = Math.ceil(n / cols), rh = c + 56, X = (k) => W / 2 + (k % cols - (cols - 1) / 2) * p, Y = (k) => 52 + Math.floor(k / cols) * rh;
    let w = 0;
    const word = [...s].map((ch) => ch === " " ? (w++, -1) : w);
    st.at.forEach((i, q) => { if (s[i] === " ") { g.box("c" + i, X(q), Y(q), c, c, { t: "", c: st.end === q ? "red" : "line", fill: "none", dash: true, on: st.end === q }); return; } const now = st.lo === q || st.hi === q, inWord = st.end !== undefined && q >= st.start && q < st.end; g.box("c" + i, X(q), Y(q), c, c, { t: s[i], size: c * .54, c: tones[word[i] % 5], fill: inWord || st.bands ? "tint" : "pane", on: now, dim: st.end < q && .5 }); });
    if (st.lo !== undefined && st.lo < st.hi) {
      [["lo", st.lo, "g0"], ["hi", st.hi, "g1"]].forEach(([name, k, col]) => g.tag(name, X(k), Y(k) + c / 2 + 4, Y(k) + c / 2 + 24, name, col));
      if (st.swap && Math.floor(st.lo / cols) === Math.floor(st.hi / cols)) g.line("sw", X(st.lo), Y(st.lo) - c / 2 - 5, X(st.hi), Y(st.hi) - c / 2 - 5, { bend: Math.min(24, 8 + (st.hi - st.lo) * 5), c: "g2", w: 3 });
    }
    g.text("floor", 0, 52 + (rows - 1) * rh + c / 2 + 38, "");
  },
};
