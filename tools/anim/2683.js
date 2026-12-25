const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2683, Neighboring Bitwise XOR. Guess that the hidden array starts with 0 and rebuild it bit by bit: a 1 means the next bit flips. After the last step we are back at the start, so the bit must again be 0. That works exactly when the number of 1s is even. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays of 0 and 1.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 0, 1, 1, 0, 1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 1, 0]] },
    ex1: { name: ["Không có mảng nào", "No such array"], input: [[1, 0, 1, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 9), () => r(0, 1))];
  },
  code: [
    ["x = 0", "x = 0"],
    ["với mỗi d trong mảng:", "for each d in the array:"],
    ["    x = x XOR d          (gặp 1 thì đổi bit)", "    x = x XOR d          (a 1 flips the bit)"],
    ["trả về x = 0          (quay lại đúng bit ban đầu)", "return x = 0          (back to the starting bit)"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 11, B = [0]; for (let i = 0; i < n; i++) B.push(B[i] ^ A[i]); const answer = B[n] === 0, c1 = A.filter((v) => v).length;
    push(0, ["Tìm lại mảng bị giấu", "Recover the hidden array"], ["Mỗi số cho biết hai bit kề nhau trong vòng tròn bị giấu <b>khác nhau (1)</b> hay <b>giống nhau (0)</b>.", "Each number tells if two neighbours of a hidden circular array <b>differ (1)</b> or are <b>equal (0)</b>."], {});
    push(0, answer ? ["Có mảng như vậy", "Such an array exists"] : ["Không có mảng nào", "No such array exists"], answer ? [`Ví dụ <b>${sm ? B.slice(0, n).join(" ") : "…"}</b>. Bit cuối so với bit đầu cũng đúng.`, `For example <b>${sm ? B.slice(0, n).join(" ") : "…"}</b>. The last bit matches the first one too.`] : ["Thử cách nào thì chỗ nối vòng cũng <b>sai</b>.", "Whatever we try, closing the circle <b>fails</b>."], { k: n, all: true });
    push(1, ["Thử mọi mảng bị giấu?", "Try every hidden array?"], [`Có <b>2ⁿ</b> mảng${sm ? `, ở đây là ${2 ** n}` : ""}. Nhưng biết bit đầu là biết hết.`, `There are <b>2ⁿ</b> arrays${sm ? `, here ${2 ** n}` : ""}. But the first bit decides all the rest.`], {});
    push(2, ["Đoán bit đầu là 0", "Guess the first bit is 0"], ["Đoán 1 cũng vậy: mọi bit chỉ <b>đảo lại</b>, kết luận không đổi.", "Guessing 1 is the same: every bit is just <b>flipped</b>, with the same verdict."], { k: 0, lines: [0] });
    if (sm) for (let i = 0; i < n; i++) push(2, [A[i] ? `Gặp 1: đổi thành ${B[i + 1]}` : `Gặp 0: giữ ${B[i + 1]}`, A[i] ? `A 1: flip to ${B[i + 1]}` : `A 0: keep ${B[i + 1]}`], i < n - 1 ? [`Bit ${i + 1} của mảng giấu là <b>${B[i + 1]}</b>.`, `Bit ${i + 1} of the hidden array is <b>${B[i + 1]}</b>.`] : answer ? ["Quay về bit 0 và ra đúng <b>0</b>. Khớp!", "Back at bit 0 with <b>0</b>. It fits!"] : ["Quay về bit 0 nhưng ra <b>1</b>, trong khi đã đoán 0. Mâu thuẫn.", "Back at bit 0 with <b>1</b>, though we guessed 0. A contradiction."], { k: i + 1, lines: i < n - 1 ? [1, 2] : [2, 3] }); else push(2, ["Đi một vòng", "Go round once"], ["Mỗi số 1 đổi bit một lần.", "Each 1 flips the bit once."], { lines: [1, 2] });
    push(2, [`Có ${num(c1)} số 1: ${c1 % 2 ? "lẻ" : "chẵn"}`, `${numE(c1)} one${es(c1)}: ${c1 % 2 ? "odd" : "even"}`], ["Đổi bit <b>chẵn lần</b> thì về như cũ. Vậy chỉ cần XOR tất cả lại.", "Flipping an <b>even number of times</b> gets back to the start. So just XOR them all."], { k: n, one: true, lines: [2, 3] });
    end(answer ? ["XOR tất cả bằng 0: <b>có</b> mảng hợp lệ.", "The XOR of all is 0: <b>yes</b>, it exists."] : ["XOR tất cả bằng 1: <b>không có</b> mảng nào.", "The XOR of all is 1: <b>no</b> such array."], ["Một lượt duyệt: <b>O(n)</b>, không cần thêm bộ nhớ.", "One pass: <b>O(n)</b>, no extra memory."], ["Mỗi giá trị góp mặt <b>đúng hai lần</b>? XOR hết lại thì chúng biến mất.", "Each value appears <b>exactly twice</b>? XOR everything and they vanish."], { k: n, all: true, lines: [3] });
    return { answer, steps, A, B, n, sm, answer };
  },

  draw(st, g, { A, B, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá dài để vẽ)", "(array too long to draw)"]); else { const k = st.k == null ? -1 : st.k, w = Math.min(46, (W - 16) / (n + 1)), x0 = W / 2 - w * n / 2, X = (i) => x0 + w * i, r = Math.min(16, w / 2 - 3), y1 = y + 24, y2 = y1 + 46; note("h", ["mảng bị giấu", "hidden array"], { size: 12.5 }); y = y2 - 10; for (let i = 0; i <= n; i++) { const see = i <= k, bad = i === n && see && B[n] !== B[0]; g.box("h" + i, X(i), y2, 2 * r, 2 * r, { t: see ? String(B[i]) : "?", size: 15, bold: true, r, c: bad ? "red" : i === k && !st.all ? "g1" : i === n ? "g2" : "g0", on: i === k || (i === n && see), fill: see ? "tint" : "pane", dash: !see }); if (i < n) { g.line("l" + i, X(i) + r, y2, X(i + 1) - r, y2, { c: i < k ? "ink" : "soft", w: 2 }); const xm = (X(i) + X(i + 1)) / 2; g.line("v" + i, xm, y2 + 3, xm, y2 + 40, { c: "soft", w: 1.2 }); g.box("d" + i, xm, y2 + 54, w - 5, 30, { t: String(A[i]), size: 15, bold: true, c: (st.one ? A[i] : i === k - 1 && !st.all) ? "g1" : A[i] ? "g3" : undefined, on: st.one ? !!A[i] : i === k - 1 && !st.all, fill: (st.one ? A[i] : A[i] || (i === k - 1 && !st.all)) ? "tint" : "pane" }); } } g.text("s", X(0), y2 - r - 11, g.t(["đầu", "first"]), { size: 11.5, c: "soft" }); g.text("e", X(n), y2 - r - 11, g.t(["lại đầu", "first"]), { size: 11.5, c: "soft" }); y = y2 + 80; note("n", ["hàng dưới: mảng đã cho (1 khác, 0 giống)", "bottom row: the given array (1 differ, 0 equal)"], { size: 12.5 }); }
    if (st.done) ans(answer ? ["có", "yes"] : ["không", "no"]);
    g.text("floor", 0, y, "");
  },
};
