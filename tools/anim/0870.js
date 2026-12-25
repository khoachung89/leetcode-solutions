const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 870, Advantage Shuffle. Meet the strongest opponent first. If our strongest beats it, send it; otherwise that fight is lost anyway, so give up our weakest there. Viewers play, pause, step or scrub, switch language, change speed and try random two rows of up to seven numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[8, 2, 11, 7, 5], [10, 3, 12, 6, 7]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 7, 11, 15], [1, 10, 4, 11]] },
    ex1: { name: ["Có trận chắc chắn thua", "Some fights are lost"], input: [[12, 24, 8, 32], [13, 25, 32, 11]] },
  },
  expected: (c) => (c.output && c.output["$check"] ? undefined : c.output),
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 7); return [arr(n, () => r(1, 15)), arr(n, () => r(1, 15))];
  },
  code: [
    ["xếp quân ta tăng dần", "sort our numbers ascending"],
    ["yếu = đầu hàng, mạnh = cuối hàng", "weak = first, strong = last"],
    ["với từng đối thủ, từ mạnh nhất:", "for each opponent, strongest first:"],
    ["    nếu quân mạnh nhất của ta thắng:     cử nó, mạnh lùi", "    if our strongest wins:     send it, strong moves back"],
    ["    ngược lại:     hy sinh quân yếu nhất, yếu tiến", "    otherwise:     give up our weakest, weak moves on"],
    ["trả về cách xếp", "return the arrangement"],
  ],

  record([A, B]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, S = [...A].sort((a, b) => a - b), O = B.map((_, i) => i).sort((a, b) => B[b] - B[a]), answer = Array(n).fill(0), slot = Array(n).fill(-1), T = []; let lo = 0, hi = n - 1, win = 0; for (const i of O) { const w = S[hi] > B[i], q = w ? hi-- : lo++; answer[i] = S[q]; slot[q] = i; if (w) win++; if (n <= 8) T.push({ i, q, w, win, slot: [...slot], big: S[w ? q : hi] }); } const SB = [...B].sort((a, b) => a - b); let p = 0; for (const v of S) if (v > SB[p]) p++; if (p !== win) throw new Error("wins"); const sm = n <= 8 && Math.max(...A, ...B) < 1000, rk = Array(n).fill(0); [...O].reverse().forEach((i, k) => { rk[k] = i; }); const naive = rk.reduce((a, i, k) => a + (S[k] > B[i] ? 1 : 0), 0);
    push(0, ["Xếp quân để thắng nhiều trận nhất", "Line up to win the most fights"], [`Hai hàng, mỗi hàng ${num(n)} số. Đối thủ đứng yên, ta <b>được đổi chỗ</b> quân mình. Số ta <b>lớn hơn hẳn</b> số đối diện là thắng. Xếp sao cho thắng nhiều nhất?`, `Two rows of ${numE(n)} number${es(n)}. The opponents stand still, we may <b>reorder</b> ours. A number <b>strictly larger</b> than the one it faces wins. How do we win the most?`], { slot: null });
    push(0, [`Thắng được ${num(win)} trong ${num(n)} trận`, `${numE(win)} of ${numE(n)} fight${es(n)} can be won`], ["Đây là một cách xếp tốt nhất.", "Here is one best arrangement."], { slot });
    push(1, ["Yếu gặp yếu, mạnh gặp mạnh?", "Weak meets weak, strong meets strong?"], naive < win ? [`Xếp theo thứ hạng như vậy chỉ thắng <b>${num(naive)}</b> trận, trong khi có thể thắng ${num(win)}: mỗi quân đều <b>thua sát nút</b>.`, `Matching by rank wins only <b>${numE(naive)}</b>, while ${numE(win)} are possible: each one <b>loses narrowly</b>.`] : ["Ở đây không thiệt, nhưng xếp theo thứ hạng có thể khiến quân nào cũng <b>thua sát nút</b>.", "No harm here, but matching by rank can make every one <b>lose narrowly</b>."], { slot: rk, nv: 1 });
    push(2, ["Nhìn đối thủ mạnh nhất trước", "Look at the strongest opponent first"], ["Quân mạnh nhất của ta thắng được thì <b>cử luôn</b>. Nếu nó cũng thua thì <b>chẳng ai thắng nổi</b>, vậy đưa quân yếu nhất ra chịu trận, để dành quân mạnh.", "If our strongest wins, <b>send it</b>. If even it loses, <b>nobody could win</b>, so give up our weakest there and save the strong ones."], { slot: Array(n).fill(-1), lines: [0, 1] });
    if (sm) T.forEach((t) => push(2, t.w ? [`Đối thủ ${B[t.i]}: cử ${S[t.q]}, thắng`, `Opponent ${B[t.i]}: send ${S[t.q]}, a win`] : [`Đối thủ ${B[t.i]}: hy sinh ${S[t.q]}`, `Opponent ${B[t.i]}: give up ${S[t.q]}`], t.w ? [`${S[t.q]} là quân mạnh nhất còn lại và ${S[t.q]} > ${B[t.i]}. Đã thắng ${t.win} trận.`, `${S[t.q]} is our strongest left and ${S[t.q]} > ${B[t.i]}. ${t.win} won so far.`] : [`Quân mạnh nhất còn lại là ${t.big}, không lớn hơn ${B[t.i]}. Trận này thua chắc, dùng quân yếu nhất.`, `Our strongest left is ${t.big}, not above ${B[t.i]}. This one is lost, so use the weakest.`], { slot: t.slot, i: t.i, q: t.q, lines: t.w ? [2, 3] : [2, 4] })); else push(2, ["Lần lượt từng đối thủ", "One opponent after another"], [`Thắng ${num(win)} trận.`, `${numE(win)} won.`], { slot: null, lines: [2, 3, 4] });
    end([sm ? `<b>[${answer.join(", ")}]</b>, thắng ${win} trận.` : `Thắng <b>${num(win)}</b> trận.`, sm ? `<b>[${answer.join(", ")}]</b>, winning ${win}.` : `<b>${numE(win)}</b> won.`], ["Sắp xếp hai hàng rồi đi một lượt: <b>O(n log n)</b>.", "Sort both rows, then one pass: <b>O(n log n)</b>."], ["Trận <b>chắc chắn thua</b> thì dùng quân yếu nhất: thua một trận để giữ sức cho những trận khác.", "Spend the weakest on a <b>sure loss</b>: lose one to keep strength for the others."], { slot });
    return { answer, steps, S: sm ? S : [], B: sm ? B : [], n, win, sm, answer };
  },

  draw(st, g, { S, B, n, win, sm, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(hàng quá dài để vẽ)", "(rows too long to draw)"]); else { const sw = 62, u = Math.min(42, (W - sw - 8) / n), x0 = sw + (W - sw - 8 - n * u) / 2, X = (i) => x0 + (i + 0.5) * u, y1 = y + 20, y2 = y1 + 50, y3 = y2 + 66, h = 34, sl = st.slot || Array(n).fill(-1), at = Array(n).fill(-1); sl.forEach((i, q) => { if (i >= 0) at[i] = q; }); g.text("l1", x0 - 8, y1, ["đối thủ", "theirs"], { size: 13, c: "soft", a: "end" }); g.text("l2", x0 - 8, y2, ["xếp ra", "placed"], { size: 13, c: "soft", a: "end" }); g.text("l3", x0 - 8, y3, ["quân ta", "ours"], { size: 13, c: "soft", a: "end" }); B.forEach((v, i) => { const q = at[i], w = q >= 0 && S[q] > v; g.box("b" + i, X(i), y1, u - 5, h, { t: String(v), size: 16, bold: true, r: 7, c: st.i === i ? "g1" : "soft", fill: "tint", on: st.i === i }); g.box("s" + i, X(i), y2, u - 5, h, { r: 7, c: "line", fill: "none", dash: true, layer: 0 }); g.box("t" + i, X(i), y3, u - 5, h, { r: 7, c: "line", fill: "none", dash: true, layer: 0 }); if (q >= 0) g.text("m" + i, X(i), y2 + 27, w ? "✓" : "✗", { size: 14, bold: true, c: w ? "g2" : "red" }); }); S.forEach((v, q) => { const i = sl[q], w = i >= 0 && v > B[i]; g.box("q" + q, i >= 0 ? X(i) : X(q), i >= 0 ? y2 : y3, u - 5, h, { t: String(v), size: 16, bold: true, r: 7, c: i < 0 ? "g0" : w ? "g2" : "red", fill: "tint", on: st.q === q, layer: 2 }); }); y = y3 + h / 2 + 8; const wn = at.reduce((a, q, i) => a + (q >= 0 && S[q] > B[i] ? 1 : 0), 0); note("wn", [`thắng: ${wn}`, `won: ${wn}`], { size: 14, bold: true, c: st.nv && wn < win ? "red" : "g2" }); }
    if (st.done) ans([`thắng ${win} trong ${n} trận`, `${win} of ${n} won`]);
    g.text("floor", 0, y, "");
  },
};
