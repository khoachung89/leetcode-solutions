const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1690, Stone Game VII. Whoever moves wants their own lead as large as possible. The lead on a stretch is the sum left after a removal minus the opponent's lead on what remains, filled from short stretches to long. Viewers play, pause, step or scrub, switch language, change speed and try random rows of stones.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[6, 9, 5, 1, 5]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[5, 3, 1, 4, 2]] },
    ex1: { name: ["Chỉ có hai viên", "Just two stones"], input: [[1, 2]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 7), () => r(1, 9))];
  },
  code: [
    ["hơn[i][i] = 0          (bỏ viên cuối cùng thì được 0)", "lead[i][i] = 0          (removing the last stone scores 0)"],
    ["với mỗi đoạn i … j,     từ ngắn tới dài:", "for each stretch i … j,     short to long:"],
    ["    bỏ trái = tổng(i + 1 … j) − hơn[i + 1][j]", "    take left = sum(i + 1 … j) − lead[i + 1][j]"],
    ["    bỏ phải = tổng(i … j − 1) − hơn[i][j − 1]", "    take right = sum(i … j − 1) − lead[i][j − 1]"],
    ["    hơn[i][j] = max(bỏ trái, bỏ phải)", "    lead[i][j] = max(take left, take right)"],
    ["trả về hơn[0][n − 1]", "return lead[0][n − 1]"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, P = [0]; A.forEach((v) => P.push(P[P.length - 1] + v)); const su = (i, j) => P[j + 1] - P[i], sm = n <= 6 && A.every((v) => v <= 99), D = []; for (let i = 0; i < n; i++) D.push(new Array(n).fill(0)); for (let L = 1; L < n; L++) for (let i = 0; i + L < n; i++) { const j = i + L; D[i][j] = Math.max(su(i + 1, j) - D[i + 1][j], su(i, j - 1) - D[i][j - 1]); } const answer = D[0][n - 1], G = []; let nv = 0; { let i = 0, j = n - 1, a = 0, b = 0, t = 0; while (i <= j) { const l = su(i + 1, j), q = su(i, j - 1), left = i === j || l - D[i + 1][j] >= q - D[i][j - 1], s = i === j ? 0 : left ? l : q; if (n <= 7) G.push({ t, i, j, left, v: left ? A[i] : A[j], s }); if (t % 2) b += s; else a += s; if (n <= 7) { G[G.length - 1].a = a; G[G.length - 1].b = b; } if (left) i++; else j--; t++; } i = 0; j = n - 1; a = 0; b = 0; t = 0; while (i < j) { const l = su(i + 1, j), q = su(i, j - 1), left = t % 2 ? l - D[i + 1][j] >= q - D[i][j - 1] : A[i] <= A[j], s = left ? l : q; if (t % 2) b += s; else a += s; if (left) i++; else j--; t++; } nv = a - b; }
    push(0, ["Bỏ đá ở hai đầu, được tổng còn lại", "Remove an end stone, score what is left"], ["An và Bình thay nhau bỏ viên ở <b>đầu trái hoặc phải</b>, được điểm bằng <b>tổng các viên còn lại</b>. Cả hai chơi giỏi nhất. An hơn Bình mấy điểm?", "Ann and Ben take turns removing the <b>left or right end</b>, scoring <b>the sum of the stones left</b>. Both play perfectly. By how much does Ann win?"], {});
    push(0, [`An hơn ${num(answer)} điểm`, `Ann leads by ${numE(answer)}`], G.length ? [`${num(G[G.length - 1].a)} so với ${num(G[G.length - 1].b)}.`, `${numE(G[G.length - 1].a)} against ${numE(G[G.length - 1].b)}.`] : ["Khi cả hai cùng chơi giỏi nhất.", "When both play perfectly."], {});
    push(1, ["Luôn bỏ viên nhỏ hơn ở hai đầu?", "Always remove the smaller end?"], nv < answer ? [`An chơi vậy chỉ hơn được <b>${num(nv)}</b>. Phải tính cả <b>nước đáp trả</b> của đối thủ.`, `Playing that way Ann leads by only <b>${numE(nv)}</b>. The opponent's <b>reply</b> must be counted too.`] : ["Ở đây thì không thua, nhưng có lúc nước đáp trả của đối thủ làm cách này <b>kém hơn</b>.", "No loss here, but sometimes the opponent's reply makes this <b>worse</b>."], {});
    push(2, ["Ai đi cũng muốn mình hơn nhiều nhất", "Each mover maximises their own lead"], ["Đá còn lại luôn là <b>một đoạn liền</b>. hơn[i][j] = điểm được ngay − phần đối thủ hơn trên đoạn còn lại. Một viên thì được 0.", "What remains is always <b>one stretch</b>. lead[i][j] = points now − the opponent's lead on the rest. One stone gives 0."], { L: 0, lines: [0] });
    if (sm) for (let L = 1; L < n; L++) for (let i = 0; i + L < n; i++) { const j = i + L, l = su(i + 1, j) - D[i + 1][j], q = su(i, j - 1) - D[i][j - 1]; if (n > 5 && L < n - 1 && i) continue; push(2, [`Đoạn ${i} tới ${j}: hơn ${D[i][j]}`, `Stretch ${i} to ${j}: lead ${D[i][j]}`], [`Bỏ ${A[i]}: ${su(i + 1, j)} − ${D[i + 1][j]} = <b>${l}</b>. Bỏ ${A[j]}: ${su(i, j - 1)} − ${D[i][j - 1]} = <b>${q}</b>.`, `Remove ${A[i]}: ${su(i + 1, j)} − ${D[i + 1][j]} = <b>${l}</b>. Remove ${A[j]}: ${su(i, j - 1)} − ${D[i][j - 1]} = <b>${q}</b>.`], { L, c: [i, j], all: n > 5, lines: [1, 2, 3, 4] }); } else push(2, ["Từ đoạn ngắn tới đoạn dài", "From short stretches to long"], ["Mỗi đoạn chỉ cần hai đoạn ngắn hơn nó một viên.", "Each stretch needs only the two that are one stone shorter."], { lines: [1, 2, 3, 4] });
    end([`An hơn Bình <b>${num(answer)}</b> điểm.`, `Ann beats Ben by <b>${numE(answer)}</b>.`], ["Mỗi đoạn O(1): <b>O(n²)</b>.", "O(1) per stretch: <b>O(n²)</b>."], ["Trò chơi hai người? Tính <b>phần hơn của người đang đi</b>, rồi trừ phần hơn của đối thủ.", "Two-player game? Compute <b>the mover's lead</b> and subtract the opponent's."], { L: n - 1, full: true, lines: [5] });
    return { answer, steps, A: sm ? A : [], D: sm ? D : [], n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, D, n, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều đá để vẽ)", "(too many stones to draw)"]); else { const sw = 34, u = Math.min(50, (W - sw - 12) / n), x0 = (W - sw - u * n) / 2 + sw, X = (j) => x0 + (j + 0.5) * u, h = 32, ya = y + 22, c = st.c; A.forEach((v, j) => { const inn = c && j >= c[0] && j <= c[1], e = c && (j === c[0] || j === c[1]); g.box("a" + j, X(j), ya, Math.min(38, u - 6), 34, { t: String(v), size: 17, bold: true, r: 17, c: e ? (j === c[0] ? "g1" : "g3") : "g0", fill: "tint", on: e, dim: c && !inn }); }); y = ya + 26; if (st.L != null) { const y0 = y + 20; A.forEach((_, j) => g.text("h" + j, X(j), y0 - 8, `j = ${j}`, { size: 12, c: "soft" })); for (let i = 0; i < n; i++) { g.text("v" + i, x0 - 20, y0 + (i + 0.5) * h + 2, `i = ${i}`, { size: 12, c: "soft" }); for (let j = i; j < n; j++) { const L = j - i, seen = st.full || L < st.L || L === 0 || (c && L === c[1] - c[0] && (st.all || i <= c[0])), now = c && i === c[0] && j === c[1], fl = c && i === c[0] + 1 && j === c[1], fr = c && i === c[0] && j === c[1] - 1; g.box(`d${i}_${j}`, X(j), y0 + (i + 0.5) * h + 2, u - 4, h - 4, { t: seen ? String(D[i][j]) : "", size: 15, bold: true, r: 5, c: now ? "g2" : fl ? "g1" : fr ? "g3" : st.full && i === 0 && j === n - 1 ? "g2" : seen ? "g0" : "line", fill: seen ? "tint" : "pane", on: now || fl || fr || (st.full && i === 0 && j === n - 1) }); } } y = y0 + n * h + 8; } }
    if (st.done) ans([`hơn ${out}`, `lead ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
