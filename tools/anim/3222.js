const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3222, Find the Winning Player in Coin Game. 115 can only be made from one 75 coin and four 10 coins, so there is nothing to choose. The number of turns is fixed, and its parity names the winner. Viewers play, pause, step or scrub, switch language, change speed and try random games with up to 6 coins of 75 and 20 coins of 10.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [5, 17] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [2, 7] },
    ex1: { name: ["Không đi được lượt nào", "Not even one turn"], input: [3, 3] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, 6), r(1, 20)];
  },
  code: [
    "def losingPlayer(x, y):",
    "    turns = min(x, y // 4)",
    "    return \"Alice\" if turns % 2 == 1 else \"Bob\"",
  ],

  record([x, y]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    let a = x, b = y, t = 0; while (a >= 1 && b >= 4) { a--; b -= 4; t++; }
    const plain = t % 2 ? "Alice" : "Bob", turns = Math.min(x, Math.floor(y / 4)), answer = turns % 2 === 1 ? "Alice" : "Bob", guess = x % 2 ? "Alice" : "Bob", big = turns > 6, who = (i) => (i % 2 ? "Bob" : "Alice");
    if (answer !== plain) throw new Error("differs");
    push(0, ["Lấy đúng 115 mỗi lượt", "Take exactly 115 each turn"], [`Có <b>${x}</b> đồng 75 và <b>${y}</b> đồng 10. Alice đi trước, hai người thay phiên lấy các đồng xu có tổng <b>đúng 115</b>. Ai không lấy được thì thua.`, `There ${x === 1 ? "is" : "are"} <b>${x}</b> coin${es(x)} of 75 and <b>${y}</b> of 10. Alice goes first; they take turns picking coins worth <b>exactly 115</b>. Whoever cannot loses.`], { t: 0 });
    push(0, [`${plain} thắng`, `${plain} wins`], [t ? `Lấy được đúng <b>${t}</b> lượt, người lấy lượt cuối là ${plain}.` : "Alice không lấy nổi lượt đầu nên thua ngay.", t ? `Exactly <b>${t}</b> turn${es(t)} can be made, and ${plain} makes the last one.` : "Alice cannot even make the first move, so she loses at once."], { t });
    push(1, ["Chỉ nhìn số đồng 75?", "Look only at the 75 coins?"], [`Mỗi lượt tốn một đồng 75, có ${x} đồng nên đoán ${x} lượt, ${guess} thắng: ${guess === plain ? (turns === x ? "lần này đúng, nhưng đồng 10 cũng có thể hết trước." : "tình cờ đúng, thật ra không đủ đồng 10.") : `<b>sai</b>. Đồng 10 <b>hết trước</b>.`}`, `Each turn uses one 75, there ${x === 1 ? "is" : "are"} ${x}, so one guesses ${x} turn${es(x)} and ${guess} wins: ${guess === plain ? (turns === x ? "right here, but the 10s may also run out first." : "right by luck, as the 10s do not last that long.") : "<b>wrong</b>. The 10s <b>run out first</b>."}`], { t: 0, hi: 1 });
    push(1, ["Chỉ có một cách lấy 115", "Only one way to take 115"], ["Hai đồng 75 là 150, quá nhiều. Toàn đồng 10 thì không bao giờ có số 5 ở cuối. Vậy luôn là <b>một đồng 75 và bốn đồng 10</b>, không ai có gì để tính toán.", "Two 75s make 150, too much. Only 10s never end in a 5. So it is always <b>one 75 and four 10s</b>, and nobody has any choice."], { t: 0, way: 1 });
    push(2, [`Số lượt: min(${x}, ${Math.floor(y / 4)}) = ${turns}`, `Turns: min(${x}, ${Math.floor(y / 4)}) = ${turns}`], [`Đồng 75 đủ cho ${x} lượt, đồng 10 đủ cho ${y} : 4, tức ${Math.floor(y / 4)} lượt (bỏ phần dư). Bên ít hơn quyết định.`, `The 75s last ${x} turn${es(x)}, the 10s last ${y} ÷ 4, that is ${Math.floor(y / 4)} (rounded down). The smaller one decides.`], { t: 0, lines: [1] });
    if (!big) for (let i = 0; i < turns; i++) { const p = x - i - 1, q = y - 4 * (i + 1); push(2, [`Lượt ${i + 1}: ${who(i)} lấy 75 + 4 × 10`, `Turn ${i + 1}: ${who(i)} takes 75 + 4 × 10`], [`Còn ${p} đồng 75 và ${q} đồng 10.`, `${p} coin${es(p)} of 75 and ${q} of 10 are left.`], { t: i + 1, now: i, lines: [1] }); }
    const p = x - turns, q = y - 4 * turns;
    push(2, [`${who(turns)} không lấy được nữa`, `${who(turns)} cannot move`], [`${p < 1 ? "Hết đồng 75" : `Chỉ còn ${q} đồng 10, cần 4`}. Đã đi ${turns} lượt, số ${turns % 2 ? "lẻ" : "chẵn"}, nên <b>${answer}</b> thắng.`, `${p < 1 ? "No 75s are left" : `Only ${q} coin${es(q)} of 10 left, 4 are needed`}. ${turns} turn${es(turns)} were made, an ${turns % 2 ? "odd" : "even"} number, so <b>${answer}</b> wins.`.replace("1 turn were", "1 turn was")], { t: turns, lines: [2] });
    end([`<b>${answer}</b> thắng.`, `<b>${answer}</b> wins.`], ["Một phép chia và một phép so sánh: <b>O(1)</b>.", "One division and one comparison: <b>O(1)</b>."], ["Trước khi tìm chiến thuật, hãy hỏi mỗi lượt có <b>bao nhiêu cách đi</b>. Chỉ một cách thì trò chơi chỉ là đếm lượt <b>chẵn hay lẻ</b>.", "Before hunting for a strategy, ask <b>how many moves</b> each turn allows. If there is only one, the game is just counting whether the turns are <b>odd or even</b>."], { t: turns, lines: [2] });
    return { answer, steps, x, y0: y, big };
  },

  draw(st, g, { x, y0, big, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (big || x > 12 || y0 > 40) note("b", ["(nhiều đồng xu, không vẽ hết)", "(too many coins to draw)"]); else {
    const C = (i) => (i < st.t ? (i % 2 ? "g1" : "g3") : "g0"), coin = (k, X, Y, d, v, i, lit) => g.box(k, X, Y, d, d, { t: v, size: d > 30 ? 16 : 13, bold: true, r: d / 2, c: C(i), fill: i === st.now ? "solid" : "tint", dim: i < st.t && i !== st.now ? .4 : false, on: lit });
    note("l1", [`đồng 75: còn ${x - st.t}`, `75 coins: ${x - st.t} left`], { size: 14, bold: true, c: st.hi ? "red" : "g0" });
    const p = Math.min(50, (W - 8) / x); for (let i = 0; i < x; i++) coin("x" + i, W / 2 + (i - (x - 1) / 2) * p, y + 22, Math.min(40, p - 4), "75", i, !!st.way && i === 0); y += 52;
    note("l2", [`đồng 10: còn ${y0 - 4 * st.t}`, `10 coins: ${y0 - 4 * st.t} left`], { size: 14, bold: true, c: "g0" });
    const per = 8, q = 34; for (let i = 0; i < y0; i++) { const row = Math.floor(i / per), c = i % per; coin("y" + i, W / 2 + (c - (per - 1) / 2) * q + (c > 3 ? 8 : -8), y + 18 + row * 34, 28, "10", Math.floor(i / 4), !!st.way && i < 4); } y += Math.ceil(y0 / per) * 34 + 8;
    note("lg", st.t ? ["tím: Alice đã lấy; cam: Bob đã lấy", "purple: taken by Alice; orange: by Bob"] : st.way ? ["viền dày: 75 + 10 + 10 + 10 + 10", "thick rings: 75 + 10 + 10 + 10 + 10"] : [" ", " "], { size: 13 }); }
    if (st.done) ans(answer);
    g.text("floor", 0, y, "");
  },
};
