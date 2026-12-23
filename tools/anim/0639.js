const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 639, Decode Ways II. For each position it lists the letters that one character or two characters can stand for, stars included, and arrows multiply and add the earlier counts. Viewers play, pause, step or scrub, switch language, change speed and try random strings. It reads like a dynamic programming visualizer.",
  limit: 60,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["2*1*"] },
    zero: { name: ["Có số 0", "With a zero"], input: ["*10*"] },
    none: { name: ["Không giải mã được", "No decoding"], input: ["1*300"] },
  },
  random() {
    const pick = (x) => x[Math.floor(Math.random() * x.length)];
    return [Array.from({ length: 3 + Math.floor(Math.random() * 3) }, () => pick("***1122370")).join("")];
  },
  code: [
    ["# one(c): số cách đọc riêng ký tự c", "# one(c): ways to read c alone"],
    ["# two(a, b): số cách đọc cặp ab thành 10..26", "# two(a, b): ways to read the pair ab as 10..26"],
    "prev2, prev1 = 1, one(s[0])",
    "for i in range(1, len(s)):",
    "    cur = one(s[i]) * prev1",
    "    cur += two(s[i-1], s[i]) * prev2",
    "    cur %= 10**9 + 7",
    "    prev2, prev1 = prev1, cur",
    "return prev1",
  ],

  record([s]) {
    const MOD = 1000000007, n = s.length, steps = [], L = (v) => String.fromCharCode(64 + v), P = (v, a, b) => `${v} ${v === 1 ? a : b}`;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });
    const digits = (c) => c === "*" ? [1, 2, 3, 4, 5, 6, 7, 8, 9] : [+c];
    const one = (c) => digits(c).filter((v) => v > 0), two = (a, b) => digits(a).flatMap((x) => digits(b).map((y) => x * 10 + y)).filter((v) => v >= 10 && v <= 26);
    const f = [1], solve = [], say = (title, text, extra = {}) => solve.push([title, text, { f: [...f], ...extra }]);
    const list = (r) => r.length > 3 ? `${r[0]}, ${r[1]}, … ${r[r.length - 1]}` : r.join(", ");

    for (let i = 0; i < n; i++) {
      const c = s[i], A = one(c), m = A.length;
      const t1 = m === 9 ? [`Dấu * đọc riêng là 1 đến 9: <b>9</b> chữ, từ A đến I.`, `A * alone can be 1 to 9: <b>9</b> letters, A to I.`] : m ? [`${c} đọc riêng là chữ ${L(A[0])}: <b>1</b> cách.`, `${c} alone is the letter ${L(A[0])}: <b>1</b> way.`] : ["Số 0 đứng riêng không phải chữ nào: <b>0</b> cách.", "A 0 alone is no letter at all: <b>0</b> ways."];
      if (i === 0) {
        f[1] = m;
        say([`Ký tự đầu: ${c}`, `First character: ${c}`], [`${t1[0]} Đoạn rỗng tính là 1 cách, nên f(1) = ${m} × 1 = <b>${m}</b>.`, `${t1[1]} The empty text counts as 1 way, so f(1) = ${m} × 1 = <b>${m}</b>.`], { i, one: m, read: A, new: true, lines: [0, 2] });
        continue;
      }
      const a = s[i - 1], B = two(a, c), w = B.length;
      say([`${c} đứng riêng: ${m} cách đọc`, `${c} alone: ${P(m, "reading", "readings")}`], [`${t1[0]} Phần trước nó có f(${i}) = ${f[i]} cách, nên được ${m} × ${f[i]}.`, `${t1[1]} The text before it has f(${i}) = ${P(f[i], "way", "ways")}, which gives ${m} × ${f[i]}.`], { i, one: m, read: A, lines: [3, 4] });
      say([`Cặp ${a}${c}: ${w} cách đọc`, `Pair ${a}${c}: ${P(w, "reading", "readings")}`], [w ? `Cặp này có thể là ${list(B)}. Phần trước cặp có f(${i - 1}) = ${f[i - 1]} cách, nên được ${w} × ${f[i - 1]}.` : `Cặp này không tạo được số nào từ 10 đến 26, nên <b>không thêm</b> cách nào.`, w ? `The pair can be ${list(B)}. The text before the pair has f(${i - 1}) = ${P(f[i - 1], "way", "ways")}, which gives ${w} × ${f[i - 1]}.` : `The pair makes no number from 10 to 26, so it <b>adds nothing</b>.`], { i, one: m, two: w, read: B, pair: true, lines: [1, 5] });
      const sum = m * f[i] + w * f[i - 1], v = sum % MOD;
      f[i + 1] = v;
      say([`f(${i + 1}) = ${v}`, `f(${i + 1}) = ${v}`], [`Hai trường hợp không trùng nhau: ký tự cuối hoặc đứng riêng, hoặc đi theo cặp. Nên <b>cộng lại</b>.${sum !== v ? " Rồi lấy dư cho 10⁹ + 7." : ""}`, `The two cases never overlap: the last character stands alone or belongs to a pair. So <b>add them</b>.${sum !== v ? " Then take the remainder modulo 10⁹ + 7." : ""}`], { i, one: m, two: w, new: true, sum: `${m} × ${f[i]} + ${w} × ${f[i - 1]} = ${v}${sum !== v ? " (mod)" : ""}`, lines: [6, 7] });
    }
    const answer = f[n], stars = [...s].filter((c) => c === "*").length;

    push(0, ["Có bao nhiêu cách giải mã?", "How many ways to decode?"], [`A là 1, B là 2, …, Z là 26. Chuỗi <b>${n > 24 ? s.slice(0, 22) + "…" : s}</b> có thể đọc thành bao nhiêu dãy chữ khác nhau?`, `A is 1, B is 2, …, Z is 26. In how many ways can <b>${n > 24 ? s.slice(0, 22) + "…" : s}</b> be read as letters?`]);
    push(0, ["Dấu * là một chữ số từ 1 đến 9", "A * is any digit from 1 to 9"], [stars ? `Chuỗi này có ${stars} dấu *. Mỗi dấu có 9 giá trị, <b>không bao giờ là 0</b>. Kết quả lấy dư cho 10⁹ + 7.` : "Chuỗi này không có dấu * nào. Dấu * thay cho một chữ số, <b>không bao giờ là 0</b>. Kết quả lấy dư cho 10⁹ + 7.", stars ? `This string has ${P(stars, "star", "stars")}. Each has 9 values and is <b>never 0</b>. The result is taken modulo 10⁹ + 7.` : "This string has no star. A star stands for one digit, <b>never 0</b>. The result is taken modulo 10⁹ + 7."], { star: true, read: [1, 2, 3, 4, 5, 6, 7, 8, 9] });
    push(1, ["Thay từng dấu * bằng 9 số?", "Replace each * by 9 digits?"], [`Ở đây phải giải mã 9${stars > 1 ? `^${stars}` : ""} = <b>${stars < 10 ? (stars ? 9 ** stars : 1) : "rất nhiều"}</b> chuỗi khác nhau. Đề cho tới 100 000 ký tự: <b>không thể</b>.`, `Here that means decoding 9${stars > 1 ? `^${stars}` : ""} = <b>${stars < 10 ? (stars ? 9 ** stars : 1) : "far too many"}</b> strings. A string can have 100 000 characters: <b>hopeless</b>.`], { star: true });
    if (!stars) { const x = steps[steps.length - 1]; x.text = ["Chuỗi này không có dấu * nên chỉ có 1 chuỗi, nhưng với 10 dấu * đã là 9^10, hơn <b>3 tỷ</b> chuỗi. Đề cho tới 100 000 ký tự.", "This one has no star, so there is just 1 string. But 10 stars already make 9^10, over <b>3 billion</b> strings, and there can be 100 000 characters."]; }
    push(1, ["Cặp ** có 9 × 9 = 81 cách?", "Does ** have 9 × 9 = 81 ways?"], ["Không. Chỉ số từ 10 đến 26 mới là chữ. Và vì * không thể là 0 nên <b>10 và 20 cũng bị loại</b>. Còn đúng <b>15</b> cách.", "No. Only 10 to 26 are letters. And since * is never 0, <b>10 and 20 are out too</b>. Exactly <b>15</b> ways remain."], { s: "**", all: true, read: [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26] });
    push(2, ["Nhìn vào chữ cái cuối cùng", "Look at the last letter"], ["Nó dùng <b>một</b> ký tự hoặc <b>hai</b> ký tự. Gọi f(i) là số cách đọc i ký tự đầu, thì f(i) = one × f(i−1) + two × f(i−2).", "It uses <b>one</b> character or <b>two</b>. Let f(i) be the number of ways to read the first i characters. Then f(i) = one × f(i−1) + two × f(i−2)."], { f: [], formula: true, lines: [0, 1] });
    push(2, ["Đếm cách đọc, đừng liệt kê chuỗi", "Count readings, do not list strings"], ["Các lựa chọn độc lập nên <b>nhân</b> số cách với nhau: mỗi cách đọc phần đầu ghép được với mọi cách đọc chữ cuối.", "The choices are independent, so <b>multiply</b>: every reading of the first part goes with every reading of the last letter."], { f: [1], lines: [2] });
    for (const [a, b, c] of solve) push(2, a, b, c);
    const end = { f: [...f], final: true };
    push(3, [`Kết quả: ${answer}`, `Result: ${answer}`], answer ? [`Có <b>${answer}</b> cách đọc cả chuỗi${n > 10 ? " (đã lấy dư)" : ""}.`, `The whole string can be read in <b>${answer}</b> way${answer === 1 ? "" : "s"}${n > 10 ? " (after the modulo)" : ""}.`] : ["Có chỗ không đọc được thành chữ nào, nên cả chuỗi có <b>0</b> cách.", "Some part cannot be read as any letter, so the whole string has <b>0</b> ways."], { ...end, lines: [8] });
    push(3, ["Chi phí", "Cost"], ["Mỗi ký tự chỉ tốn vài phép tính: <b>O(n)</b>. Chỉ cần nhớ hai giá trị f gần nhất: bộ nhớ <b>O(1)</b>.", "Each character takes a few operations: <b>O(n)</b>. Only the last two values of f are kept: <b>O(1)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Ký tự đại diện không làm đổi công thức, nó chỉ đổi <b>hệ số</b>: thay vì 0 hoặc 1 cách, giờ là một con số đếm trước được.", "Wildcards do not change the recurrence, only its <b>factors</b>: instead of 0 or 1 way there is now a number we can count in advance."], end);
    return { s, n, answer, steps };
  },

  draw(st, g, { s, n }) {
    const { W } = g, phone = W < 560, S = st.s || s, len = S.length, cols = len + 1, cw = Math.min(84, (W - (phone ? 30 : 70)) / cols), c = Math.min(50, cw - 6), x0 = (W - cw * cols) / 2 + (phone ? 13 : 20), X = (k) => x0 + (k + .5) * cw, y1 = 36, y2 = y1 + c / 2 + 74 + 17;
    g.text("ls", st.f ? X(0) - c / 2 - 6 : X(1) - c / 2 - 14, y1, "s", { a: "end", size: 19, bold: true, c: "ink" });
    [...S].forEach((ch, i) => {
      const cur = st.i === i, inPair = st.pair && (cur || st.i === i + 1), sum = st.sum && cur, star = st.star && ch === "*" || st.all, form = st.formula && i === n - 1;
      g.box("s" + i, X(i + 1), y1, c, c, { t: ch, size: c * .5, c: inPair ? "g1" : cur && !sum ? "g0" : sum || form ? "red" : star ? "g3" : "line", on: cur || inPair || form, fill: cur || inPair || star || form ? "tint" : "pane" });
    });
    if (st.f) {
      g.text("lf", X(0) - c / 2 - 6, y2, "f", { a: "end", size: 18, bold: true, c: "ink" });
      for (let k = 0; k <= n; k++) {
        const v = st.f[k], cur = st.i === k - 1 && (st.new || st.i !== undefined), last = st.final && k === n, form = st.formula && k === n;
        g.box("f" + k, X(k), y2, c, 34, { t: v ?? "", size: Math.min(18, c * 1.55 / String(v ?? "").length), c: cur || last || form ? "red" : "line", on: cur || last || form, fill: (cur && st.new) || last || form ? "tint" : "pane", r: 12 });
      }
      g.box("s-", X(0), y1, c, c, { t: ["rỗng", "empty"], size: 13, dash: true, ink: "soft" });
      const i = st.formula ? n - 1 : st.i;
      if (i !== undefined && (st.one !== undefined || st.formula)) {
        g.line("a1", X(i) + 4, y2 - 20, X(i + 1) - 4, y2 - 20, { bend: 16, arrow: true, c: "g0", w: 3 });
        g.text("a1t", (X(i) + X(i + 1)) / 2, y2 - 48, st.formula ? "× one" : `× ${st.one}`, { c: "g0", bold: true, size: 16 });
      }
      if (i > 0 && (st.two !== undefined || st.formula)) {
        g.line("a2", X(i - 1), y2 + 20, X(i + 1), y2 + 20, { bend: -20, arrow: true, c: "g1", w: 3 });
        g.text("a2t", X(i), y2 + 54, st.formula ? "× two" : `× ${st.two}`, { c: "g1", bold: true, size: 16 });
      }
    }
    // What the current character or pair can stand for: number and letter.
    const y3 = y2 + 92, per = 9, pw = Math.min(phone ? 38 : 62, W / 9), col = st.pair ? "g1" : st.star || st.all ? "g3" : "g0";
    if (st.read) {
      const top = st.f ? y3 : y2 - 20, x1 = W / 2 - pw * per / 2, short = st.read.length < 9, off = short && !st.all ? (per - st.read.length) / 2 : 0;
      if (!st.read.length) g.text("no", W / 2, top + 14, ["không đọc được thành chữ nào", "stands for no letter"], { size: 16, c: "red", bold: true });
      st.read.forEach((v, k) => {
        const row = v < 10 || short ? 0 : Math.floor(v / 10) - 1, at = short ? k + off : v < 10 ? v - 1 : v % 10 - (st.all ? 0 : 1), bad = st.all && v % 10 === 0;
        const wide = st.all ? W / 10 > pw ? pw : W / 10 - 1 : pw, left = st.all ? W / 2 - wide * 5 : x1;
        g.box("r" + v, left + (at + .5) * wide, top + 12 + row * 40, wide - 4, 34, { t: `${v} ${String.fromCharCode(64 + v)}`, size: phone ? 13 : 16, c: bad ? "red" : col, fill: "tint", dash: bad, dim: bad ? .6 : 0 });
        if (bad) g.line("bad" + v, left + at * wide + 4, top + 26 + row * 40, left + (at + 1) * wide - 4, top - 2 + row * 40, { c: "red", layer: 2 });
      });
    }
    if (st.sum) g.text("sum", W / 2, y3 + 18, st.sum, { size: phone ? 18 : 22, bold: true, c: "red" });
    g.text("floor", 0, y3 + 66, "");
  },
};
