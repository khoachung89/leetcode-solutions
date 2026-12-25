const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2155, All Divisions With the Highest Score of a Binary Array. Moving the cut one step to the right moves exactly one number to the other side. A 0 gains a point, a 1 loses one, so the score is simply updated along the way. Viewers play, pause, step or scrub, switch language, change speed and try random short rows of 0 and 1.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[0, 0, 1, 0, 1, 1, 0]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[0, 0, 1, 0]] },
    ex1: { name: ["Toàn số 1", "Only ones"], input: [[1, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 10), () => r(0, 1))];
  },
  code: [
    ["điểm = tổng số số 1          (cắt ở 0: mọi số nằm bên phải)", "score = number of ones          (cut at 0: everything is on the right)"],
    ["với mỗi vị trí i:", "for each position i:"],
    ["    nums[i] = 0:   điểm += 1;       nums[i] = 1:   điểm −= 1", "    nums[i] = 0:   score += 1;       nums[i] = 1:   score −= 1"],
    ["    điểm cao hơn kỷ lục:   danh sách = [i + 1];       bằng kỷ lục:   thêm i + 1", "    above the record:   list = [i + 1];       equal to it:   append i + 1"],
    ["trả về danh sách", "return the list"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, P = [A.reduce((a, b) => a + b, 0)], sm = n <= 11, T = []; let best = P[0], answer = [0]; A.forEach((x, i) => { const s = P[i] + (x ? -1 : 1); P.push(s); const up = s > best, eq = s === best; if (up) { best = s; answer = [i + 1]; } else if (eq) answer.push(i + 1); if (sm) T.push({ i, x, s, up, eq, best, W: [...answer] }); }); const o0 = P[0], c0 = answer[0], zl = A.slice(0, c0).filter((v) => !v).length, ls = answer.slice(0, 8).join(", ") + (answer.length > 8 ? ", …" : "");
    push(0, ["Cắt mảng ở đâu được nhiều điểm nhất?", "Where does a cut score best?"], ["Điểm = số số <b>0 bên trái</b> + số số <b>1 bên phải</b>. Tìm mọi chỗ cắt đạt điểm cao nhất.", "Score = <b>zeros on the left</b> + <b>ones on the right</b>. Find every cut with the highest score."], { c: c0 });
    push(0, [`Cao nhất ${num(best)} điểm, cắt ở ${ls}`, `Best is ${numE(best)}, at ${ls}`], [`Ví dụ cắt ở ${num(c0)}: ${num(zl)} số 0 bên trái, ${num(best - zl)} số 1 bên phải.`, `For example at ${numE(c0)}: ${numE(zl)} zero${es(zl)} on the left, ${numE(best - zl)} one${es(best - zl)} on the right.`], { c: c0, k: n + 1, W: answer.slice(0, 20) });
    push(1, ["Đếm lại cho mỗi chỗ cắt?", "Count again for every cut?"], [`${num(n + 1)} chỗ cắt × ${num(n)} số. Với 100 nghìn số là <b>10¹⁰</b> lần đếm.`, `${numE(n + 1)} cuts × ${numE(n)} numbers. With 100 thousand it is <b>10¹⁰</b> looks.`], { c: c0 });
    push(2, ["Dời một bước, chỉ một số đổi bên", "One step moves just one number"], ["Số <b>0</b> sang trái: thêm 1 điểm. Số <b>1</b> sang trái: mất 1 điểm.", "A <b>0</b> going left: one point more. A <b>1</b> going left: one point less."], { c: 0 });
    push(2, [`Cắt ở 0: ${num(o0)} điểm`, `Cut at 0: ${numE(o0)} point${es(o0)}`], ["Mọi số nằm bên phải, nên điểm là số lượng số 1.", "Everything is on the right, so the score is the number of ones."], { c: 0, k: 1, W: [0], lines: [0] });
    if (sm) T.forEach((t) => push(2, [`Cắt ở ${t.i + 1}: ${t.s} điểm`, `Cut at ${t.i + 1}: ${t.s} point${es(t.s)}`], [`Số ${t.x} sang trái: ${t.x ? "−1" : "+1"}. ${t.up ? "<b>Kỷ lục mới</b>, làm lại danh sách." : t.eq ? "<b>Bằng kỷ lục</b>, thêm vào danh sách." : ""}`, `A ${t.x} moves left: ${t.x ? "−1" : "+1"}. ${t.up ? "<b>A new record</b>, restart the list." : t.eq ? "<b>Equal to the record</b>, append it." : ""}`], { c: t.i + 1, k: t.i + 2, W: t.W, m: t.i, lines: t.up || t.eq ? [1, 2, 3] : [1, 2] })); else push(2, ["Cập nhật từng bước", "Update step by step"], ["Mỗi bước một phép cộng hoặc trừ.", "One addition or subtraction per step."], { lines: [1, 2, 3] });
    end([`Các chỗ cắt tốt nhất: <b>${ls}</b>.`, `The best cuts: <b>${ls}</b>.`], ["Hai lượt duyệt: <b>O(n)</b>.", "Two passes: <b>O(n)</b>."], ["Hai trạng thái kề nhau gần giống nhau? Chỉ tính <b>phần thay đổi</b>.", "Neighbouring states nearly equal? Compute only <b>the change</b>."], { c: c0, k: n + 1, W: answer.slice(0, 20), lines: [4] });
    return { answer, steps, A: sm ? A : [], P: sm ? P : [], sm, ls, answer };
  },

  draw(st, g, { A, P, sm, ls }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá dài để vẽ)", "(array too long to draw)"]); else { const n = A.length, s = Math.min(42, (W - 34) / n), x0 = W / 2 - (s * n) / 2, C = (c) => x0 + c * s, ya = y + 32, W0 = st.W || []; A.forEach((v, i) => { const L = i < st.c, ok = L ? v === 0 : v === 1; g.box("a" + i, x0 + (i + 0.5) * s, ya, s - 8, 36, { t: String(v), size: 18, bold: true, r: 6, c: ok ? "g2" : "soft", ink: ok ? undefined : "soft", fill: ok ? "tint" : "pane", on: st.m === i }); }); g.line("ct", C(st.c), ya - 28, C(st.c), ya + 28, { c: "red", w: 3.2, layer: 2 }); const mx = Math.max(...P), mn = Math.min(...P), u = Math.min(20, 110 / Math.max(1, mx - mn)), yt = ya + 62, Y = (v) => yt + (mx - v) * u, yb = Y(mn) + 20; g.line("ax", C(0) - 8, yb, C(n) + 8, yb, { c: "soft", w: 1.6 }); P.forEach((v, c) => { const on = c < (st.k || 0), w = W0.includes(c), cur = st.k && c === st.c; if (on && c) g.line("p" + c, C(c - 1), Y(P[c - 1]), C(c), Y(v), { c: "g0", w: 2.4 }); if (on) g.box("d" + c, C(c), Y(v), 22, 22, { t: String(v), size: 13, bold: true, r: 11, c: w ? "g2" : "g0", fill: w ? "solid" : "tint", on: cur }); g.text("x" + c, C(c), yb + 13, String(c), { size: 13, bold: w, c: w ? "g2" : "soft" }); }); y = yb + 28; note("lg", ["điểm của từng chỗ cắt", "the score of each cut"], { size: 12.5, c: "soft" }); }
    if (st.done) ans([`cắt ở ${ls}`, `cut at ${ls}`]);
    g.text("floor", 0, y, "");
  },
};
