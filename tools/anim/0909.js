const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 909, Snakes and Ladders. Fewest throws means spreading out throw by throw. Squares reached after one throw, then after two, and so on, with each snake or ladder taken once. Viewers play, pause, step or scrub, switch language, change speed and try random small boards with a few snakes and ladders.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[-1, -1, 8, -1, -1], [-1, -1, -1, -1, -1], [-1, -1, -1, 2, -1], [24, -1, -1, -1, -1], [-1, -1, 9, -1, 11]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[-1, -1, -1, -1, -1, -1], [-1, -1, -1, -1, -1, -1], [-1, -1, -1, -1, -1, -1], [-1, 35, -1, -1, 13, -1], [-1, -1, -1, -1, -1, -1], [-1, 15, -1, -1, -1, -1]]] },
    ex1: { name: ["Không tới được", "Out of reach"], input: [[[1, 1, -1], [1, 1, 1], [-1, 1, 1]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(2, 5), B = arr(n, () => arr(n, () => -1)); for (let q = r(0, n); q--;) { const s = r(2, n * n - 1), a = Math.floor((s - 1) / n), c = (s - 1) % n; let t = r(1, n * n); if (t === s) t = 1; B[n - 1 - a][a % 2 ? n - 1 - c : c] = t; } return [B];
  },
  code: [
    ["lượt[1] = 0,     hàng đợi = [1]", "throws[1] = 0,     queue = [1]"],
    ["lấy ô s ở đầu hàng ra:", "take square s from the front:"],
    ["    s là ô cuối:     trả về lượt[s]", "    s is the last square:     return throws[s]"],
    ["    với mỗi ô s + 1 … s + 6:", "    for each square s + 1 … s + 6:"],
    ["        có rắn hoặc thang thì đi theo,     chỉ một lần", "        follow a snake or ladder there,     only once"],
    ["        ô đến chưa từng tới:     lượt = lượt[s] + 1,     xếp vào hàng", "        not reached before:     throws = throws[s] + 1,     put it in the queue"],
    ["hết hàng:     trả về −1", "queue empty:     return −1"],
  ],

  record([B]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = B.length, N = n * n, rc = (s) => { const a = Math.floor((s - 1) / n), c = (s - 1) % n; return [n - 1 - a, a % 2 ? n - 1 - c : c]; }, J = {}; for (let s = 1; s <= N; s++) { const [a, b] = rc(s); if (B[a][b] !== -1) J[s] = B[a][b]; } const d = Array(N + 1).fill(-1), pv = [], vi = [], Ls = [[1]]; d[1] = 0; const q = [1]; for (let h = 0; h < q.length; h++) { const s = q[h]; if (s === N) break; for (let x = s + 1; x <= Math.min(s + 6, N); x++) { const e = J[x] || x; if (d[e] < 0) { d[e] = d[s] + 1; pv[e] = s; vi[e] = x; q.push(e); (Ls[d[e]] = Ls[d[e]] || []).push(e); } } } const answer = d[N], P = []; if (answer > 0) for (let s = N; s !== 1; s = pv[s]) P.unshift([pv[s], vi[s], s]); let gs = 1, gt = 0; while (gs < N && gt < 50) { let b = -1; for (let x = gs + 1; x <= Math.min(gs + 6, N); x++) b = Math.max(b, J[x] || x); if (b <= gs) { gt = 99; break; } gs = b; gt++; } const sm = n <= 6, ld = Object.keys(J).filter((s) => J[s] > s).length, sk = Object.keys(J).length - ld, ls = (a) => (a.length <= 9 ? a.slice().sort((x, z) => x - z).join(", ") : a.slice().sort((x, z) => x - z).slice(0, 9).join(", ") + "…"), top = answer < 0 ? Ls.length - 1 : answer;
    push(0, [`Từ ô 1 tới ô ${num(N)}, ít lượt nhất`, `From square 1 to ${numE(N)}, fewest throws`], [`Mỗi lượt đi 1 tới 6 ô. Dừng ở chân thang hay đầu rắn thì <b>phải đi theo</b>, nhưng chỉ một lần. Có ${ld} thang, ${sk} rắn.`, `Each throw moves 1 to 6 squares. Stopping on a ladder or snake you <b>must follow it</b>, but only once. There ${ld === 1 ? "is 1 ladder" : `are ${ld} ladders`} and ${sk} snake${es(sk)}.`], { L: -1 });
    push(0, answer < 0 ? ["Không tới được: −1", "Out of reach: −1"] : [`Ít nhất: ${num(answer)} lượt`, `At least: ${numE(answer)} throw${es(answer)}`], answer < 0 ? ["Rắn luôn kéo về, không ra khỏi được.", "The snakes always pull you back."] : [P.length <= 6 ? `Dừng ở: 1 → ${P.map((p) => (p[1] === p[2] ? p[2] : `${p[1]} (tới ${p[2]})`)).join(" → ")}.` : "Xem các bước sau.", P.length <= 6 ? `Stops: 1 → ${P.map((p) => (p[1] === p[2] ? p[2] : `${p[1]} (to ${p[2]})`)).join(" → ")}.` : "See the next steps."], { L: -1, p: 1 });
    push(1, ["Mỗi lượt đi xa nhất có thể?", "Go as far as possible each throw?"], answer > 0 && gt > answer ? [`Mất ${gt < 50 ? `<b>${gt}</b> lượt` : "mãi không tới"}, nhiều hơn cần thiết. Có khi dừng gần hơn lại gặp được thang tốt.`, `That takes ${gt < 50 ? `<b>${gt}</b> throws` : "forever"}, more than needed. Stopping short may meet a better ladder.`] : ["Lần này không hơn không kém, nhưng có khi dừng gần hơn lại gặp được thang tốt. Rắn còn kéo lùi nên không tính lần lượt từng ô được.", "No difference here, but stopping short may meet a better ladder. Snakes also lead back, so going square by square does not work."], { L: -1 });
    push(2, ["Lan ra theo từng lượt", "Spread out throw by throw"], ["Lượt nào cũng <b>tốn như nhau</b>. Vậy tìm mọi ô tới được sau 1 lượt, rồi sau 2 lượt… Ô cuối xuất hiện lần đầu ở lượt nào thì đó là đáp án.", "Every throw <b>costs the same</b>. So find all squares reached after 1 throw, then after 2… The last square's first appearance gives the answer."], { L: 0, lines: [0] });
    if (sm) for (let l = 1; l <= Math.min(top, 7); l++) { const jw = Ls[l].filter((e) => vi[e] !== e); push(2, [`Sau ${l} lượt: thêm ${Ls[l].length} ô`, `After ${l} throw${es(l)}: ${Ls[l].length} more`], [`Mới tới: ${ls(Ls[l])}.${jw.length ? ` Trong đó ${jw.map((e) => `${vi[e]} → ${e}`).join(", ")} nhờ rắn hoặc thang.` : ""}`, `New: ${ls(Ls[l])}.${jw.length ? ` Of these ${jw.map((e) => `${vi[e]} → ${e}`).join(", ")} by snake or ladder.` : ""}`], { L: l, lines: jw.length ? [1, 3, 4, 5] : [1, 3, 5] }); } else push(2, ["Lan ra từng lượt", "Throw after throw"], [`${num(N)} ô.`, `${numE(N)} squares.`], { L: 0, lines: [1, 2, 3, 4, 5] });
    if (answer < 0) push(2, ["Hết ô mới mà chưa tới", "No new squares, not there yet"], ["Hàng đợi rỗng: trả về <b>−1</b>.", "The queue is empty: return <b>−1</b>."], { L: top, lines: [6] });
    end([answer < 0 ? "Không tới được: <b>−1</b>." : `Ít nhất <b>${num(answer)}</b> lượt.`, answer < 0 ? "Out of reach: <b>−1</b>." : `At least <b>${numE(answer)}</b> throw${es(answer)}.`], ["Mỗi ô vào hàng một lần, có 6 cách đi: <b>O(n²)</b>.", "Each square enters the queue once, with 6 moves: <b>O(n²)</b>."], ["\"Ít bước nhất\", bước nào cũng giá như nhau → <b>lan theo từng lớp (BFS)</b>.", "\"Fewest steps\" with equal cost per step → <b>spread layer by layer (BFS)</b>."], { L: top, p: 1 });
    return { answer, steps, n, J, d: sm ? d : [], P: sm ? P : [], sm, no: answer < 0, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { n, J, d, P, sm, no, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(bàn cờ quá lớn để vẽ)", "(board too large to draw)"]); else { const s = Math.min(54, (W - 12) / n, 270 / n), x0 = W / 2 - (n * s) / 2, y0 = y + 4, C = (q) => { const a = Math.floor((q - 1) / n), c = (q - 1) % n; return [x0 + ((a % 2 ? n - 1 - c : c) + 0.5) * s, y0 + (n - 1 - a + 0.5) * s]; }, K = ["soft", "g0", "g1", "g3", "g4", "g2"], on = new Set(st.p ? [1, ...P.flatMap((p) => [p[1], p[2]])] : []); for (let q = 1; q <= n * n; q++) { const [a, b] = C(q), v = st.L >= 0 && d[q] >= 0 && d[q] <= st.L; g.box("c" + q, a, b, s - 3, s - 3, { r: 5, c: v ? K[d[q] % 6] : on.has(q) ? "g2" : "line", fill: v || on.has(q) ? "tint" : "pane", on: on.has(q) || (st.L > 0 && d[q] === st.L), layer: 0 }); g.text("t" + q, a - s / 2 + 5, b - s / 2 + 12, String(q), { size: 12, bold: v, c: v ? "ink" : "soft", a: "start" }); if (v) g.text("d" + q, a + s / 2 - 6, b + s / 2 - 12, String(d[q]), { size: 14, bold: true, c: K[d[q] % 6], a: "end" }); } Object.keys(J).forEach((k) => { const [a, b] = C(+k), [e, f] = C(J[k]), L = Math.hypot(e - a, f - b) || 1; g.line("j" + k, a, b, e - ((e - a) / L) * 6, f - ((f - b) / L) * 6, { c: J[k] > +k ? "g2" : "red", w: 3, arrow: true, layer: 1, dim: st.p && !P.some((p) => p[1] === +k && p[2] === J[k]) }); }); y = y0 + n * s + 8; note("lg", st.L >= 0 ? ["số lớn ở góc dưới: số lượt", "lower corner: number of throws"] : ["xanh: thang, đỏ: rắn", "green: ladder, red: snake"], { size: 12.5, c: "soft" }); }
    if (st.done) ans(no ? ["−1", "−1"] : [`${out} lượt`, `${outE} throw${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
