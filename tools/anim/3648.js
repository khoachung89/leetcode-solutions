const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3648, Minimum Sensors to Cover Grid. A sensor covers a square, so rows and columns split apart: tile each side with strips of length 2k + 1. Cells spaced exactly that far apart prove nobody can do better. Viewers play, pause, step or scrub, switch language, change speed and try random grids.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [5, 8, 1] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [5, 5, 1] },
    ex1: { name: ["Một cảm biến là đủ", "One sensor is enough"], input: [2, 2, 2] },
    ex2: { name: ["k bằng 0", "k is zero"], input: [3, 5, 0] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(2, 9), r(2, 10), r(0, 2)];
  },
  code: [
    ["cạnh = 2k + 1      (cảm biến phủ một hình vuông)", "side = 2k + 1      (a sensor covers a square)"],
    ["dọc = ⌈n / cạnh⌉", "down = ⌈n / side⌉"],
    ["ngang = ⌈m / cạnh⌉", "across = ⌈m / side⌉"],
    ["return dọc · ngang", "return down · across"],
  ],

  record([n, m, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const s = 2 * k + 1, a = Math.ceil(n / s), b = Math.ceil(m / s), answer = a * b, sm = answer <= 12;
    push(0, [`Mỗi cảm biến phủ hình vuông ${s} × ${s}`, `Each sensor covers a ${s} × ${s} square`], [`Nó phủ mọi ô cách không quá <b>${num(k)}</b> theo cả hàng lẫn cột.`, `It reaches every cell at most <b>${numE(k)}</b> away in both row and column.`], { t: 1 });
    push(0, ["Phủ kín lưới với ít cảm biến nhất", "Cover the grid with the fewest sensors"], [`Lưới ${num(n)} × ${num(m)} cần <b>${num(answer)}</b> cảm biến.`, `This ${numE(n)} × ${numE(m)} grid needs <b>${numE(answer)}</b> sensor${es(answer)}.`], { t: answer });
    push(1, ["Lấy diện tích chia cho diện tích?", "Divide area by area?"], [`${num(n * m)} / ${num(s * s)} làm tròn lên là ${num(Math.ceil(n * m / s / s))}${Math.ceil(n * m / s / s) === answer ? ". Ở đây khớp, nhưng nhiều lưới thì <b>không</b>." : `, <b>quá ít</b>: ở mép lưới hình vuông bị thừa ra ngoài.`}`, `${numE(n * m)} / ${numE(s * s)} rounded up is ${numE(Math.ceil(n * m / s / s))}${Math.ceil(n * m / s / s) === answer ? ". It matches here, but often it does <b>not</b>." : `, <b>too few</b>: squares stick out at the edges.`}`], { t: answer });
    push(1, ["Đặt tham lam rồi đánh dấu?", "Place greedily and mark cells?"], ["Chạy được, nhưng <b>không cần</b>. Hình vuông cho phép tính riêng từng chiều.", "It works, but there is <b>no need</b>. Squares let us treat each direction alone."], { t: 0 });
    push(2, ["Chia các hàng thành dải", "Cut the rows into strips"], [`Mỗi dải cao nhiều nhất ${num(s)}: cần <b>⌈${num(n)} / ${num(s)}⌉ = ${num(a)}</b> dải.`, `Each strip is at most ${numE(s)} tall: <b>⌈${numE(n)} / ${numE(s)}⌉ = ${numE(a)}</b> strip${es(a)}.`], { t: 0, rows: true, lines: [0, 1] });
    push(2, ["Chia các cột thành dải", "Cut the columns into strips"], [`Mỗi dải rộng nhiều nhất ${num(s)}: cần <b>⌈${num(m)} / ${num(s)}⌉ = ${num(b)}</b> dải.`, `Each strip is at most ${numE(s)} wide: <b>⌈${numE(m)} / ${numE(s)}⌉ = ${numE(b)}</b> strip${es(b)}.`], { t: 0, rows: true, cols: true, lines: [2] });
    if (sm) for (let t = 1; t <= answer; t++) push(2, [`Cảm biến thứ ${t}`, `Sensor ${t}`], ["Đặt giữa một ô giao của hai dải.", "Put it in the middle of one strip crossing."], { t, rows: true, cols: true, lines: [3] });
    else push(2, ["Một cảm biến cho mỗi ô giao", "One sensor per crossing"], [`${num(a)} · ${num(b)} = <b>${num(answer)}</b>.`, `${numE(a)} · ${numE(b)} = <b>${numE(answer)}</b>.`], { t: answer, rows: true, cols: true, lines: [3] });
    push(2, ["Vì sao không thể ít hơn?", "Why not fewer?"], [`Các ô có dấu cách nhau đúng ${num(s)}. Không cảm biến nào phủ được <b>hai ô có dấu</b>, mà có ${num(answer)} ô như vậy.`, `The marked cells are ${numE(s)} apart. No sensor covers <b>two marked cells</b>, and there ${answer === 1 ? "is" : "are"} ${numE(answer)} of them.`], { t: 0, mark: true, lines: [3] });
    end([`Cần <b>${num(answer)}</b> cảm biến.`, `<b>${numE(answer)}</b> sensor${es(answer)} needed.`], ["Hai phép chia: <b>O(1)</b>.", "Two divisions: <b>O(1)</b>."], ["Muốn chắc là ít nhất? Tìm đủ số ô mà <b>không ai phủ được hai</b>.", "To prove a minimum, find that many cells <b>nobody can cover in pairs</b>."], { t: answer, mark: true, lines: [3] });
    return { answer, steps, n, m, k, s, a, b };
  },

  draw(st, g, { n, m, k, s, a, b, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const c = Math.min(38, (W - 12) / m, 230 / n), x0 = W / 2 - m * c / 2, y0 = y + 4, X = (j) => x0 + j * c, Y = (i) => y0 + i * c, fine = n * m <= 200, lim = Math.min(st.t, 60);
    if (fine) for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const id = Math.floor(i / s) * b + Math.floor(j / s), on = id < st.t, mk = st.mark && i % s === 0 && j % s === 0; g.box(`g${i}_${j}`, X(j + .5), Y(i + .5), c - 3, c - 3, { r: 4, t: mk ? "★" : "", size: c * .5, ...look(mk ? "g1!" : on ? "g" + [0, 2, 3, 4][(Math.floor(i / s) * 2 + Math.floor(j / s)) % 4] : "") }); }
    else g.box("whole", W / 2, y0 + n * c / 2, m * c, n * c, { r: 4, ...look(st.t ? "g0" : "") });
    if (st.rows && a <= 40) for (let q = 1; q < a; q++) g.line("r" + q, x0 - 4, Y(q * s), x0 + m * c + 4, Y(q * s), { c: "g1", w: 2.5, dash: true, layer: 2 });
    if (st.cols && b <= 40) for (let q = 1; q < b; q++) g.line("c" + q, X(q * s), y0 - 4, X(q * s), y0 + n * c + 4, { c: "g1", w: 2.5, dash: true, layer: 2 });
    if (fine && k > 0) for (let q = 0; q < lim; q++) { const i = Math.min(n - 1, Math.floor(q / b) * s + k), j = Math.min(m - 1, (q % b) * s + k); g.box("s" + q, X(j + .5), Y(i + .5), c * .5, c * .5, { r: c * .25, layer: 2, ...look("ink#") }); }
    y = y0 + n * c + 8; if (fine && st.t && k > 0) note("sn", ["chấm tròn: cảm biến; màu: vùng nó phủ", "dot: a sensor; color: what it covers"], { size: 13 }); if (st.mark && !st.t) note("mn", [`★ cách nhau ${s} ô`, `★ are ${s} cell${s === 1 ? "" : "s"} apart`], { size: 14, bold: true });
    if (st.done) ans([`${answer} cảm biến`, `${answer} sensor${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
