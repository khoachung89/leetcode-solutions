const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3894, Traffic Signal Color. The rules never overlap, so asking them one after another settles every value, and only the edges 0, 30 and 90 need care. Viewers play, pause, step or scrub, switch language, change speed and try random timer values.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [30] },
    ex1: { name: ["Đèn đỏ", "A red light"], input: [60] },
    ex2: { name: ["Vừa quá 90", "Just past 90"], input: [91] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [[0, 30, 90, 91, 29, 31, r(1, 29), r(31, 90), r(31, 90), r(91, 200)][r(0, 9)]];
  },
  code: [
    "if timer == 0:",
    "    return \"Green\"",
    "if timer == 30:",
    "    return \"Orange\"",
    "if 30 < timer <= 90:",
    "    return \"Red\"",
    "return \"Invalid\"",
  ],

  record([T]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const tab = Array(1001).fill("Invalid"); tab[0] = "Green"; tab[30] = "Orange"; for (let i = 31; i < 91; i++) tab[i] = "Red";
    const naive = T === 0 ? "Green" : T >= 30 ? "Red" : "Invalid", right = tab[T];
    push(0, [`Còn ${num(T)} giây thì đèn màu gì?`, `${numE(T)} second${es(T)} left: which colour?`], ["Đúng 0 là <b>Green</b>, đúng 30 là <b>Orange</b>, trên 30 tới 90 là <b>Red</b>. Giá trị khác là <b>Invalid</b>.", "Exactly 0 is <b>Green</b>, exactly 30 is <b>Orange</b>, above 30 up to 90 is <b>Red</b>. Anything else is <b>Invalid</b>."], { at: -1 });
    push(0, [`Đáp án: ${right}`, `The answer: ${right}`], [`Số ${num(T)} rơi vào phần <b>${right}</b> trên trục.`, `${numE(T)} falls in the <b>${right}</b> part of the axis.`], { at: -1, lit: right });
    push(1, ["Cứ từ 30 trở lên là đỏ?", "Red from 30 upwards?"], naive !== right ? [`Viết vội như vậy thì ${num(T)} ra <b>${naive}</b>, trong khi đúng phải là <b>${right}</b>.`, `Written in a hurry, that turns ${numE(T)} into <b>${naive}</b>, while the right answer is <b>${right}</b>.`] : [`Với ${num(T)} thì tình cờ đúng, nhưng <b>30</b> và <b>91</b> sẽ sai.`, `It happens to work for ${numE(T)}, but <b>30</b> and <b>91</b> come out wrong.`], { at: -1, bad: naive !== right ? naive : 0 });
    push(1, ["Cẩn thận ngay tại các biên", "Take care right at the edges"], ["0 và 30 là hai <b>điểm riêng</b>. Đỏ là đoạn từ <b>31 tới 90</b>, có 90, không có 30. Phần xám không có màu.", "0 and 30 are <b>single points</b>. Red runs from <b>31 to 90</b>: 90 is in, 30 is out. The grey parts have no colour."], { at: -1 });
    push(2, ["Hỏi lần lượt từng luật", "Ask the rules one by one"], ["Các luật không chồng lên nhau, nên luật đầu tiên đúng là đáp án.", "The rules do not overlap, so the first one that holds is the answer."], { at: 0, on: -1, lines: [0] });
    const Q = [["bằng 0", "equal to 0", T === 0, "Green"], ["bằng 30", "equal to 30", T === 30, "Orange"], ["trên 30 và không quá 90", "above 30 and at most 90", T > 30 && T <= 90, "Red"]]; let answer = "Invalid", k = 0;
    for (; k < 3; k++) { const [v, e, ok, name] = Q[k]; push(2, ok ? [`${num(T)} ${v}: đúng`, `${numE(T)} is ${e}: yes`] : [`${num(T)} ${v}: không`, `${numE(T)} is ${e}: no`], ok ? [`Trả về <b>${name}</b> và dừng luôn.`, `Return <b>${name}</b> and stop.`] : ["Sang luật kế tiếp.", "On to the next rule."], { at: k, on: k, hit: ok, lit: ok ? name : 0, lines: ok ? [2 * k, 2 * k + 1] : [2 * k] }); if (ok) { answer = name; break; } }
    if (k === 3) push(2, ["Không luật nào đúng", "No rule holds"], ["Còn lại là <b>Invalid</b>: đèn không sáng màu nào.", "What is left is <b>Invalid</b>: no lamp lights up."], { at: 3, on: 3, hit: true, lit: "Invalid", lines: [6] });
    if (answer !== right) throw new Error("recorded run differs from the table");
    end([`Còn ${num(T)} giây: <b>${answer}</b>.`, `${numE(T)} second${es(T)} left: <b>${answer}</b>.`], ["Nhiều nhất ba câu hỏi: <b>O(1)</b> thời gian và bộ nhớ.", "At most three questions: <b>O(1)</b> time and memory."], ["Có các khoảng giá trị thì chép điều kiện <b>đúng như đề</b>, rồi thử ngay tại biên và số kề bên: 29, 30, 31, 90, 91.", "With ranges of values, copy the conditions <b>as stated</b>, then test the edges and their neighbours: 29, 30, 31, 90, 91."], { at: k, on: k, hit: true, lit: answer });
    return { answer, steps, T };
  },

  draw(st, g, { T, answer }) {
    const { W } = g;
    let y = 0;
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const L = [["Red", "red"], ["Orange", "g1"], ["Green", "g2"]], show = st.lit || st.bad;
    g.box("hs", W / 2, y + 27, 200, 50, { t: "", r: 25, c: "soft", fill: "pane", layer: 0 });
    L.forEach(([n, c], i) => { const on = show === n; g.box("lp" + i, W / 2 + (i - 1) * 62, y + 27, 36, 36, { t: "", r: 18, c: on ? c : "soft", fill: on ? "solid" : "none" }); g.text("ln" + i, W / 2 + (i - 1) * 62, y + 64, n, { size: 13, bold: on, c: on ? c : "soft" }); });
    y += 84;
    const X = (v) => 22 + Math.min(v, 106) / 106 * (W - 44), ay = y + 52;
    g.box("tm", Math.min(W - 26, X(T)), y + 14, 46, 26, { t: String(T), size: 15, bold: true, r: 6, c: "g0", fill: "solid" });
    g.line("tl", X(T), y + 28, X(T), ay - 9, { c: "g0", w: 2.4 });
    g.line("z1", X(1.5), ay, X(28), ay, { c: "soft", w: 5 }); g.line("z2", X(32.5), ay, X(90), ay, { c: "red", w: 7 }); g.line("z3", X(92), ay, W - 6, ay, { c: "soft", w: 5 });
    g.box("p0", X(0), ay, 13, 13, { t: "", r: 7, c: "g2", fill: "solid" }); g.box("p30", X(30), ay, 13, 13, { t: "", r: 7, c: "g1", fill: "solid" });
    [0, 30, 90].forEach((v) => g.text("k" + v, X(v), ay + 20, v, { size: 13 }));
    y = ay + 38;
    const R = [["timer = 0", "Green", "g2"], ["timer = 30", "Orange", "g1"], ["30 < timer ≤ 90", "Red", "red"], [["còn lại", "anything else"], "Invalid", "ink"]], w = Math.min(330, W - 10);
    if (st.at >= 0) R.forEach(([q, n, c], i) => { const cur = st.on === i, past = i < st.at; g.box("r" + i, W / 2, y + 15, w, 27, { t: "", r: 6, c: cur ? (st.hit ? "g2" : "g1") : "line", fill: cur ? "tint" : "pane", on: cur }); const o = { size: 14.5, bold: cur, dim: past && !cur, a: "start" }; g.text("rq" + i, W / 2 - w / 2 + 12, y + 15, q, o); g.text("rn" + i, W / 2 + 40, y + 15, "→ " + n, o); if (past || cur) g.text("rm" + i, W / 2 + w / 2 - 12, y + 15, cur && st.hit ? "✓" : "✗", { size: 15, bold: true, a: "end", c: cur && st.hit ? "g2" : "soft" }); y += 31; });
    y += 4;
    if (st.done) ans('"' + answer + '"');
    g.text("floor", 0, y, "");
  },
};
