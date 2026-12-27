const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2283, Check if Number Has Equal Digit Count and Digit Value. Count all digits once. Then digit number i of the string must equal how many times i appears. Viewers play, pause, step or scrub, switch language, change speed and try random strings of 3 to 5 digits.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["21020"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["1210"] },
    ex1: { name: ["Chỉ một chữ số", "A single digit"], input: ["1"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [r(0, 2) ? arr(r(3, 5), () => r(0, 3)).join("") : ["1210", "2020", "21200", "22010", "21020"][r(0, 4)]];
  },
  code: [
    "freq = [0] * 10",
    "for c in num:",
    "    freq[int(c)] += 1",
    "for i, c in enumerate(num):",
    "    if freq[i] != int(c):",
    "        return False",
    "return True",
  ],

  record([s]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, D = [...s].map(Number), sum = D.reduce((a, v) => a + v, 0), freq = Array(10).fill(0), m = Math.max(n, Math.max(...D) + 1), plain = D.every((v, i) => s.split(String(i)).length - 1 === v), bad = D.findIndex((v, i) => s.split(String(i)).length - 1 !== v), real = bad < 0 ? 0 : s.split(String(bad)).length - 1;
    push(0, ["Chuỗi này có tả đúng chính nó không?", "Does the string describe itself?"], ["Chữ số ở vị trí 0 phải bằng số lần <b>chữ số 0</b> xuất hiện, ở vị trí 1 là số lần chữ số 1, cứ thế.", "The digit at position 0 must be how many times <b>digit 0</b> appears, at position 1 how many times digit 1 appears, and so on."], { k: -1, c: -1 });
    push(0, plain ? ["Đúng ở mọi vị trí", "True at every position"] : [`Sai ở vị trí ${bad}`, `Wrong at position ${bad}`], plain ? ["Mọi lời khai đều khớp.", "Every claim matches."] : [`Nó nói có ${D[bad]} chữ số ${bad}, nhưng thật ra có <b>${real}</b>.`, `It claims digit ${bad} appears ${D[bad]} time${es(D[bad])}, but it appears <b>${real}</b> time${es(real)}.`], { k: -1, c: -1, bad: plain ? undefined : bad });
    push(1, ["Chỉ cần cộng các chữ số lại?", "Is adding up the digits enough?"], sum === n ? (plain ? [`Tổng là ${sum}, bằng độ dài ${n}, và lần này đúng thật. Nhưng 21020 cũng có tổng 5 mà lại <b>sai</b>.`, `The sum is ${sum}, equal to the length ${n}, and this time it is true. But 21020 also sums to 5 and is <b>false</b>.`] : [`Tổng là ${sum}, đúng bằng độ dài ${n}. Vậy mà đáp án vẫn là <b>sai</b>. Tổng khớp chưa đủ.`, `The sum is ${sum}, exactly the length ${n}. Yet the answer is <b>false</b>. A matching sum is not enough.`]) : [`Tổng là ${sum} mà độ dài là ${n}, nên biết ngay là sai. Nhưng tổng khớp thì vẫn <b>chưa chắc</b> đúng.`, `The sum is ${sum} but the length is ${n}, so it must be false. Still, a matching sum would <b>not prove</b> it true.`], { k: -1, c: -1 });
    push(1, ["Đếm một lần, rồi so từng vị trí", "Count once, then compare each position"], ["Đếm lại cả chuỗi cho mỗi vị trí là phí công. Một lượt đếm trả lời được cho <b>mọi</b> chữ số.", "Counting the whole string again for each position is a waste. One pass answers for <b>every</b> digit."], { k: -1, c: -1 });
    push(2, ["Bảng đếm bắt đầu toàn số 0", "The counts all start at 0"], ["Hàng dưới: mỗi cột là một chữ số, đã gặp mấy lần.", "Bottom row: each column is a digit, and how often it was met."], { k: 0, c: -1, f: [...freq], lines: [0] });
    D.forEach((d, i) => { freq[d]++; push(2, [`Gặp chữ số ${d}: đếm thành ${freq[d]}`, `Meet digit ${d}: its count is now ${freq[d]}`], [`Ký tự ở vị trí ${i}. Cộng 1 vào cột <b>${d}</b>.`, `The character at position ${i}. Add 1 to column <b>${d}</b>.`], { k: i + 1, now: i, hot: d, c: -1, f: [...freq], lines: [1, 2] }); });
    let answer = true; for (let i = 0; i < n; i++) { const ok = freq[i] === D[i]; push(2, ok ? [`Vị trí ${i}: nói ${D[i]}, đếm được ${freq[i]}`, `Position ${i}: says ${D[i]}, counted ${freq[i]}`] : [`Vị trí ${i}: nói ${D[i]}, nhưng đếm được ${freq[i]}`, `Position ${i}: says ${D[i]}, but counted ${freq[i]}`], ok ? ["Khớp, xem vị trí tiếp theo.".replace(i === n - 1 ? ", xem vị trí tiếp theo" : "\0", ""), i === n - 1 ? "They match." : "They match, go on."] : ["Không khớp. <b>Dừng</b>, trả lời sai.", "No match. <b>Stop</b> and answer false."], { k: n, c: i, f: [...freq], bad: ok ? undefined : i, lines: ok ? [3, 4] : [3, 4, 5] }); if (!ok) { answer = false; break; } }
    if (answer !== plain) throw new Error("recorded run differs from counting for every position");
    end(answer ? ["Mọi vị trí đều khớp: <b>đúng</b>.", "Every position matches: <b>true</b>."] : [`Vị trí ${bad} không khớp: <b>sai</b>.`, `Position ${bad} does not match: <b>false</b>.`], ["Đếm một lượt, so một lượt: <b>O(n)</b>. Bảng đếm luôn chỉ có 10 ô.", "One pass to count, one to compare: <b>O(n)</b>. The table always has just 10 slots."], ["Cùng một câu hỏi “có bao nhiêu?” cho nhiều giá trị? <b>Đếm tất cả một lần</b>, rồi tra bảng.", "The same “how many?” question for many values? <b>Count everything once</b>, then look it up."], { k: n, c: answer ? n : bad + .5, f: [...freq], bad: answer ? undefined : bad });
    return { answer, steps, D, m, n };
  },

  draw(st, g, { D, m, n, answer }) {
    const { W } = g;
    let y = 0;
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const side = 76, p = Math.min(58, (W - side - 8) / m), x0 = (W - side - m * p) / 2 + side, X = (i) => x0 + (i + .5) * p, s = p - 6, lab = (k, yy, t) => g.text(k, x0 - 8, yy, t, { size: 14, a: "end", c: "ink" });
    lab("l0", 14, ["vị trí", "position"]); lab("l1", 46, ["chuỗi nói", "it says"]);
    for (let i = 0; i < m; i++) g.text("x" + i, X(i), 14, i, { size: 14, c: i === st.hot || i === st.c ? "g1" : "ink", bold: i === st.hot || i === st.c });
    const tone = (i) => (i === st.bad ? "red" : i < st.c ? "g2" : i === st.c ? "g2" : null);
    D.forEach((v, i) => { const t = tone(i), c = t || (i === st.now ? "g1" : "g0"); g.box("d" + i, X(i), 46, s, 38, { t: v, size: 20, bold: true, r: 7, c, fill: i === st.now || t ? "solid" : "tint", ink: i === st.now || t ? undefined : "ink", on: i === st.now || i === st.c }); });
    y = 72;
    if (st.f) { lab("l2", 98, ["đếm được", "counted"]); for (let i = 0; i < m; i++) { const t = i < n ? tone(i) : null, c = t || (i === st.hot ? "g1" : "line"); g.box("f" + i, X(i), 98, s, 38, { t: st.f[i], size: 20, bold: true, r: 7, c, fill: t || i === st.hot ? "tint" : "pane", ink: "ink", on: i === st.hot || i === st.c }); } y = 126; }
    if (st.done) ans(answer ? ["đúng", "true"] : ["sai", "false"]);
    g.text("floor", 0, y, "");
  },
};
