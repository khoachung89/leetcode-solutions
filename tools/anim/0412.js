const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 412, Fizz Buzz. Two independent checks each add their word, so multiples of both get FizzBuzz without a case of their own. Viewers play, pause, step or scrub, switch language, change speed and try random sizes. It reads like a beginner's loop visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [15] },
    five: { name: ["Tới 5", "Up to 5"], input: [5] },
    one: { name: ["Chỉ số 1", "Just 1"], input: [1] },
  },
  random() { return [3 + Math.floor(Math.random() * 14)]; },
  code: [
    "result = []",
    "for i in range(1, n + 1):",
    "    word = (\"Fizz\" if i % 3 == 0 else \"\") + (\"Buzz\" if i % 5 == 0 else \"\")",
    "    result.append(word or str(i))",
    "return result",
  ],

  record([n]) {
    const steps = [], answer = [], plain = Array.from({ length: n }, (_, k) => (k + 1) % 15 === 0 ? "FizzBuzz" : (k + 1) % 5 === 0 ? "Buzz" : (k + 1) % 3 === 0 ? "Fizz" : String(k + 1)), push = (part, title, text, extra = {}) => steps.push({ part, title, text, known: 0, ...extra });

    push(0, [`Đọc các số từ 1 tới ${n}`, `Read out the numbers 1 to ${n}`], ["Chia hết cho 3 thì nói <b>Fizz</b>, cho 5 thì nói <b>Buzz</b>, cho cả hai thì nói <b>FizzBuzz</b>. Còn lại thì đọc số.", "Multiples of 3 become <b>Fizz</b>, of 5 <b>Buzz</b>, of both <b>FizzBuzz</b>. Everything else is just the number."]);
    push(0, ["Kết quả mong muốn", "What we want"], ["Mỗi ô là một phần tử của danh sách trả về.", "Each cell is one entry of the returned list."], { known: n });
    push(1, ["Bẫy: xét 3 trước, 5 sau", "The trap: check 3 first, then 5"], ["Với <b>if / elif</b>, số 15 dừng ở Fizz và không bao giờ tới Buzz. Phải xét <b>cả hai</b> trước tiên.", "With <b>if / elif</b>, 15 stops at Fizz and never gets to Buzz. The case of <b>both</b> has to come first."], { spot: 15 });
    push(1, ["Hai câu hỏi độc lập, nối chữ lại", "Two separate questions, words joined"], ["Hỏi 3: có thì thêm Fizz. Hỏi 5: có thì thêm Buzz. Trả lời có cả hai thì <b>tự thành FizzBuzz</b>.", "Ask about 3: yes adds Fizz. Ask about 5: yes adds Buzz. Two yeses <b>make FizzBuzz by themselves</b>."]);

    push(2, ["Danh sách còn trống", "The list is empty"], ["Đi từ 1.", "Start from 1."], { board: true, lines: [0] });
    for (let i = 1; i <= n; i++) {
      const a = i % 3 === 0, b = i % 5 === 0, word = (a ? "Fizz" : "") + (b ? "Buzz" : "");
      answer.push(word || String(i));
      push(2, [`${i}: ${answer[i - 1]}`, `${i}: ${answer[i - 1]}`], a && b ? ["Chia hết cho cả hai: <b>Fizz + Buzz</b>.", "Divisible by both: <b>Fizz + Buzz</b>."] : a ? [`${i} = 3 × ${i / 3}. Không chia hết cho 5.`, `${i} = 3 × ${i / 3}. Not a multiple of 5.`] : b ? [`${i} = 5 × ${i / 5}. Không chia hết cho 3.`, `${i} = 5 × ${i / 5}. Not a multiple of 3.`] : ["Không có chữ nào, nên ghi <b>chính số đó</b>.", "No word, so write <b>the number itself</b>."], { board: true, known: i, i, a, b, lines: [1, 2, 3] });
    }
    if (answer.join() !== plain.join()) throw new Error("recorded run differs from checking 15 first");

    push(3, ["Xong", "Done"], [`Trả về danh sách <b>${n}</b> phần tử.`, `Return the list of <b>${n}</b> entr${n === 1 ? "y" : "ies"}.`], { known: n, lines: [4] });
    push(3, ["Chi phí", "Cost"], ["Mỗi số hai phép chia: thời gian <b>O(n)</b>. Ngoài kết quả ra, bộ nhớ thêm <b>O(1)</b>.", "Two divisions per number: <b>O(n)</b> time. Besides the result, <b>O(1)</b> extra memory."], { known: n });
    push(3, ["Điều nên nhớ", "What to remember"], ["<b>Ghép từ từng phần độc lập</b> gọn hơn liệt kê mọi tổ hợp. Thêm luật “7 thì Jazz” chỉ tốn một dòng.", "<b>Building from independent parts</b> beats listing every combination. A rule like “7 is Jazz” costs one more line."], { known: n });
    return { n, plain, answer, steps };
  },

  draw(st, g, { n, plain }) {
    const { W } = g, cols = W < 500 ? 4 : 8, w = Math.min(112, (W - 6) / cols), h = 44, top = st.part === 2 ? 118 : 118, tone = (t) => t === "FizzBuzz" ? "g3" : t === "Fizz" ? "g2" : t === "Buzz" ? "g1" : "g0";
    // The two questions above the grid.
    if (st.board && st.i) [["3", st.a, "Fizz", "g2"], ["5", st.b, "Buzz", "g1"]].forEach(([d, yes, word, col], k) => {
      const qw = Math.min(170, W / 2 - 8);
      g.box("q" + k, W / 2 + (k - .5) * (qw + 8), 40, qw, 52, { t: yes ? `÷ ${d}: ${word}` : [`÷ ${d}: không`, `÷ ${d}: no`], size: Math.min(20, qw / 8.5), c: yes ? col : "line", fill: yes ? "tint" : "pane", on: yes });
    });
    else if (st.spot) [["if ÷ 3", "Fizz", "g2"], ["elif ÷ 5", ["bỏ lỡ!", "missed!"], "red"]].forEach(([q, word, col], k) => {
      const qw = Math.min(170, W / 2 - 8), x = W / 2 + (k - .5) * (qw + 8);
      g.box("q" + k, x, 40, qw, 52, { t: "", c: col, fill: "tint", on: !k });
      g.text("qa" + k, x, 30, q, { size: 16, c: "ink" });
      g.text("qb" + k, x, 51, word, { size: 16, bold: true, c: col });
    });
    else ["Fizz", "Buzz"].forEach((word, k) => { const qw = Math.min(170, W / 2 - 8); g.box("q" + k, W / 2 + (k - .5) * (qw + 8), 40, qw, 52, { t: `÷ ${k ? 5 : 3} → ${word}`, size: Math.min(20, qw / 8.5), c: k ? "g1" : "g2" }); });
    for (let k = 1; k <= n; k++) {
      const r = Math.floor((k - 1) / cols), inRow = Math.min(cols, n), x = W / 2 + ((k - 1) % cols - (inRow - 1) / 2) * w, known = k <= st.known, t = known ? plain[k - 1] : String(k), now = st.i === k || st.spot === k;
      g.box("c" + k, x, top + r * (h + 8), w - 7, h, { t, size: Math.min(20, (w - 14) / t.length * 1.6), c: now && st.spot ? "red" : known ? tone(t) : "line", fill: known && t !== String(k) ? "tint" : "pane", on: now, dim: !known && st.part === 2 && .5 });
    }
    g.text("floor", 0, top + (Math.ceil(n / cols) - 1) * (h + 8) + h / 2 + 10, "");
  },
};
