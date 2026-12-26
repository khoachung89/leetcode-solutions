const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3274, Check if Two Chessboard Squares Have the Same Color. One step right or one step up flips the colour of a chessboard square, so the colour depends only on whether column plus row is even or odd. Two squares match when both sums have the same parity. Viewers play, pause, step or scrub, switch language, change speed and try random pairs of squares.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["b3", "e6"] },
    ex1: { name: ["Cùng cột, khác màu", "Same column, different colours"], input: ["d4", "d5"] },
    ex2: { name: ["Hai góc chéo nhau", "Opposite corners"], input: ["a1", "h8"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const s = () => "abcdefgh"[r(0, 7)] + r(1, 8); return [s(), s()];
  },
  code: [
    "def checkTwoChessboards(coordinate1, coordinate2):",
    "    def parity(c):",
    "        col = ord(c[0]) - ord(\"a\")",
    "        row = ord(c[1]) - ord(\"1\")",
    "        return (col + row) % 2",
    "    return parity(coordinate1) == parity(coordinate2)",
  ],

  record([A, B]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const S = [A, B].map((s) => ({ n: s, c: s.charCodeAt(0) - 97, r: +s[1] - 1 })), par = S.map((s) => (s.c + s.r) % 2), answer = par[0] === par[1];
    const board = []; for (let i = 0, d = true; i < 8; i++, d = !d) { board.push([]); for (let j = 0, e = d; j < 8; j++, e = !e) board[i].push(e); }
    if ((board[S[0].r][S[0].c] === board[S[1].r][S[1].c]) !== answer) throw new Error("differs");
    const col = (p) => (p ? ["sáng", "light"] : ["tối", "dark"]), pr = (p) => (p ? ["lẻ", "odd"] : ["chẵn", "even"]), same = (S[0].c - S[1].c) % 2 === 0;
    push(0, [`${A} và ${B} có cùng màu không?`, `Are ${A} and ${B} the same colour?`], ["Chữ cái là <b>cột</b>, chữ số là <b>hàng</b>. Hai ô có cùng màu thì trả về đúng.", "The letter is the <b>column</b>, the digit is the <b>row</b>. Return true if the two squares share a colour."], {});
    push(0, answer ? [`Cùng màu ${col(par[0])[0]}: đúng`, `Both ${col(par[0])[1]}: true`] : ["Khác màu: sai", "Different colours: false"], [`${A} là ô <b>${col(par[0])[0]}</b>, ${B} là ô <b>${col(par[1])[0]}</b>.`, `${A} is a <b>${col(par[0])[1]}</b> square, ${B} is a <b>${col(par[1])[1]}</b> square.`], {});
    push(1, ["Chỉ so cột thôi có đủ không?", "Is comparing columns enough?"], [`${A[0] === B[0] ? "Hai ô cùng cột" : `Cột ${A[0]} và cột ${B[0]} ${same ? "cùng" : "khác"} tính chẵn lẻ`} nên đoán “${same ? "cùng" : "khác"} màu”: ${same === answer ? "lần này tình cờ đúng" : "<b>sai</b>"}. Còn dựng cả bàn cờ thì phải tô <b>64 ô</b> chỉ để xem 2 ô.`, `${A[0] === B[0] ? "Both squares are in one column" : `Columns ${A[0]} and ${B[0]} have ${same ? "the same" : "different"} parity`}, so one guesses “${same ? "same" : "different"} colour”: ${same === answer ? "right only by luck here" : "<b>wrong</b>"}. And building the board paints <b>64 squares</b> just to look at 2.`], { cols: 1 });
    push(1, ["Mỗi bước đi là một lần đổi màu", "Every step flips the colour"], ["Sang phải một ô: đổi màu. Lên một ô: cũng đổi màu. Vậy chỉ cần biết <b>số bước đi từ a1</b> là chẵn hay lẻ.", "One square right: the colour flips. One square up: it flips too. So all that matters is whether the <b>number of steps from a1</b> is even or odd."], { demo: 1 });
    push(2, ["Đếm bước từ góc a1", "Count steps from the corner a1"], ["Ô a1 màu <b>tối</b>, ứng với 0 bước.", "Square a1 is <b>dark</b>, at 0 steps."], { org: 1, lines: [0] });
    const sum = ["", ""];
    S.forEach((s, k) => {
      push(2, [`${s.n}: sang phải ${s.c} bước`, `${s.n}: ${s.c} step${es(s.c)} right`], [`Cột ${s.n[0]} cách cột a <b>${s.c}</b> ô.`, `Column ${s.n[0]} is <b>${s.c}</b> square${es(s.c)} from column a.`], { k, w: 1, sum: [...sum], org: 1, lines: [2] });
      sum[k] = `${s.c} + ${s.r} = ${s.c + s.r}`;
      push(2, [`${s.n}: lên ${s.r} bước, tổng ${s.c + s.r} là số ${pr(par[k])[0]}`, `${s.n}: ${s.r} step${es(s.r)} up, total ${s.c + s.r} is ${pr(par[k])[1]}`], [par[k] ? "Đổi màu một số lẻ lần: khác màu a1, tức là ô <b>sáng</b>." : "Đổi màu một số chẵn lần: cùng màu a1, tức là ô <b>tối</b>.", par[k] ? "An odd number of flips: unlike a1, so it is <b>light</b>." : "An even number of flips: like a1, so it is <b>dark</b>."], { k, w: 2, sum: [...sum], org: 1, lines: [3, 4] });
    });
    push(2, answer ? [`Cùng ${pr(par[0])[0]}: cùng màu`, `Both ${pr(par[0])[1]}: same colour`] : ["Một chẵn một lẻ: khác màu", "One even, one odd: different colours"], [`${S[0].c + S[0].r} và ${S[1].c + S[1].r}: chỉ so tính chẵn lẻ, không cần bàn cờ.`, `${S[0].c + S[0].r} and ${S[1].c + S[1].r}: only the parity is compared, no board needed.`], { sum: [...sum], lines: [5] });
    end([answer ? "Hai ô cùng màu: <b>đúng</b>." : "Hai ô khác màu: <b>sai</b>.", answer ? "The squares share a colour: <b>true</b>." : "The colours differ: <b>false</b>."], ["Vài phép cộng và so sánh: <b>O(1)</b>, không cần dựng bàn cờ.", "A few additions and one comparison: <b>O(1)</b>, with no board to build."], ["Màu xen kẽ trên lưới? Xét <b>(hàng + cột) chẵn hay lẻ</b>. Bài 1812 hỏi màu của một ô cũng theo cách này.", "Alternating colours on a grid? Look at the <b>parity of (row + column)</b>. Problem 1812 asks for one square's colour the same way."], { sum: [...sum], lines: [5] });
    return { answer, steps, S, par };
  },

  draw(st, g, { S, par, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const c = Math.min(34, (W - 34) / 8), x0 = W / 2 - 4 * c + 8, X = (j) => x0 + (j + .5) * c, Y = (i) => 8 + (7.5 - i) * c, C = ["g1", "g3"], sq = (i, j) => ((i + j) % 2 ? "light, #ccd3de" : "dark, #46556e"), tx = (i, j) => ((i + j) % 2 ? "black, #10131a" : "white, #ffffff"), go = (k, x1, y1, x2, y2, c, arrow) => { g.line(k + "h", x1, y1, x2, y2, { c: "bg", w: 9, layer: 1 }); g.line(k, x1, y1, x2, y2, { c, w: 4, arrow, layer: 2 }); };
    for (let i = 0; i < 8; i++) { g.text("r" + i, x0 - 12, Y(i), i + 1, { size: 13 }); g.text("c" + i, X(i), 8 + 8 * c + 12, "abcdefgh"[i], { size: 13, bold: !!st.cols && S.some((s) => s.c === i), c: st.cols && S.some((s) => s.c === i) ? "red" : undefined }); for (let j = 0; j < 8; j++) { g.box("q" + i + j, X(j), Y(i), c, c, { t: "", r: 0, c: sq(i, j), fill: "solid", layer: 0 }); } }
    if (!st.demo) S.forEach((s, k) => { if (S[0].n === S[1].n && k) return; g.box("s" + k, X(s.c), Y(s.r), c - 1, c - 1, { t: s.n, size: 14, bold: true, r: 5, c: C[k], on: true, fill: "none", ink: tx(s.r, s.c) }); });
    if (st.org && !S.some((s) => s.n === "a1")) g.box("o", X(0), Y(0), c - 1, c - 1, { t: "a1", size: 14, bold: true, r: 5, c: "white, #ffffff", on: true, fill: "none", ink: tx(0, 0) });
    if (st.w) { const s = S[st.k]; if (s.c) go("h", X(0) + c * .5, Y(0), X(s.c) - (s.r ? 0 : c * .5), Y(0), C[st.k], st.w === 1 || !s.r); if (st.w === 2 && s.r) go("v", X(s.c), Y(0) - (s.c ? 0 : c * .5), X(s.c), Y(s.r) + c * .55, C[st.k], true); }
    if (st.demo) { g.box("d0", X(2), Y(2), c - 1, c - 1, { t: "", r: 4, c: "g1", on: true, fill: "none" }); g.box("d1", X(3), Y(2), c - 1, c - 1, { t: "", r: 4, c: "g1", on: true, fill: "none" }); g.box("d2", X(3), Y(3), c - 1, c - 1, { t: "", r: 4, c: "g1", on: true, fill: "none" }); go("dh", X(2), Y(2), X(3) - 5, Y(2), "g1", true); go("dv", X(3), Y(2) - 7, X(3), Y(3) + 2, "g1", true); }
    y = 8 + 8 * c + 26;
    if (st.sum) { S.forEach((s, k) => { if (st.sum[k]) note("u" + k, [`${s.n}: ${st.sum[k]}, ${par[k] ? "lẻ → sáng" : "chẵn → tối"}`, `${s.n}: ${st.sum[k]}, ${par[k] ? "odd → light" : "even → dark"}`], { size: 15, bold: true, c: C[k] }); }); }
    if (st.done) ans(answer ? ["đúng", "true"] : ["sai", "false"]);
    g.text("floor", 0, y, "");
  },
};
