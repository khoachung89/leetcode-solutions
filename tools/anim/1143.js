const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1143, Longest Common Subsequence. Compare the last letters of two prefixes. Equal: both are used, step diagonally and add one. Different: drop one of them and keep the better result. Viewers play, pause, step or scrub, switch language, change speed and try random pairs of short words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["cabd", "abcd"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["abcde", "ace"] },
    ex1: { name: ["Không có gì chung", "Nothing in common"], input: ["abc", "def"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const w = () => Array.from({ length: r(1, 7) }, () => "abcd"[r(0, 3)]).join(""); return [w(), w()];
  },
  code: [
    ["bảng[i][j] = kết quả cho i chữ đầu của chuỗi 1 và j chữ đầu của chuỗi 2", "table[i][j] = answer for the first i letters of text 1 and the first j of text 2"],
    ["hàng 0 và cột 0 đều bằng 0", "row 0 and column 0 are all 0"],
    ["hai chữ cuối giống nhau:     bảng[i][j] = ô chéo + 1", "last letters equal:     table[i][j] = diagonal + 1"],
    ["khác nhau:     bảng[i][j] = lớn nhất(ô trên, ô trái)", "different:     table[i][j] = max(above, left)"],
    ["trả về ô cuối cùng", "return the last cell"],
  ],

  record([a, b]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = a.length, n = b.length, D = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0)); for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) D[i][j] = a[i - 1] === b[j - 1] ? D[i - 1][j - 1] + 1 : Math.max(D[i - 1][j], D[i][j - 1]); const answer = D[m][n], P = [], K = []; let i = m, j = n; while (i && j) { P.unshift([i, j]); if (a[i - 1] === b[j - 1]) { K.unshift([i, j]); i--; j--; } else if (D[i - 1][j] >= D[i][j - 1]) i--; else j--; } const w = K.map(([x]) => a[x - 1]).join(""), sm = m <= 8 && n <= 8; let gp = -1, gw = ""; for (const c of a) { const q = b.indexOf(c, gp + 1); if (q >= 0) { gw += c; gp = q; } } let fm = null, fd = null; for (let x = 1; x <= m; x++) for (let y = 1; y <= n; y++) { if (a[x - 1] === b[y - 1]) fm = fm || [x, y]; else if (fm && !fd && (D[x - 1][y] !== D[x][y - 1])) fd = [x, y]; }
    push(0, ["Dãy chữ chung dài nhất", "The longest common sequence"], ["Dãy phải xuất hiện trong cả hai chuỗi <b>theo đúng thứ tự</b>, nhưng không cần liền nhau.", "It must appear in both texts <b>in the same order</b>, but not necessarily side by side."], { r: 0 });
    push(0, [`Dài nhất ${num(answer)}`, `The longest has ${numE(answer)}`], [answer ? sm ? `Ví dụ <b>${w}</b>.` : "Xem lời giải." : "Không có chữ nào chung.", answer ? sm ? `For example <b>${w}</b>.` : "See the solution." : "No letter is shared."], sm ? { r: 0, k: 1 } : { r: 0 });
    push(1, ["Gặp chữ chung nào thì lấy luôn?", "Take every shared letter as it comes?"], gw.length < answer ? [`Lấy vội sẽ được <b>${gw}</b>, chỉ dài ${gw.length}. Lấy một chữ quá sớm có thể <b>bỏ mất nhiều chữ</b> trước nó ở chuỗi kia.`, `Grabbing gives <b>${gw}</b>, just ${gw.length}. Taking a letter too early may <b>skip many letters</b> in the other text.`] : ["Nguy hiểm: lấy một chữ quá sớm có thể <b>bỏ mất nhiều chữ</b> trước nó ở chuỗi kia.", "Risky: taking a letter too early may <b>skip many letters</b> in the other text."], { r: 0 });
    push(2, ["Nhìn hai chữ cuối", "Look at the two last letters"], ["Giống nhau thì <b>dùng cả hai</b>. Khác nhau thì ít nhất một chữ không dùng tới: <b>bỏ thử từng bên</b>, lấy kết quả tốt hơn.", "If equal, <b>use both</b>. If not, at least one is useless: <b>drop either side</b> and keep the better."], { r: 0, z: 1, lines: [0, 1] });
    if (sm) { for (let x = 1; x <= m; x++) { if (fm && fm[0] === x) push(2, [`${a[x - 1]} = ${b[fm[1] - 1]}: ô chéo + 1`, `${a[x - 1]} = ${b[fm[1] - 1]}: diagonal + 1`], [`${D[x - 1][fm[1] - 1]} + 1 = <b>${D[x][fm[1]]}</b>.`, `${D[x - 1][fm[1] - 1]} + 1 = <b>${D[x][fm[1]]}</b>.`], { r: x, c: fm[1], z: 1, lines: [2] }); if (fd && fd[0] === x) push(2, [`${a[x - 1]} ≠ ${b[fd[1] - 1]}: lấy ô trên hoặc ô trái`, `${a[x - 1]} ≠ ${b[fd[1] - 1]}: above or left`], [`Lớn hơn trong ${D[x - 1][fd[1]]} và ${D[x][fd[1] - 1]}: <b>${D[x][fd[1]]}</b>.`, `The larger of ${D[x - 1][fd[1]]} and ${D[x][fd[1] - 1]}: <b>${D[x][fd[1]]}</b>.`], { r: x, c: fd[1], z: 1, lines: [3] }); const eq = [...b].filter((c) => c === a[x - 1]).length; push(2, [`Xong hàng ${a[x - 1]}`, `Row ${a[x - 1]} is done`], eq ? [`${eq} ô có hai chữ giống nhau (viền đậm).`, `${eq} cell${es(eq)} with equal letters (thick border).`] : ["Không có chữ nào giống trong hàng này.", "No equal letter in this row."], { r: x, c: n + 1, z: 1, lines: [2, 3] }); } if (answer) push(2, ["Lần ngược để lấy dãy chung", "Walk back to read the sequence"], [`Mỗi bước chéo là một chữ: <b>${w}</b>.`, `Every diagonal step is a letter: <b>${w}</b>.`], { r: m, c: n + 1, z: 1, k: 1, lines: [4] }); } else push(2, ["Điền bảng từng hàng", "Fill the table row by row"], [`${num(m)} × ${num(n)} ô.`, `${numE(m)} × ${numE(n)} cells.`], { r: 0, z: 1, lines: [2, 3, 4] });
    end([sm && answer ? `<b>${num(answer)}</b>, ví dụ ${w}.` : `<b>${num(answer)}</b>.`, sm && answer ? `<b>${numE(answer)}</b>, for example ${w}.` : `<b>${numE(answer)}</b>.`], ["Mỗi ô một phép so sánh: <b>O(m · n)</b>. Chỉ cần nhớ một hàng.", "One comparison per cell: <b>O(m · n)</b>. One row of memory is enough."], ["So khớp <b>hai chuỗi</b>? Lập bảng theo hai đoạn đầu, rồi xét chữ cuối.", "Matching <b>two texts</b>? Use a table over their prefixes and decide on the last letters."], { r: m, c: n + 1, z: 1, k: 1 });
    return { answer, steps, a: sm ? a : "", b: sm ? b : "", D: sm ? D : [], P, K, m, n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { a, b, D, P, K, m, n, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(hai chuỗi quá dài để vẽ)", "(the texts are too long to draw)"]); else { const C = n + 1, c = Math.min(44, (W - 44) / C), x0 = W / 2 - (C * c) / 2 + 14, X = (j) => x0 + (j + 0.5) * c, h = Math.min(38, c), y0 = y + 40, Y = (i) => y0 + i * h, kk = (i, j) => st.k && K.some((p) => p[0] === i && p[1] === j); for (let j = 1; j <= n; j++) { const on = st.c === j || (st.k && K.some((p) => p[1] === j)); g.box("b" + j, X(j), y + 12, c - 10, 26, { t: b[j - 1], size: 15.5, bold: true, r: 6, c: on ? "g2" : "g3", fill: "tint", on }); } for (let i = 1; i <= m; i++) { const on = (st.r === i && st.c <= n) || (st.k && K.some((p) => p[0] === i)); g.box("a" + i, x0 - 16, Y(i), 28, h - 8, { t: a[i - 1], size: 15.5, bold: true, r: 6, c: on ? "g2" : "g0", fill: "tint", on: on || (st.r === i && st.z && !st.k) }); } for (let i = 0; i <= m; i++) for (let j = 0; j <= n; j++) { const sh = st.z && (i === 0 || j === 0 || i < st.r || (i === st.r && j <= st.c)), cu = i === st.r && j === st.c, eq = i && j && a[i - 1] === b[j - 1], rowNow = i === st.r && st.c > n && !st.k && !st.done, sr = st.c <= n && st.r > 0 && (a[st.r - 1] === b[st.c - 1] ? i === st.r - 1 && j === st.c - 1 : (i === st.r - 1 && j === st.c) || (i === st.r && j === st.c - 1)); g.box("c" + i + "_" + j, X(j), Y(i), c - 5, h - 5, { t: sh ? String(D[i][j]) : "", size: 15, bold: !!(cu || kk(i, j) || (eq && sh)), r: 6, c: cu || kk(i, j) ? "g2" : sr ? "g1" : eq && sh ? "g3" : "line", fill: (sh && eq) || cu || sr ? "tint" : "pane", on: cu || !!kk(i, j) || (rowNow && !!eq), dash: !sh }); } y = Y(m) + h / 2 + 8; }
    if (st.done) ans([`dài ${out}`, `length ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
