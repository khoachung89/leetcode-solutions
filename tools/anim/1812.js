const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1812, Determine Color of a Chessboard Square. Every step sideways or up flips the color, so a square is white exactly when its total number of steps from the black corner a1 is odd. Viewers play, pause, step or scrub, switch language, change speed and try random squares of the board.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["g6"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["a1"] },
    ex1: { name: ["Ô đen ở xa", "A black square far away"], input: ["c7"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return ["abcdefgh"[r(0, 7)] + r(1, 8)];
  },
  code: [
    "file = ord(coordinates[0]) - ord(\"a\")",
    "rank = ord(coordinates[1]) - ord(\"1\")",
    "return (file + rank) % 2 == 1",
  ],

  record([s]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const f = "abcdefgh".indexOf(s[0]), k = +s[1] - 1, t = f + k, answer = t % 2 === 1;
    let w = false; for (let i = 0; i < f; i++) w = !w; const wf = w; for (let i = 0; i < k; i++) w = !w; if (w !== answer) throw new Error("recorded run differs from walking there");
    const vi = (b) => (b ? "trắng" : "đen"), en = (b) => (b ? "white" : "black"), par = t % 2 ? ["lẻ", "odd"] : ["chẵn", "even"], col = s[0];
    push(0, [`Ô ${s} màu gì?`, `What color is ${s}?`], ["Chữ cái là <b>cột</b>, chữ số là <b>hàng</b>. Trả về true nếu ô đó màu <b>trắng</b>. Hai ô cạnh nhau luôn khác màu.", "The letter is the <b>column</b>, the digit is the <b>row</b>. Return true if the square is <b>white</b>. Neighbours always differ in color."], { at: 1 });
    push(0, [`Ô ${s} màu ${vi(answer)}: ${answer}`, `${s} is ${en(answer)}: ${answer}`], [`Nhìn trên bàn cờ thấy ngay. Nhưng làm sao tính ra mà <b>không cần vẽ</b> bàn cờ?`, `Easy to see on the board. But how can it be computed <b>without drawing</b> the board?`], { at: 1, show: 1 });
    push(1, ["Chỉ nhìn cột là đủ?", "Is the column enough?"], wf === answer ? [`Cột ${col} bắt đầu bằng ô <b>${vi(wf)}</b>, đoán ${vi(wf)} thì lần này trúng. Nhưng đi lên một hàng màu lại đổi: nửa số ô trong cột sẽ <b>đoán sai</b>.`, `Column ${col} starts with a <b>${en(wf)}</b> square, and guessing ${en(wf)} happens to be right. But one row up the color changes: half of the column would be <b>guessed wrong</b>.`] : [`Cột ${col} bắt đầu bằng ô <b>${vi(wf)}</b>, nên đoán ${s} màu ${vi(wf)}. <b>Sai</b>: ${s} màu ${vi(answer)}, vì trong một cột màu đổi theo từng hàng.`, `Column ${col} starts with a <b>${en(wf)}</b> square, so we guess ${s} is ${en(wf)}. <b>Wrong</b>: ${s} is ${en(answer)}, because the color changes with every row.`], { at: 1, col: 1 });
    push(1, ["Mỗi bước đi là một lần đổi màu", "Every step changes the color"], ["Đi ngang hay đi lên một ô đều đổi màu. Vậy đi từ ô góc <b>a1 (đen)</b> và đếm số bước: chẵn thì vẫn đen, <b>lẻ thì trắng</b>. Khỏi cần bảng 64 ô.", "One square sideways or up flips the color. So walk from the <b>black</b> corner <b>a1</b> and count: an even number stays black, an <b>odd one is white</b>. No table of 64 squares needed."], { at: 1, home: 1 });
    push(2, ["Đứng ở a1, màu đen", "Stand on a1, a black square"], ["Đi được 0 bước, và 0 là số chẵn.", "0 steps so far, and 0 is even."], { at: 1, fx: 0, ry: 0, n: 0 });
    push(2, f ? [`Đi ngang tới cột ${col}: ${f} bước`, `Sideways to column ${col}: ${f} step${es(f)}`] : ["Đã ở đúng cột a: 0 bước", "Already in column a: 0 steps"], f ? [`Từ a tới ${col} là ${f} bước. Đang đứng trên ô <b>${vi(wf)}</b>.`, `From a to ${col} is ${f} step${es(f)}. We now stand on a <b>${en(wf)}</b> square.`] : ["Cột không phải đi, màu chưa đổi: vẫn <b>đen</b>.", "No sideways move, so no change: still <b>black</b>."], { at: 1, fx: f, ry: 0, n: f, lines: [0] });
    push(2, k ? [`Đi lên tới hàng ${k + 1}: ${k} bước`, `Up to row ${k + 1}: ${k} step${es(k)}`] : ["Đã ở đúng hàng 1: 0 bước", "Already in row 1: 0 steps"], [`Cộng lại: ${f} + ${k} = <b>${t}</b> bước.`, `Altogether: ${f} + ${k} = <b>${t}</b> step${es(t)}.`], { at: 1, fx: f, ry: k, n: t, lines: [1] });
    push(2, [`${t} là số ${par[0]}: ô ${vi(answer)}`, `${t} is ${par[1]}: ${en(answer)}`], answer ? ["Đổi màu một số lẻ lần, bắt đầu từ đen, thì kết thúc ở <b>trắng</b>.", "Flipping an odd number of times, starting from black, ends on <b>white</b>."] : ["Đổi màu một số chẵn lần thì quay về màu lúc đầu: <b>đen</b>.", "Flipping an even number of times returns to the starting color: <b>black</b>."], { at: 1, fx: f, ry: k, n: t, lines: [2] });
    end([`Ô ${s} màu ${vi(answer)}: <b>${answer}</b>.`, `${s} is ${en(answer)}: <b>${answer}</b>.`], ["Hai phép trừ, một phép cộng, một phép chia lấy dư: <b>O(1)</b>.", "Two subtractions, one addition, one remainder: <b>O(1)</b>."], ["Màu xen kẽ như bàn cờ thì xét <b>tính chẵn lẻ của hàng + cột</b>. Mẹo này dùng được cho mọi lưới ô vuông.", "For a checkerboard pattern look at the <b>parity of row + column</b>. It works on any square grid."], { at: 1, fx: f, ry: k, n: t, lines: [2] });
    return { answer, steps, f, k };
  },

  draw(st, g, { f, k, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const p = Math.min(36, (W - 30) / 8), x0 = W / 2 - 4 * p + 8, X = (c) => x0 + (c + .5) * p, Y = (r) => 8 + (7 - r + .5) * p;
    for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) { const dark = (r + c) % 2 === 0; g.box("q" + r + "_" + c, X(c), Y(r), p - 1, p - 1, { t: "", r: 2, c: dark ? "sq-dark, #59626f" : "sq-white, #efece2", fill: "solid", dim: st.col && c !== f ? .3 : false, layer: 0 }); }
    for (let i = 0; i < 8; i++) { g.text("fl" + i, X(i), 8 + 8 * p + 11, "abcdefgh"[i], { size: 14, bold: i === f, c: i === f ? "ink" : undefined }); g.text("rl" + i, x0 - 11, Y(i), String(i + 1), { size: 14, bold: i === k, c: i === k ? "ink" : undefined }); }
    g.box("tg", X(f), Y(k), p + 1, p + 1, { t: "", r: 4, c: "g1", fill: "none", on: true, layer: 1 });
    if (st.home) g.box("hm", X(0), Y(0), p + 1, p + 1, { t: "", r: 4, c: "g3", fill: "none", on: true, layer: 1 });
    if (st.fx !== undefined) { if (st.fx) g.line("h", X(0), Y(0), X(st.fx), Y(0), { c: "g3", w: 4, layer: 1 }); if (st.ry) g.line("v", X(f), Y(0), X(f), Y(st.ry), { c: "g3", w: 4, layer: 1 }); g.box("me", X(st.fx), Y(st.ry), p * .5, p * .5, { t: "", r: p / 4, c: "g3", fill: "solid", layer: 2 }); }
    y = 8 + 8 * p + 26;
    note("k", st.home ? ["viền cam: ô cần xét, viền tím: a1", "orange: the asked square, purple: a1"] : st.fx !== undefined ? ["viền cam: ô cần xét, tím: đường đi", "orange: the asked square, purple: the walk"] : ["viền cam: ô cần xét", "orange outline: the asked square"], { size: 13 });
    if (st.n !== undefined) note("n", [`số bước: ${st.n}, là số ${st.n % 2 ? "lẻ" : "chẵn"}`, `steps: ${st.n}, ${st.n % 2 ? "odd" : "even"}`], { size: 16, bold: true, c: "g2" });
    if (st.done || st.show) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
