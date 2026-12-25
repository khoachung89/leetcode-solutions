const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 9, Palindrome Number. Digits are peeled off the right end and stacked in reverse until the two halves meet. Viewers play, pause, step or scrub, switch language, change speed and try random numbers. It reads like a math algorithm visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [12321] },
    even: { name: ["Số chữ số chẵn", "An even count"], input: [482284] },
    bad: { name: ["Không đối xứng", "Not a palindrome"], input: [1231] },
    minus: { name: ["Số âm", "A negative"], input: [-121] },
  },
  random() {
    const half = String(1 + Math.floor(Math.random() * 998)), back = [...half].reverse().join("");
    const x = Number(half + (Math.random() < .5 ? back : back.slice(1)));
    return [Math.random() < .3 ? x + 10 : x];
  },
  code: [
    "if x < 0 or (x % 10 == 0 and x != 0):",
    "    return False",
    "reversed_half = 0",
    "while x > reversed_half:",
    "    reversed_half = reversed_half * 10 + x % 10",
    "    x //= 10",
    "return x == reversed_half or x == reversed_half // 10",
  ],

  record([input]) {
    // left: how many digits x still has. rev: positions of the digits moved over, in the order they were taken.
    const text = String(Math.abs(input)), n = text.length, neg = input < 0, shown = String(input).replace("-", "−"), steps = [], rev = [];
    let left = n;
    const push = (part, title, words, extra = {}) => steps.push({ part, title, text: words, left, rev: [...rev], ...extra });
    const plain = !neg && text === [...text].reverse().join("");

    push(0, [`${shown} đọc ngược có giống không?`, `Is ${shown} the same backwards?`], ["Một số <b>đối xứng</b> khi đọc từ trái sang phải và từ phải sang trái đều ra như nhau.", "A number is a <b>palindrome</b> when it reads the same from left to right and from right to left."]);
    push(0, plain ? ["Ở đây là có", "Here it is"] : ["Ở đây là không", "Here it is not"], [`Đọc ngược lại thành <b>${[...text].reverse().join("")}${neg ? "−" : ""}</b>.`, `Backwards it reads <b>${[...text].reverse().join("")}${neg ? "−" : ""}</b>.`], { arcs: true });
    push(1, ["Đổi sang chuỗi rồi đảo?", "Turn it into text and reverse?"], ["Làm được, nhưng tốn thêm bộ nhớ cho chuỗi. Đề thách thức: <b>không dùng chuỗi</b>.", "That works, but needs extra memory for the text. The challenge: <b>do it without a string</b>."]);
    push(1, ["Đảo cả con số?", "Reverse the whole number?"], ["Số đảo có thể <b>vượt quá 32 bit</b>, ví dụ 2147483647 đảo lại thành 7463847412. Nhiều ngôn ngữ sẽ bị tràn số.", "The reversed number may <b>not fit in 32 bits</b>: 2147483647 becomes 7463847412. In many languages it overflows."]);
    push(1, ["Chỉ cần đảo một nửa", "Reversing half is enough"], ["Nếu đối xứng thì <b>nửa sau đảo lại</b> phải giống <b>nửa trước</b>. Nửa số thì không bao giờ tràn.", "In a palindrome the <b>second half reversed</b> equals the <b>first half</b>. And half a number never overflows."], { arcs: true });

    let x = input, r = 0, answer;
    const chips = () => [{ c: "g0", t: `x <strong>${String(x).replace("-", "−")}</strong>` }, { c: "g1", t: `reversed_half <strong>${r}</strong>` }];
    if (neg || x % 10 === 0 && x !== 0) {
      answer = false;
      push(2, neg ? ["Số âm: loại ngay", "Negative: rejected at once"] : ["Tận cùng là 0: loại ngay", "Ends in 0: rejected at once"], neg ? ["Dấu trừ chỉ có ở đầu, đọc ngược thì nó nằm ở cuối. <b>Không bao giờ đối xứng.</b>", "The minus sign is only at the front, so backwards it lands at the end. <b>Never a palindrome.</b>"] : ["Đọc ngược thì số 0 phải đứng đầu, mà không số nào bắt đầu bằng 0. <b>Không đối xứng.</b>", "Backwards the 0 would come first, and no number starts with 0. <b>Not a palindrome.</b>"], { bad: true, lines: [0, 1] });
    } else {
      push(2, ["Hai trường hợp loại nhanh", "Two quick rejections"], ["Số âm, và số tận cùng bằng 0, thì chắc chắn không đối xứng. Số này <b>qua được cả hai</b>.", "Negatives, and numbers ending in 0, can never be palindromes. This one <b>passes both checks</b>."], { calc: chips(), lines: [0, 2] });
      while (x > r) {
        const d = x % 10;
        r = r * 10 + d;
        x = Math.floor(x / 10);
        rev.push(--left);
        push(2, [`Lấy chữ số cuối: ${d}`, `Take the last digit: ${d}`], x > r ? [`Gắn ${d} vào nửa đảo. x còn <b>${x}</b>, vẫn lớn hơn <b>${r}</b>, nên lấy tiếp.`, `Add ${d} to the reversed half. x is now <b>${x}</b>, still above <b>${r}</b>, so go on.`] : [`Gắn ${d} vào nửa đảo. x còn <b>${x}</b>, không lớn hơn <b>${r}</b>: <b>đã tới giữa</b>.`, `Add ${d} to the reversed half. x is now <b>${x}</b>, no longer above <b>${r}</b>: <b>we are at the middle</b>.`], { moved: left, calc: chips(), lines: [3, 4, 5] });
      }
      const odd = rev.length > left, half = Math.floor(r / 10);
      answer = x === r || x === half;
      push(2, answer ? ["Hai nửa giống nhau", "The halves agree"] : ["Hai nửa khác nhau", "The halves differ"], odd ? [`Nửa đảo dài hơn một chữ số, đó là <b>chữ số ở giữa</b>. Bỏ nó đi rồi so: ${x} và ${half}.`, `The reversed half is one digit longer: that is <b>the middle digit</b>. Drop it and compare ${x} with ${half}.`] : [`So sánh trực tiếp: <b>${x}</b> và <b>${r}</b>.`, `Compare directly: <b>${x}</b> and <b>${r}</b>.`], { compare: answer ? "same" : "differ", calc: chips(), lines: [6] });
    }
    if (answer !== plain) throw new Error("recorded run differs from reversing the text");

    const end = answer || rev.length ? { compare: answer ? "same" : "differ" } : { bad: true };
    push(3, ["Xong", "Done"], [`Đáp án là <b>${answer}</b>.`, `The answer is <b>${answer}</b>.`], end);
    push(3, ["Chi phí", "Cost"], ["Chỉ xử lý một nửa số chữ số: thời gian <b>O(log x)</b>. Hai con số: bộ nhớ <b>O(1)</b>.", "Only half of the digits are handled: <b>O(log x)</b> time. Two numbers: <b>O(1)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["<b>% 10</b> lấy chữ số cuối, <b>// 10</b> bỏ nó đi, <b>× 10 +</b> gắn nó vào số khác. Ba phép này đủ để xử lý chữ số mà không cần chuỗi.", "<b>% 10</b> reads the last digit, <b>// 10</b> drops it, <b>× 10 +</b> adds it to another number. Those three handle digits without any text."], end);
    return { text, neg, answer, steps };
  },

  draw(st, g, { text, neg }) {
    const { W } = g, digits = [...text], n = digits.length, all = n + (neg ? 1 : 0), pitch = Math.min(70, (W - 8) / Math.max(4, all)), c = Math.min(54, pitch - 5), y = 84, low = y + 104;
    const X = (k) => W / 2 + (k + (neg ? 1 : 0) - (all - 1) / 2) * pitch, start = X(0) - c / 2;
    if (neg) g.box("sign", X(-1), y, c, c, { t: "−", size: c * .5, c: st.bad ? "red" : "line", on: st.bad });
    const pairs = Math.min(st.left, st.rev.length);
    digits.forEach((v, k) => {
      const at = st.rev.indexOf(k), gone = at >= 0, extra = st.compare && gone && at >= st.left, cmp = st.compare && (gone ? at < pairs : k < pairs);
      const fail = cmp && st.compare === "differ" && (gone ? digits[at] !== v : digits[st.rev[k]] !== v), col = fail ? "red" : cmp ? "g2" : st.moved === k ? "red" : gone ? "g1" : st.bad && !neg && k === n - 1 ? "red" : "g0";
      g.box("d" + k, X(gone ? at : k), gone ? low : y, c, c, { t: v, size: c * .5, c: col, fill: "tint", on: cmp || st.moved === k || col === "red", dim: extra && .4 });
      if (gone) g.box("h" + k, X(k), y, c, c, { layer: 0, fill: "none", dash: true });
    });
    if (st.arcs) for (let k = 0; k < Math.floor(n / 2); k++) g.line("a" + k, X(k), y - c / 2 - 6, X(n - 1 - k), y - c / 2 - 6, { bend: Math.min(30, 6 + (n - 1 - 2 * k) * 4), c: digits[k] === digits[n - 1 - k] ? "g2" : "red", w: 3 });
    if (st.rev.length) {
      g.text("lx", start, y + c / 2 + 14, ["x còn lại", "what is left of x"], { a: "start", size: 14, c: "g0" });
      g.text("lr", start, low + c / 2 + 14, ["nửa đã đảo", "reversed half"], { a: "start", size: 14, c: "g1" });
    }
    g.text("floor", 0, low + c / 2 + 18, "");
  },
};
