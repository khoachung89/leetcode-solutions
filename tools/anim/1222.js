const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1222, Queens That Can Attack the King. Do not ask each queen whether she reaches the king. Stand on the king and look out in 8 directions; the first queen on each line is the one that attacks. Viewers play, pause, step or scrub, switch language, change speed and try random boards with queens.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[3, 1], [3, 0], [1, 4], [6, 7], [5, 2], [0, 6], [7, 4], [5, 4], [2, 0]], [3, 4]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[0, 1], [1, 0], [4, 0], [0, 4], [3, 3], [2, 4]], [0, 0]] },
    ex1: { name: ["Không ai chiếu vua", "No attack"], input: [[[5, 6]], [0, 0]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const s = new Set(), k = [r(0, 7), r(0, 7)], o = []; for (let q = r(1, 14); q--;) { const p = [r(0, 7), r(0, 7)]; if (p[0] === k[0] && p[1] === k[1]) continue; if (s.has(p.join())) continue; s.add(p.join()); o.push(p); } if (!o.length) o.push([(k[0] + 3) % 8, k[1]]); return [o, k];
  },
  code: [
    ["tập hợp các ô có hậu", "a set of the cells holding queens"],
    ["với mỗi hướng trong 8 hướng:", "for each of the 8 directions:"],
    ["    đi từ vua ra từng ô một", "    walk out from the king cell by cell"],
    ["    gặp ô có hậu:     ghi lại,     dừng hướng này          (hậu phía sau bị chắn)", "    a queen is met:     record her,     stop this direction          (those behind are blocked)"],
    ["    ra khỏi bàn cờ:     dừng", "    off the board:     stop"],
    ["trả về các hậu đã ghi", "return the queens recorded"],
  ],

  record([Q, K]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const S = new Set(Q.map((q) => q.join())), answer = [], T = [], nm = { "-1,-1": ["Chéo lên trái", "Up-left"], "-1,0": ["Lên trên", "Up"], "-1,1": ["Chéo lên phải", "Up-right"], "0,-1": ["Sang trái", "Left"], "0,1": ["Sang phải", "Right"], "1,-1": ["Chéo xuống trái", "Down-left"], "1,0": ["Xuống dưới", "Down"], "1,1": ["Chéo xuống phải", "Down-right"] }; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { if (!a && !b) continue; let x = K[0] + a, z = K[1] + b, hit = null, c = 0, ex = [K[0], K[1]]; while (x >= 0 && x < 8 && z >= 0 && z < 8) { c++; ex = [x, z]; if (S.has([x, z].join())) { hit = [x, z]; break; } x += a; z += b; } let bh = 0; if (hit) { answer.push(hit); x += a; z += b; while (x >= 0 && x < 8 && z >= 0 && z < 8) { if (S.has([x, z].join())) bh++; x += a; z += b; } } T.push({ n: nm[a + "," + b], hit, c, ex, bh, a: answer.length }); } const al = Q.filter(([x, z]) => x === K[0] || z === K[1] || Math.abs(x - K[0]) === Math.abs(z - K[1])).length;
    push(0, [`${num(Q.length)} quân hậu và một vua`, `${numE(Q.length)} queen${es(Q.length)} and one king`], ["Hậu (H) đánh theo hàng, cột và đường chéo, nhưng <b>không đi xuyên</b> qua quân khác. Hậu nào đang chiếu vua (V)?", "Queens (Q) attack along rows, columns and diagonals but <b>not through</b> another piece. Which ones attack the king (K)?"], { k: 0 });
    push(0, [`${num(answer.length)} quân đang chiếu`, `${numE(answer.length)} attack${answer.length === 1 ? "s" : ""}`], [answer.length ? answer.map((p) => `(${p.join(", ")})`).join(" ") : "Trả về danh sách rỗng.", answer.length ? answer.map((p) => `(${p.join(", ")})`).join(" ") : "Return an empty list."], { k: 0 });
    push(1, ["Xét từng quân hậu?", "Check each queen?"], al > answer.length ? [`Có ${num(al)} quân thẳng hàng với vua, nhưng ${num(al - answer.length)} quân <b>bị chắn</b>. Với mỗi quân lại phải dò mọi quân khác xem ai chắn.`, `${numE(al)} are in line with the king, but ${numE(al - answer.length)} ${al - answer.length === 1 ? "is" : "are"} <b>blocked</b>. For each queen, all others must be checked for blocking.`] : ["Thẳng hàng chưa đủ, còn phải dò mọi quân khác xem có ai <b>chắn giữa</b> không.", "Being in line is not enough; all others must be checked for <b>standing between</b>."], { k: 0, al: 1 });
    push(2, ["Đứng ở vua mà nhìn ra", "Look out from the king"], ["Hậu chiếu được vua thì nằm trên một trong <b>8 hướng</b> từ vua. Mỗi hướng chỉ quân <b>gần nhất</b> là chiếu được.", "An attacking queen lies on one of <b>8 directions</b> from the king. In each, only the <b>nearest</b> attacks."], { k: 0, lines: [0] });
    T.forEach((t, i) => push(2, t.hit ? [`${t.n[0]}: gặp hậu ở (${t.hit.join(", ")})`, `${t.n[1]}: a queen at (${t.hit.join(", ")})`] : [`${t.n[0]}: không có ai`, `${t.n[1]}: nobody`], t.hit ? [t.bh ? `Ghi lại và dừng. ${num(t.bh)} quân phía sau bị chắn.` : "Ghi lại và dừng.", t.bh ? `Record her and stop. ${numE(t.bh)} behind ${t.bh === 1 ? "is" : "are"} blocked.` : "Record her and stop."] : [t.c ? `Đi ${num(t.c)} ô thì tới mép bàn cờ.` : "Vua đứng sát mép, không có ô nào.", t.c ? `The edge comes after ${numE(t.c)} cell${es(t.c)}.` : "The king is at the edge; no cell there."], { k: i + 1, lines: t.hit ? [1, 2, 3] : [1, 2, 4] }));
    end([`<b>${num(answer.length)}</b> quân hậu chiếu vua.`, `<b>${numE(answer.length)}</b> queen${es(answer.length)} attack${answer.length === 1 ? "s" : ""}.`], ["8 hướng, mỗi hướng tối đa 7 ô, cộng thời gian ghi vị trí: <b>O(số hậu)</b>.", "8 directions of at most 7 cells, plus storing the positions: <b>O(queens)</b>."], ["Nhiều thứ cùng nhắm vào một điểm? Hãy <b>nhìn ngược từ điểm đó</b> ra.", "Many things aim at one point? <b>Look back from that point</b> instead."], { k: 8, lines: [5] });
    return { answer, steps, Q, K, T, out: num(answer.length), outE: numE(answer.length), answer };
  },

  draw(st, g, { Q, K, T, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const c = Math.min(37, (W - 26) / 8), x0 = W / 2 - 4 * c + 8, y0 = y + 14, X = (j) => x0 + (j + 0.5) * c, Y = (i) => y0 + (i + 0.5) * c, found = T.slice(0, st.k).filter((t) => t.hit).map((t) => t.hit.join()), cur = T[st.k - 1]; for (let i = 0; i < 8; i++) { g.text("r" + i, x0 - 12, Y(i), String(i), { size: 11.5, c: "soft" }); g.text("k" + i, X(i), y0 - 8, String(i), { size: 11.5, c: "soft" }); for (let j = 0; j < 8; j++) g.box("b" + i + "_" + j, X(j), Y(i), c - 1, c - 1, { t: "", r: 3, c: "line", fill: (i + j) % 2 ? "tint" : "pane", layer: 0 }); } T.slice(0, st.k).forEach((t, z) => { if (t.c) g.line("ray" + z, X(K[1]), Y(K[0]), X(t.ex[1]), Y(t.ex[0]), { c: t.hit ? "g2" : "soft", w: z === st.k - 1 && !st.done ? 5 : 2.4, dash: !t.hit, layer: 1 }); }); Q.forEach(([a, b], i) => { const f = found.includes(a + "," + b), al = st.al && (a === K[0] || b === K[1] || Math.abs(a - K[0]) === Math.abs(b - K[1])); g.box("q" + i, X(b), Y(a), c - 8, c - 8, { t: g.t(["H", "Q"]), size: 14.5, bold: true, r: (c - 8) / 2, c: f ? "g2" : al ? "g1" : st.k === 8 ? "soft" : "g3", fill: f ? "solid" : "tint", on: !!(cur && !st.done && cur.hit && cur.hit[0] === a && cur.hit[1] === b), layer: 2 }); }); g.box("kg", X(K[1]), Y(K[0]), c - 6, c - 6, { t: g.t(["V", "K"]), size: 15.5, bold: true, r: 8, c: "g1", fill: "solid", layer: 2 }); y = y0 + 8 * c + 8;
    if (st.done) ans([`${out} quân hậu`, `${outE} queen${answer.length === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
