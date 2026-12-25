const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 688, Knight Probability in Chessboard. It does not matter how the knight got to a square, just on which square it is after how many moves. So pour the chances over the board layer by layer; what flows over the edge is lost. Viewers play, pause, step or scrub, switch language, change speed and try random boards from 1 to 6 wide and up to four moves.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [5, 3, 1, 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [3, 2, 0, 0] },
    ex1: { name: ["Bàn quá nhỏ", "The board is too small"], input: [2, 1, 0, 0] },
  },
  expected: (c) => +c.output.toFixed(6),
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(1, 6); return [n, r(0, 4), r(0, n - 1), r(0, n - 1)];
  },
  code: [
    ["ô xuất phát:     xác suất 1,     các ô khác 0", "start square:     chance 1,     all others 0"],
    ["lặp k lần:", "repeat k times:"],
    ["    mỗi ô chia đều xác suất của nó cho 8 nước đi", "    each square splits its chance evenly over 8 moves"],
    ["    ra ngoài bàn thì mất", "    what leaves the board is lost"],
    ["trả về tổng xác suất trên bàn", "return the sum over the board"],
  ],

  record([n, k, r0, c0]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const M = [[1, 2], [2, 1], [2, -1], [1, -2], [-1, -2], [-2, -1], [-2, 1], [-1, 2]]; let P = Array.from({ length: n }, () => Array(n).fill(0)); P[r0][c0] = 1; const L = [P.map((r) => [...r])], tot = [1]; for (let s = 0; s < k; s++) { const Q = Array.from({ length: n }, () => Array(n).fill(0)); for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) if (P[a][b]) for (const [x, w] of M) { const u = a + x, v = b + w; if (u >= 0 && v >= 0 && u < n && v < n) Q[u][v] += P[a][b] / 8; } P = Q; tot.push(P.flat().reduce((x, w) => x + w, 0)); if (s < 4) L.push(P.map((r) => [...r])); } const answer = +tot[k].toFixed(6), sm = n <= 8, F = (v) => String(+v.toFixed(4)).replace(".", ","), FE = (v) => String(+v.toFixed(4)), C = L.map((g, s) => g.map((r) => r.map((v) => Math.round(v * 8 ** s)))), sc = C.map((g) => g.flat().reduce((a, b) => a + b, 0)), sh = Math.min(k, 4), one = k ? sc[1] / 8 : 1, nv = one ** k;
    push(0, ["Quân mã còn trên bàn không?", "Is the knight still on the board?"], [`Quân mã đi <b>${num(k)}</b> nước trên bàn ${n} × ${n}, mỗi nước chọn ngẫu nhiên một trong 8 hướng. Ra ngoài là rời bàn luôn. Xác suất nó <b>còn trên bàn</b>?`, `A knight makes <b>${numE(k)}</b> move${es(k)} on a ${n} × ${n} board, each time one of 8 directions at random. Leaving the board is final. What is the chance that it <b>is still there</b>?`], { s: 0, st0: 1 });
    push(0, [`Xác suất là ${F(tot[k])}`, `The chance is ${FE(tot[k])}`], [k && k <= 4 ? `${num(sc[k])} trong ${num(8 ** k)} dãy nước đi ở lại trên bàn.` : k ? "Đã làm tròn." : "Không đi nước nào thì chắc chắn còn.", k && k <= 4 ? `${numE(sc[k])} of ${numE(8 ** k)} move sequences stay on the board.` : k ? "Rounded." : "Without a move it surely stays."], { s: 0, st0: 1 });
    push(1, ["Lũy thừa xác suất của nước đầu?", "Raise the first move's chance to a power?"], [`Nước đầu ở lại với xác suất ${F(one)}, nhưng <b>mỗi ô mỗi khác</b>: ô gần mép dễ rơi hơn.${k && Math.abs(nv - tot[k]) > 1e-6 ? ` Lấy lũy thừa thì ra ${F(nv)}, sai.` : ""} Còn liệt kê mọi dãy nước đi thì có <b>8<sup>k</sup></b> dãy.`, `The first move stays with chance ${FE(one)}, but <b>every square differs</b>: near the edge it falls off more easily.${k && Math.abs(nv - tot[k]) > 1e-6 ? ` The power would give ${FE(nv)}, wrong.` : ""} And listing all sequences means <b>8<sup>k</sup></b> of them.`], { s: 0, st0: 1, ar: k ? 1 : 0 });
    push(2, ["Chỉ cần biết đang ở ô nào", "Only the current square matters"], ["Đi đường nào tới đây không quan trọng. Nên ghi cho mỗi ô <b>có bao nhiêu dãy nước đi dừng ở đó</b>. Mỗi nước, mỗi ô rót số của nó sang 8 ô đích, phần ra ngoài thì mất.", "How we got here is irrelevant. So write in each square <b>how many move sequences end there</b>. With each move every square pours its number into 8 target squares, and what goes outside is lost."], { s: 0, lines: [0] });
    if (sm) for (let s = 1; s <= sh; s++) push(2, [`Sau ${s} nước: ${num(sc[s])} trên ${num(8 ** s)}`, `After ${s} move${es(s)}: ${numE(sc[s])} of ${numE(8 ** s)}`], [`Xác suất còn trên bàn: <b>${F(tot[s])}</b>.${s === 1 ? ` ${8 - sc[1]} trong 8 hướng rơi ra ngoài.` : ` Mất ${num(sc[s - 1] * 8 - sc[s])} dãy ở nước này.`}`, `The chance to be on the board: <b>${FE(tot[s])}</b>.${s === 1 ? ` ${8 - sc[1]} of 8 directions fall off.` : ` This move loses ${numE(sc[s - 1] * 8 - sc[s])} sequence${es(sc[s - 1] * 8 - sc[s])}.`}`], { s, ar: s === 1 ? 1 : 0, lines: [1, 2, 3] });
    if (k > sh || !sm) push(2, [`Cứ thế tới ${num(k)} nước`, `Go on to ${numE(k)} moves`], [`Xác suất còn lại: <b>${F(tot[k])}</b>.`, `The chance left: <b>${FE(tot[k])}</b>.`], { s: sm ? sh : 0, lines: [1, 2, 3] });
    end([`Xác suất: <b>${F(tot[k])}</b>.`, `The chance: <b>${FE(tot[k])}</b>.`], ["Mỗi nước duyệt mọi ô, mỗi ô 8 hướng: <b>O(k · n²)</b> thay cho 8<sup>k</sup>.", "Each move visits all squares with 8 directions: <b>O(k · n²)</b> instead of 8<sup>k</sup>."], ["Nhiều đường dẫn tới <b>cùng một trạng thái</b> thì gộp lại và rót theo từng lớp.", "When many ways lead to <b>the same state</b>, merge them and pour layer by layer."], { s: sm ? sh : 0 });
    return { answer, steps, n, C: sm ? C : [], r0, c0, k, M, sm, av: F(tot[k]), answer };
  },

  draw(st, g, { n, C, r0, c0, k, M, sm, av }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(bàn quá lớn để vẽ)", "(board too large to draw)"]); else { const u = Math.min(46, (W - 70) / n, 236 / n), x0 = (W - n * u) / 2, t0 = y + (st.ar || 1 ? 26 : 8), X = (j) => x0 + (j + 0.5) * u, Y = (i) => t0 + (i + 0.5) * u, g0 = C[st.s], mx = Math.max(...g0.flat(), 1); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const v = g0[i][j], me = i === r0 && j === c0 && (st.st0 || st.s === 0), z = v / mx; g.box("c" + i + "_" + j, X(j), Y(i), u - 3, u - 3, { t: me ? "♞" : v ? String(v) : "", size: me ? Math.min(24, u * 0.6) : Math.min(15, u * 0.4), bold: true, r: 5, c: me ? "g1" : v ? "g2" : "line", fill: me ? "tint" : v ? (z > 0.66 ? "solid" : "tint") : (i + j) % 2 ? "none" : "pane", on: me, layer: 1 }); } if (st.ar) M.forEach(([a, b], q) => { const p = r0 + a, w = c0 + b, inn = p >= 0 && w >= 0 && p < n && w < n; const dx = b * u, dy = a * u, f = inn ? 0.76 : 1, ex = Math.max(8, Math.min(W - 8, X(c0) + dx * f)), ey = Math.max(y + 4, Math.min(t0 + n * u + 24, Y(r0) + dy * f)); g.line("m" + q, X(c0) + dx * 0.3, Y(r0) + dy * 0.3, ex, ey, { c: inn ? "g2" : "red", w: 2.4, arrow: true, dash: !inn, layer: 2 }); }); y = t0 + n * u + 30; note("lg", st.ar ? ["đỏ: rơi ra ngoài", "red: falls off"] : st.s ? ["số dãy nước đi dừng ở mỗi ô", "sequences ending in each square"] : [" ", " "], { size: 12.5, c: st.ar ? "red" : "soft" }); }
    if (st.done) ans([av, av.replace(",", ".")]);
    g.text("floor", 0, y, "");
  },
};
