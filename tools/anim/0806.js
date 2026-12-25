const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 806, Number of Lines To Write String. Letters of different widths fill lines of 100 units, and one that does not fit opens a new line. Viewers play, pause, step or scrub, switch language, change speed and try random strings. It reads like a text wrapping visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10], "bbbcccdddaaa"] },
    abc: { name: ["Cả bảng chữ cái", "The whole alphabet"], input: [Array(26).fill(10), "abcdefghijklmnopqrstuvwxyz"] },
    exact: { name: ["Vừa khít một dòng", "Exactly one line"], input: [Array(26).fill(10), "abcdefghij"] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n); return [Array.from({ length: 26 }, () => 4 + f(7)), Array.from({ length: 18 + f(18) }, () => "abcdefghijklmnopqrstuvwxyz"[f(26)]).join("")]; },
  code: [
    "lines, used = 1, 0",
    "for ch in s:",
    "    w = widths[ord(ch) - ord(\"a\")]",
    "    if used + w > 100:",
    "        lines += 1; used = 0",
    "    used += w",
    "return [lines, used]",
  ],

  record([widths, s]) {
    const steps = [], w = [...s].map((c) => widths[c.charCodeAt(0) - 97]);
    let row = 0, used = 0;
    const at = w.map((x) => { if (used + x > 100) { row++; used = 0; } const p = [row, used]; used += x; return p; }), answer = [row + 1, used];
    // Reference answer: cut off the longest piece that fits, again and again.
    let rest = [...w], plain = [0, 0];
    while (rest.length) { let k = rest.length; while (rest.slice(0, k).reduce((a, b) => a + b, 0) > 100) k--; plain = [plain[0] + 1, rest.slice(0, k).reduce((a, b) => a + b, 0)]; rest = rest.slice(k); }
    if (plain.join() !== answer.join()) throw new Error("recorded run differs from cutting pieces");
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, done: 0, ...extra }), calc = (l, u) => [{ c: "g0", t: [`số dòng <strong>${l}</strong>`, `lines <strong>${l}</strong>`] }, { c: "g2", t: [`đã dùng <strong>${u}</strong> / 100`, `used <strong>${u}</strong> / 100`] }], n = s.length;

    push(0, ["Viết chữ lên các dòng rộng 100", "Write on lines 100 wide"], ["Mỗi chữ cái có <b>độ rộng riêng</b>. Chữ nào không vừa phần còn lại thì xuống dòng. Hỏi có <b>bao nhiêu dòng</b>, và dòng cuối rộng bao nhiêu?", "Each letter has <b>its own width</b>. One that does not fit the rest of the line goes to the next. <b>How many lines</b>, and how wide is the last one?"]);
    push(0, [`Ở đây là [${answer.join(", ")}]`, `Here it is [${answer.join(", ")}]`], [`${answer[0]} dòng, dòng cuối rộng ${answer[1]}.`, `${answer[0]} line${answer[0] === 1 ? "" : "s"}, the last one ${answer[1]} wide.`], { done: n });
    const sum = w.reduce((a, b) => a + b, 0), guess = [Math.ceil(sum / 100), sum % 100 || 100];
    push(1, ["Lấy tổng độ rộng chia 100?", "Divide the total width by 100?"], guess.join() === answer.join() ? ["Ở đây tình cờ đúng, nhưng chữ <b>không được cắt đôi</b>: cuối dòng có thể còn thừa chỗ trống.", "It works here, but letters <b>cannot be split</b>: a line may end with unused room."] : [`Tổng ${sum} cho ra [${guess.join(", ")}]: <b>sai</b>. Chữ không được cắt đôi nên cuối dòng có chỗ bỏ trống.`, `The total ${sum} gives [${guess.join(", ")}]: <b>wrong</b>. Letters cannot be split, so some room is lost.`], { done: n, gaps: true });
    push(1, ["Cứ viết như người viết tay", "Write as a person would"], ["Chỉ cần nhớ <b>hai số</b>: đang ở dòng mấy và dòng đó đã dùng bao nhiêu.", "Remember just <b>two numbers</b>: which line we are on, and how much of it is used."]);

    push(2, ["Dòng 1, chưa dùng gì", "Line 1, nothing used"], ["Đọc từng chữ.", "Read letter by letter."], { calc: calc(1, 0), lines: [0] });
    // One step for each line filled, and one for each letter that breaks a line.
    for (let r = 0, i = 0; r <= row; r++) {
      let j = i;
      while (j < n && at[j][0] === r) j++;
      const fill = at[j - 1][1] + w[j - 1];
      if (r && row <= 5) push(2, [`Chữ ${s[i]} rộng ${w[i]}: không vừa`, `${s[i]} is ${w[i]} wide: no room`], [`${at[i - 1][1] + w[i - 1]} + ${w[i]} = ${at[i - 1][1] + w[i - 1] + w[i]} &gt; 100. <b>Mở dòng ${r + 1}.</b>`, `${at[i - 1][1] + w[i - 1]} + ${w[i]} = ${at[i - 1][1] + w[i - 1] + w[i]} &gt; 100. <b>Open line ${r + 1}.</b>`], { done: i + 1, now: i, calc: calc(r + 1, w[i]), lines: [1, 2, 3, 4, 5] });
      if (row <= 5 && !(r && j === i + 1)) push(2, [`Dòng ${r + 1}: viết tới chữ ${s[j - 1]}`, `Line ${r + 1}: write up to ${s[j - 1]}`], [`${j - i} chữ, rộng tổng cộng <b>${fill}</b>.`, `${j - i} letter${j - i === 1 ? "" : "s"}, <b>${fill}</b> wide in all.`], { done: j, calc: calc(r + 1, fill), lines: [1, 2, 3, 5] });
      i = j;
    }
    if (row > 5) push(2, [`Viết hết ${n} chữ`, `Write all ${n} letters`], [`Xuống dòng ${row} lần.`, `The line breaks ${row} times.`], { done: n, calc: calc(...answer), lines: [1, 2, 3, 4, 5] });

    push(3, ["Xong", "Done"], [`Trả về <b>[${answer.join(", ")}]</b>.`, `Return <b>[${answer.join(", ")}]</b>.`], { done: n, lines: [6] });
    push(3, ["Chi phí", "Cost"], ["Mỗi chữ một lần: thời gian <b>O(n)</b>, bộ nhớ <b>O(1)</b>.", "Each letter once: <b>O(n)</b> time, <b>O(1)</b> memory."], { done: n });
    push(3, ["Điều nên nhớ", "What to remember"], ["Kiểm tra <b>trước khi cộng</b>, và dùng <b>&gt; 100</b> chứ không phải ≥: vừa khít 100 vẫn nằm trên dòng cũ.", "Test <b>before adding</b>, and use <b>&gt; 100</b>, not ≥: exactly 100 still fits on the line."], { done: n });
    return { s, w, at, answer, steps };
  },

  draw(st, g, { s, w, at, answer }) {
    const { W } = g, L = answer[0], lab = 30, full = Math.min(640, W - lab - 16), x0 = W / 2 - (full + lab) / 2 + lab, u = full / 100, h = Math.min(46, 380 / L), Y = (r) => 36 + r * (h + 10), tones = ["g0", "g1", "g2", "g3", "g4"];
    g.text("t0", x0 + 6, 9 + 3, "0", { size: 14, c: "soft" }); g.text("t100", x0 + full - 13, 12, "100", { size: 14, c: "soft" });
    const live = st.done ? at[st.done - 1][0] : 0;
    for (let r = 0; r < L; r++) { const on = r <= live && st.part > 0 || st.done === s.length; g.box("l" + r, x0 + full / 2, Y(r), full + 4, h, { t: "", c: "line", fill: "none", dash: !on, layer: 0, r: 6, dim: !on && .5 }); g.text("n" + r, x0 - lab / 2 - 2, Y(r), String(r + 1), { size: 16, bold: r === live && st.done > 0, c: r === live && st.done > 0 ? "g0" : "soft" }); }
    [...s].slice(0, st.done).forEach((c, i) => { const [r, x] = at[i], cw = w[i] * u; g.box("c" + i, x0 + (x + w[i] / 2) * u, Y(r), Math.max(2, cw - 2), h - 10, { t: cw > 13 ? c : "", size: Math.min(19, h * .45, cw * .75), c: tones[(c.charCodeAt(0) - 97) % 5], fill: "tint", on: st.now === i, r: 4, layer: 1 }); });
    // Room lost at the end of each full line.
    if (st.gaps) at.forEach(([r, x], i) => { const end = x + w[i]; if (i + 1 < at.length && at[i + 1][0] > r && end < 100) g.box("gap" + r, x0 + (end + 100) / 2 * u, Y(r), (100 - end) * u, h - 10, { t: "", c: "red", fill: "tint", dash: true, r: 4 }); });
    g.text("floor", 0, Y(L - 1) + h / 2 + 10, "");
  },
};
