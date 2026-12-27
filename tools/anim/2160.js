const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2160, Minimum Sum of Four Digit Number After Splitting Digits. The sum depends only on which digits sit in the tens places. A tens digit weighs ten times as much, so the two smallest digits go there. Viewers play, pause, step or scrub, switch language, change speed and try random four-digit numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [2932] },
    ex1: { name: ["Số 0 đứng đầu cũng được", "Leading zeros are fine"], input: [4009] },
    ex2: { name: ["Bốn chữ số giống nhau", "Four equal digits"], input: [9999] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1000, 9999)];
  },
  code: [
    "d = sorted(int(c) for c in str(num))",
    "tens = d[0] + d[1]      # two smallest",
    "units = d[2] + d[3]     # two largest",
    "return tens * 10 + units",
  ],

  record([N]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const D = String(N).split("").map(Number), o = [0, 1, 2, 3].sort((a, b) => D[a] - D[b] || a - b), d = o.map((i) => D[i]), answer = (d[0] + d[1]) * 10 + d[2] + d[3], naive = D[0] * 10 + D[1] + D[2] * 10 + D[3];
    let best = Infinity; const perm = (rest, got) => { if (!rest.length) { for (let c = 1; c < 4; c++) best = Math.min(best, +got.slice(0, c) + +got.slice(c)); return; } rest.forEach((v, i) => perm(rest.filter((_, j) => j !== i), got + v)); }; perm(D, "");
    if (best !== answer) throw new Error("recorded run differs from trying every split");
    const T = Math.max(D[0], D[2]), U = Math.min(D[1], D[3]), row = [0, 1, 2, 3].map((i) => ["t", i]), place = [[0, 0], [1, 0], [0, 1], [1, 1]], A = `${d[0]}${d[2]}`, B = `${d[1]}${d[3]}`, big = `${D[0]}${D[1]}${D[2]}`;
    const goal = Array(4); o.forEach((e, j) => { goal[e] = place[j]; }); const srt = Array(4); o.forEach((e, j) => { srt[e] = ["t", j]; });
    push(0, [`Chia bốn chữ số của ${N} thành hai số`, `Split the digits of ${N} into two numbers`], ["Dùng mỗi chữ số đúng một lần, số 0 được đứng đầu. Muốn <b>tổng hai số nhỏ nhất</b>.", "Use each digit exactly once; leading zeros are allowed. Make <b>the sum of the two numbers as small as possible</b>."], { at: row });
    push(0, [`Nhỏ nhất: ${answer}`, `The smallest: ${answer}`], [`${A} + ${B} = <b>${answer}</b>.`, `${A} + ${B} = <b>${answer}</b>.`], { at: goal, grid: true, sum: `${A} + ${B} = ${answer}` });
    push(1, ["Cắt đôi theo thứ tự có sẵn?", "Cut it in half as it stands?"], naive > answer ? [`${D[0]}${D[1]} + ${D[2]}${D[3]} = ${naive}, <b>lớn hơn</b> ${answer}. Số ${T} đứng ở hàng chục, trong khi số ${U} nhỏ hơn lại ở hàng đơn vị.`, `${D[0]}${D[1]} + ${D[2]}${D[3]} = ${naive}, <b>more than</b> ${answer}. The ${T} sits in a tens place while the smaller ${U} is in the units.`] : [`Ở đây tình cờ cũng ra ${naive}. Với 2932 thì 29 + 32 = 61, trong khi nhỏ nhất là 52.`, `Here it happens to give ${naive} too. For 2932 it gives 29 + 32 = 61, while the smallest is 52.`], { at: [[0, 0], [0, 1], [1, 0], [1, 1]], grid: true, bad: naive > answer, sum: `${D[0]}${D[1]} + ${D[2]}${D[3]} = ${naive}` });
    push(1, ["Hàng chục nặng gấp mười", "The tens place weighs ten times more"], ["Mỗi số lấy hai chữ số, để không chữ số nào rơi vào hàng <b>trăm</b>. Rồi đưa chữ số <b>nhỏ</b> vào hàng <b>chục</b>.", "Give each number two digits, so that none lands in a <b>hundreds</b> place. Then put the <b>small</b> digits in the <b>tens</b> places."], { at: row, grid: true, key: true });
    push(2, ["Xếp các chữ số từ nhỏ tới lớn", "Sort the digits, smallest first"], [`Được ${d.join(", ")}.`, `This gives ${d.join(", ")}.`], { at: srt, grid: true, lines: [0] });
    let at = srt;
    [["Chữ số nhỏ nhất vào hàng chục", "The smallest digit goes to the tens"], ["Chữ số nhỏ nhì vào hàng chục còn lại", "The second smallest takes the other tens"], ["Chữ số thứ ba vào hàng đơn vị", "The third digit goes to the units"], ["Chữ số lớn nhất vào hàng đơn vị", "The largest digit goes to the units"]].forEach(([vi, en], j) => { at = at.map((p) => p); at[o[j]] = place[j]; const w = j < 2 ? 10 : 1; push(2, [vi, en], [`Số ${d[j]} góp ${d[j]} × ${w} = <b>${d[j] * w}</b>.`, `The digit ${d[j]} adds ${d[j]} × ${w} = <b>${d[j] * w}</b>.`], { at, grid: true, now: o[j], lines: [j < 2 ? 1 : 2] }); });
    push(2, [`Cộng lại: ${answer}`, `Add up: ${answer}`], [`(${d[0]} + ${d[1]}) × 10 + ${d[2]} + ${d[3]} = <b>${answer}</b>. Đổi hai chữ số cùng hàng cho nhau thì tổng không đổi.`, `(${d[0]} + ${d[1]}) × 10 + ${d[2]} + ${d[3]} = <b>${answer}</b>. Swapping two digits of the same column changes nothing.`], { at: goal, grid: true, sum: `${A} + ${B} = ${answer}`, lines: [3] });
    end([`Tổng nhỏ nhất là <b>${answer}</b>.`, `The smallest sum is <b>${answer}</b>.`], ["Luôn chỉ có bốn chữ số: <b>O(1)</b>.", "There are always just four digits: <b>O(1)</b>."], ["Chỗ <b>nặng nhất</b> nhận số <b>nhỏ nhất</b>. Đổi chỗ thử hai chữ số để thấy vì sao cách khác không tốt hơn.", "The <b>heaviest</b> place gets the <b>smallest</b> digit. Swap two digits to see why nothing else does better."], { at: goal, grid: true, sum: `${A} + ${B} = ${answer}` });
    return { answer, steps, D };
  },

  draw(st, g, { D, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const p = 58, s = 44, X = (i) => W / 2 + (i - 1.5) * p, GX = (c) => W / 2 + (c ? 46 : -46) + 16, GY = (q) => 132 + q * 54;
    D.forEach((_, i) => g.box("s" + i, X(i), 28, s, s, { t: "", c: "line", fill: "none", dash: true, r: 7, layer: 0 }));
    if (st.grid) { [["chục ×10", "tens ×10"], ["đơn vị ×1", "units ×1"]].forEach((w, c) => g.text("h" + c, GX(c), 88, w, { size: 14.5, bold: true, c: c ? "g0" : "g1" })); [0, 1].forEach((q) => { g.text("r" + q, GX(0) - 40, GY(q), g.t(["số ", "number "]) + (q + 1), { size: 14, a: "end", c: "ink" }); [0, 1].forEach((c) => g.box("g" + q + c, GX(c), GY(q), s + 6, s + 4, { t: "", c: c ? "g0" : "g1", fill: st.key ? "tint" : "none", dash: true, r: 8, layer: 0 })); }); }
    D.forEach((v, e) => { const [a, b] = st.at[e], up = a === "t"; g.box("d" + e, up ? X(b) : GX(b), up ? 28 : GY(a), s, s - 2, { t: v, size: 22, bold: true, r: 7, ...look(st.now === e ? "g1#" : up ? "line" : st.bad ? (b === 0 && v === Math.max(D[0], D[2]) ? "red#" : "soft") : "g2" + (st.sum ? "#" : "")) }); });
    y = st.grid ? 220 : 60;
    if (st.sum) note("sum", st.sum, { size: 18, bold: true, c: st.bad ? "red" : "g2" });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
