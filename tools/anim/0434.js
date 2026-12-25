const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 434, Number of Segments in a String. Instead of counting spaces, only the first letter of each word is counted. Viewers play, pause, step or scrub, switch language, change speed and try random strings. It reads like a word counting visualizer.",
  limit: 60,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["Hi, I am  Bo"] },
    messy: { name: ["Thừa khoảng trắng", "Extra spaces"], input: ["  a b   cd "] },
    blank: { name: ["Chỉ có khoảng trắng", "Only spaces"], input: ["    "] },
  },
  random() { return [Array.from({ length: 5 + Math.floor(Math.random() * 10) }, () => Math.random() < .42 ? " " : "abcde,!"[Math.floor(Math.random() * 7)]).join("")]; },
  code: [
    "count = 0",
    "for i, ch in enumerate(s):",
    "    if ch != \" \" and (i == 0 or s[i - 1] == \" \"):",
    "        count += 1",
    "return count",
  ],

  record([s]) {
    const words = s.split(" ").filter(Boolean), plain = words.length, spaces = s.split(" ").length - 1, steps = [], starts = [];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, starts: [...starts], ...extra }), sum = () => [{ c: "g2", t: [`đếm được <strong>${starts.length}</strong>`, `count <strong>${starts.length}</strong>`] }], name = (ch) => `“${ch}”`;

    push(0, ["Có bao nhiêu đoạn chữ?", "How many segments are there?"], ["Một đoạn là các ký tự <b>liền nhau không phải khoảng trắng</b>. Dấu câu cũng là ký tự.", "A segment is a run of <b>characters that are not spaces</b>. Punctuation counts as characters."]);
    push(0, [`Ở đây có ${plain} đoạn`, `Here there ${plain === 1 ? "is" : "are"} ${plain}`], words.length ? [words.map((w) => `<b>${w}</b>`).join(" · "), words.map((w) => `<b>${w}</b>`).join(" · ")] : ["Không có ký tự nào ngoài khoảng trắng.", "There is nothing but spaces, if anything."], { all: true });
    push(1, ["Đếm khoảng trắng rồi cộng 1?", "Count the spaces and add 1?"], [`Ở đây ra ${spaces} + 1 = <b>${spaces + 1}</b>${spaces + 1 === plain ? ", đúng, nhưng chỉ do may mắn" : ", <b>sai</b>"}. Khoảng trắng có thể ở đầu, ở cuối, hay đi liền nhau.`, `Here that gives ${spaces} + 1 = <b>${spaces + 1}</b>${spaces + 1 === plain ? ", right, but only by luck" : ", <b>wrong</b>"}. Spaces may lead, trail or come in a row.`], { gaps: true });
    push(1, ["Đếm chỗ bắt đầu", "Count the starts"], ["Mỗi đoạn có <b>đúng một ký tự đầu</b>: nó không phải khoảng trắng, còn bên trái nó là khoảng trắng hoặc không có gì.", "Each segment has <b>exactly one first character</b>: not a space itself, with a space or nothing on its left."]);

    push(2, ["Bắt đầu với 0", "Start at 0"], [s.length ? "Đi từ trái sang phải, nhìn từng ký tự và hàng xóm bên trái." : "Chuỗi rỗng, không có gì để đếm.", s.length ? "Go left to right, looking at each character and its left neighbour." : "The string is empty, nothing to count."], { calc: sum(), lines: [0] });
    for (let i = 0; i < s.length; i++) {
      if (s[i] === " ") {
        // A run of spaces is one step.
        let e = i;
        while (s[e + 1] === " ") e++;
        push(2, e > i ? [`${e - i + 1} khoảng trắng liền nhau`, `${e - i + 1} spaces in a row`] : ["Khoảng trắng", "A space"], ["Không phải chỗ bắt đầu. Bỏ qua.", "Not a start. Skip."], { i, e, calc: sum(), lines: [1, 2] });
        i = e;
      } else if (!i || s[i - 1] === " ") {
        starts.push(i);
        push(2, [`${name(s[i])} mở đầu một đoạn`, `${name(s[i])} starts a segment`], i ? ["Bên trái là khoảng trắng: <b>đếm thêm 1</b>.", "On its left is a space: <b>count 1 more</b>."] : ["Bên trái không có gì: <b>đếm thêm 1</b>.", "On its left is nothing: <b>count 1 more</b>."], { i, e: i, hit: true, calc: sum(), lines: [1, 2, 3] });
      } else {
        let e = i;
        while (e + 1 < s.length && s[e + 1] !== " ") e++;
        const part = name(s.slice(i, e + 1));
        push(2, [`${part} nằm trong đoạn cũ`, `${part} belongs to the same segment`], ["Bên trái là một ký tự: đoạn này <b>đã được đếm</b>.", "On its left is a character: this segment <b>is already counted</b>."], { i, e, calc: sum(), lines: [1, 2] });
        i = e;
      }
    }
    const answer = starts.length;
    if (answer !== plain) throw new Error("recorded run differs from splitting");

    push(3, ["Xong", "Done"], [`Trả về <b>${answer}</b>.`, `Return <b>${answer}</b>.`], { all: true, lines: [4] });
    push(3, ["Chi phí", "Cost"], ["Một lượt: thời gian <b>O(n)</b>. Không cắt chuỗi thành mảng: bộ nhớ <b>O(1)</b>.", "One pass: <b>O(n)</b> time. No list of pieces is built: <b>O(1)</b> memory."], { all: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Muốn đếm nhóm liền nhau, hãy <b>đếm điểm bắt đầu</b> của nhóm. Thừa khoảng trắng cũng không sao.", "To count runs, <b>count where each run starts</b>. Extra spaces then do no harm."], { all: true });
    return { s, answer, steps };
  },

  draw(st, g, { s }) {
    const { W } = g, n = s.length, cols = Math.min(Math.max(n, 1), W < 500 ? 10 : 20), pitch = Math.min(52, (W - 8) / cols), c = pitch - 5, rh = c + 34, rows = Math.max(1, Math.ceil(n / cols)), X = (k) => W / 2 + (k % cols - (cols - 1) / 2) * pitch, Y = (k) => 46 + Math.floor(k / cols) * rh;
    if (!n) g.text("none", W / 2, 46, ["chuỗi rỗng", "empty string"], { size: 18, c: "soft" });
    [...s].forEach((ch, k) => {
      const blank = ch === " ", now = st.i <= k && k <= st.e, start = st.starts.includes(k), col = now ? st.hit ? "g2" : "red" : st.gaps && blank ? "red" : start ? "g2" : blank ? "line" : st.all ? "g0" : "soft";
      g.box("c" + k, X(k), Y(k), c, c, { t: blank ? "" : ch, size: c * .5, c: col, fill: blank && !st.gaps ? "none" : start || st.gaps && blank || st.all && !blank ? "tint" : "pane", dash: blank, on: now });
      if (start) g.text("n" + k, X(k), Y(k) - c / 2 - 13, String(st.starts.indexOf(k) + 1), { size: 16, bold: true, c: "g2" });
    });
    // The left neighbour decides, so point at it.
    if (st.i > 0 && s[st.i] !== " " && Math.floor(st.i / cols) === Math.floor((st.i - 1) / cols)) g.line("left", X(st.i), Y(st.i) + c / 2 + 3, X(st.i - 1), Y(st.i) + c / 2 + 3, { bend: -12, arrow: true, c: st.hit ? "g2" : "red" });
    g.text("floor", 0, Y(0) + (rows - 1) * rh + c / 2 + 24, "");
  },
};
