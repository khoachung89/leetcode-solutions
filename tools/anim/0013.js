const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 13, Roman to Integer. Each symbol peeks at its right neighbour: smaller means subtract, otherwise add. Viewers play, pause, step or scrub, switch language, change speed and try random numerals. It reads like a string algorithm visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["MCMXCIV"] },
    add: { name: ["Chỉ có cộng", "Only adding"], input: ["LVIII"] },
    short: { name: ["Bốn mươi chín", "Forty-nine"], input: ["XLIX"] },
  },
  random() {
    const roman = (v) => [[1000, "M"], [900, "CM"], [500, "D"], [400, "CD"], [100, "C"], [90, "XC"], [50, "L"], [40, "XL"], [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]].reduce((out, [w, s]) => { while (v >= w) { out += s; v -= w; } return out; }, "");
    while (true) { const s = roman(1 + Math.floor(Math.random() * 3999)); if (s.length <= 9) return [s]; }
  },
  code: [
    "value = {\"I\": 1, \"V\": 5, \"X\": 10, \"L\": 50, ...}",
    "total = 0",
    "for i, ch in enumerate(s):",
    "    v = value[ch]",
    "    if i + 1 < len(s) and v < value[s[i + 1]]:",
    "        total -= v",
    "    else:",
    "        total += v",
    "return total",
  ],

  record([s]) {
    const worth = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 }, chars = [...s], n = chars.length, vals = chars.map((c) => worth[c]), steps = [];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, signs: [], ...extra });
    // Reference answer: replace each two-letter pair by its value first.
    let rest = s, plain = 0;
    for (const [two, v] of [["CM", 900], ["CD", 400], ["XC", 90], ["XL", 40], ["IX", 9], ["IV", 4]]) if (rest.includes(two)) { rest = rest.replace(two, ""); plain += v; }
    for (const c of rest) plain += worth[c];
    const sum = vals.reduce((a, b) => a + b, 0), all = vals.map((v, k) => k + 1 < n && v < vals[k + 1] ? -1 : 1), at = all.indexOf(-1);

    push(0, [`Số La Mã ${s} bằng bao nhiêu?`, `What number is ${s}?`], ["Mỗi chữ có một giá trị: I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1000.", "Each letter has a value: I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1000."]);
    push(0, [`Ở đây là ${plain}`, `Here it is ${plain}`], [`Ta sẽ xem vì sao <b>${s} = ${plain}</b>.`, `Let us see why <b>${s} = ${plain}</b>.`]);
    push(1, ["Cộng hết lại?", "Just add everything?"], sum === plain ? [`Ở đây được <b>${sum}</b> và đúng, vì các chữ giảm dần. Nhưng với <b>IV</b> thì cộng ra 6, trong khi đáp án là 4.`, `Here that gives <b>${sum}</b>, which is right because the letters only go down. But <b>IV</b> would give 6 instead of 4.`] : [`Cộng hết được <b>${sum}</b>, nhưng đáp án là <b>${plain}</b>. Sai ở những chữ nhỏ đứng trước chữ lớn.`, `Adding all gives <b>${sum}</b>, but the answer is <b>${plain}</b>. The trouble is small letters standing before larger ones.`], { signs: vals.map(() => 1), wrong: sum !== plain });
    push(1, ["Nhỏ đứng trước lớn thì trừ", "Small before large means subtract"], at >= 0 ? [`<b>${chars[at]}${chars[at + 1]}</b> nghĩa là ${vals[at + 1]} − ${vals[at]} = <b>${vals[at + 1] - vals[at]}</b>. Vậy mỗi chữ chỉ cần <b>nhìn sang chữ bên phải</b>.`, `<b>${chars[at]}${chars[at + 1]}</b> means ${vals[at + 1]} − ${vals[at]} = <b>${vals[at + 1] - vals[at]}</b>. So each letter only has to <b>look at its right neighbour</b>.`] : ["Ví dụ IV nghĩa là 5 − 1. Vậy mỗi chữ chỉ cần <b>nhìn sang chữ bên phải</b> để biết nên cộng hay trừ.", "IV, for example, means 5 − 1. So each letter only has to <b>look at its right neighbour</b> to know whether to add or subtract."], at >= 0 ? { look: at } : {});

    let total = 0;
    const signs = [], chip = () => [{ c: "g2", t: `total <strong>${String(total).replace("-", "−")}</strong>` }];
    push(2, ["Bắt đầu từ 0", "Start from 0"], ["Đi từ trái sang phải, mỗi chữ hoặc <b>cộng</b> hoặc <b>trừ</b> giá trị của nó.", "Walk left to right. Each letter either <b>adds</b> or <b>subtracts</b> its value."], { signs: [], calc: chip(), lines: [0, 1] });
    for (let i = 0; i < n; i++) {
      const v = vals[i], minus = i + 1 < n && v < vals[i + 1];
      total += minus ? -v : v;
      signs.push(minus ? -1 : 1);
      push(2, minus ? [`${chars[i]}: trừ ${v}`, `${chars[i]}: subtract ${v}`] : [`${chars[i]}: cộng ${v}`, `${chars[i]}: add ${v}`], minus ? [`Bên phải là ${chars[i + 1]} = ${vals[i + 1]}, <b>lớn hơn</b> ${v}. Nên trừ ${v}.`, `On its right is ${chars[i + 1]} = ${vals[i + 1]}, which is <b>larger</b> than ${v}. So subtract ${v}.`] : i + 1 === n ? ["Đây là chữ cuối, bên phải không còn gì. <b>Luôn cộng.</b>", "This is the last letter, with nothing to its right. <b>Always add.</b>"] : [`Bên phải là ${chars[i + 1]} = ${vals[i + 1]}, <b>không lớn hơn</b> ${v}. Nên cộng ${v}.`, `On its right is ${chars[i + 1]} = ${vals[i + 1]}, <b>not larger</b> than ${v}. So add ${v}.`], { signs: [...signs], i, look: i + 1 < n ? i : undefined, calc: chip(), lines: minus ? [2, 3, 4, 5] : [2, 3, 6, 7] });
    }
    if (total !== plain) throw new Error("recorded run differs from replacing the pairs");

    push(3, ["Xong", "Done"], [`Cộng trừ xong được <b>${total}</b>.`, `Adding and subtracting gives <b>${total}</b>.`], { signs, end: true, lines: [8] });
    push(3, ["Chi phí", "Cost"], ["Mỗi chữ xem một lần: thời gian <b>O(n)</b>. Bảng giá trị chỉ có 7 chữ: bộ nhớ <b>O(1)</b>.", "Each letter is seen once: <b>O(n)</b> time. The table holds just 7 letters: <b>O(1)</b> memory."], { signs, end: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Không cần liệt kê sáu cặp đặc biệt (IV, IX, XL…). <b>Một luật chung</b>: nhỏ hơn chữ bên phải thì trừ.", "No need to list the six special pairs (IV, IX, XL…). <b>One rule</b> covers them: smaller than the right neighbour means subtract."], { signs, end: true });
    return { chars, vals, answer: total, steps };
  },

  draw(st, g, { chars, vals, answer }) {
    const { W } = g, n = chars.length, pitch = Math.min(88, (W - 4) / n), c = Math.min(62, pitch - 4), y = 84, X = (k) => W / 2 + (k - (n - 1) / 2) * pitch, small = Math.min(18, pitch * .3);
    chars.forEach((ch, k) => {
      const sign = st.signs[k], hot = st.i === k, peek = st.look !== undefined && k === st.look + 1, pair = st.i === undefined && k === st.look, col = sign === -1 ? "red" : sign === 1 ? st.wrong ? "g1" : "g2" : peek || pair ? "g1" : "line";
      g.box("c" + k, X(k), y, c, c, { t: ch, size: c * .5, c: col, fill: sign || pair ? "tint" : "pane", on: hot || peek || pair, pop: hot });
      g.text("v" + k, X(k), y + c / 2 + 18, String(vals[k]), { size: Math.min(16, small), c: "soft" });
      if (sign) g.text("s" + k, X(k), y + c / 2 + 56, `${sign < 0 ? "−" : "+"}${vals[k]}`, { size: small, c: col, bold: true });
    });
    if (st.look !== undefined) g.line("look", X(st.look), y - c / 2 - 8, X(st.look + 1), y - c / 2 - 8, { bend: 16, arrow: true, c: vals[st.look] < vals[st.look + 1] ? "red" : "g2", w: 3 });
    if (st.end) g.text("sum", W / 2, y + c / 2 + 98, `= ${answer}`, { size: 28, c: "g2", bold: true });
    g.text("floor", 0, y + c / 2 + 112, "");
  },
};
