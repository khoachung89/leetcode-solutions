const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 406, Queue Reconstruction by Height. Short people are invisible to tall ones. Place the tallest first; when somebody joins, everyone already in line is at least as tall, so slot k is exactly right and nobody shorter can spoil it later. Viewers play, pause, step or scrub, switch language, change speed and try random queues of three to seven people.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[6, 3], [5, 0], [8, 1], [3, 3], [6, 1], [8, 0]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[7, 0], [4, 4], [7, 1], [5, 0], [6, 1], [5, 2]]] },
    ex1: { name: ["Cao bằng nhau", "All the same height"], input: [[[5, 2], [5, 0], [5, 1]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const H = arr(r(3, 7), () => r(2, 9)), P = H.map((h, i) => [h, H.slice(0, i).filter((x) => x >= h).length]); for (let i = P.length - 1; i > 0; i--) { const j = r(0, i); [P[i], P[j]] = [P[j], P[i]]; } return [P];
  },
  code: [
    ["xếp người CAO trước; cao bằng nhau thì k nhỏ trước", "sort the TALLEST first; equal heights by smaller k first"],
    ["hàng = rỗng", "queue = empty"],
    ["với mỗi người [h, k]:", "for each person [h, k]:"],
    ["    chèn vào vị trí thứ k của hàng", "    insert at position k of the queue"],
    ["trả về hàng", "return queue"],
  ],

  record([P]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = P.length, O = P.map((_, i) => i).sort((a, b) => P[b][0] - P[a][0] || P[a][1] - P[b][1]), S = [], q = []; O.forEach((i) => { q.splice(P[i][1], 0, i); S.push({ i, q: [...q] }); }); const answer = q.map((i) => P[i]); answer.forEach(([h, k], i) => { if (answer.slice(0, i).filter((x) => x[0] >= h).length !== k) throw new Error("bad queue"); }); const U = []; [...O].reverse().forEach((i) => U.splice(P[i][1], 0, i)); const bad = U.findIndex((i, j) => U.slice(0, j).filter((x) => P[x][0] >= P[i][0]).length !== P[i][1]), sm = n <= 9 && Math.max(...P.map((p) => p[0])) <= 12, F = P.map((_, i) => i), s2 = (i) => `[${num(P[i][0])}, ${P[i][1]}]`, e2 = (i) => `[${numE(P[i][0])}, ${P[i][1]}]`, fc = (() => { let f = 1; for (let i = 2; i <= Math.min(n, 12); i++) f *= i; return f; })(), bi = bad >= 0 ? U[bad] : -1, bk = bad >= 0 ? U.slice(0, bad).filter((x) => P[x][0] >= P[bi][0]).length : 0;
    push(0, ["Dựng lại hàng người đã bị xáo trộn", "Rebuild a shuffled line of people"], ["Mỗi người nhớ <b>[chiều cao, k]</b>: có đúng <b>k</b> người đứng trước <b>cao bằng hoặc hơn</b> mình. Hàng ban đầu thế nào?", "Each person remembers <b>[height, k]</b>: exactly <b>k</b> people in front are <b>as tall or taller</b>. What was the original line?"], { q: [], w: F });
    push(0, ["Hàng ban đầu", "The original line"], [sm ? `${answer.slice(0, 7).map((_, j) => s2(q[j])).join(", ")}${n > 7 ? ", …" : ""}` : `${num(n)} người.`, sm ? `${answer.slice(0, 7).map((_, j) => e2(q[j])).join(", ")}${n > 7 ? ", …" : ""}` : `${numE(n)} people.`], { q, w: [], ok: 1 });
    push(1, ["Xếp người thấp vào trước?", "Place the shortest people first?"], bad >= 0 && sm ? [`Người cao chèn vào sau làm <b>hỏng</b> số k của người thấp. Ở đây ${s2(bi)} cần ${P[bi][1]} người cao hơn hoặc bằng ở trước mà lại có <b>${bk}</b>.`, `Taller people who join later <b>spoil</b> the k of shorter ones. Here ${e2(bi)} needs ${P[bi][1]} in front but has <b>${bk}</b>.`] : [`Người cao chèn vào sau sẽ làm <b>hỏng</b> số k của người thấp. Còn thử mọi cách xếp thì có tới ${n <= 12 ? num(fc) : num(n) + "!"} cách.`, `Taller people who join later <b>spoil</b> the k of shorter ones. And trying all orders means ${n <= 12 ? numE(fc) : numE(n) + "!"} of them.`], bad >= 0 && sm ? { q: U, w: [], bad: bi } : { q: [], w: F });
    push(2, ["Người thấp vô hình với người cao", "Short people are invisible to tall ones"], ["Số k chỉ đếm người <b>cao bằng hoặc hơn</b>, nên người thấp chen vào đâu cũng không ảnh hưởng. Vậy xếp <b>người cao trước</b>; cao bằng nhau thì k nhỏ trước.", "k only counts people <b>as tall or taller</b>, so a shorter one may step in anywhere. So place <b>the tallest first</b>, and equal heights by smaller k."], { q: [], w: O, lines: [0, 1] });
    if (sm) S.forEach((t, j) => { const [h, k] = P[t.i], aft = t.q.length - 1 - k; push(2, [`${s2(t.i)}: chèn vào vị trí ${k}`, `${e2(t.i)}: insert at position ${k}`], [j === 0 ? "Người đầu tiên vào hàng trống." : `Ai trong hàng cũng cao từ ${num(h)} trở lên, nên đứng sau đúng <b>${k}</b> người là chuẩn.${aft ? ` ${aft} người phía sau lùi một chỗ.` : ""}`, j === 0 ? "The first one joins an empty line." : `Everyone in line is at least ${numE(h)} tall, so standing behind exactly <b>${k}</b> is right.${aft ? ` ${aft} behind step${aft === 1 ? "s" : ""} back.` : ""}`], { q: t.q, w: O.slice(j + 1), c: t.i, lines: [2, 3] }); }); else push(2, ["Chèn lần lượt từng người", "Insert them one by one"], [`${num(n)} lần chèn.`, `${numE(n)} insertions.`], { q: [], w: F, lines: [2, 3] });
    end(["Mọi số k đều đúng.", "Every k is right."], ["Mỗi lần chèn đẩy nhiều nhất n người: <b>O(n²)</b>.", "Each insertion moves at most n people: <b>O(n²)</b>."], ["Chọn <b>thứ tự làm</b> sao cho việc làm sau không phá việc làm trước.", "Choose an <b>order of work</b> in which later steps cannot undo earlier ones."], { q, w: [], ok: 1 });
    return { answer, steps, P: sm ? P : [], n, sm, mh: Math.max(...P.map((p) => p[0])), answer };
  },

  draw(st, g, { P, n, sm, mh }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    if (!sm) note("b", ["(hàng quá dài để vẽ)", "(line too long to draw)"]); else { const cw = Math.min(50, (W - 6) / n), x0 = (W - n * cw) / 2, X = (i) => x0 + (i + 0.5) * cw, bw = cw - 8, yt = y + 36, hx = 118, yb = yt + 50 + hx; if (st.w.length) g.text("wl", W / 2, y + 14, g.t(["đang chờ: chiều cao, k", "waiting: height, k"]), { size: 13, c: "soft" }); st.w.forEach((i, j) => g.box("w" + i, X(j + n - st.w.length), yt + 6, cw - 5, 27, { t: `${P[i][0]}, ${P[i][1]}`, size: Math.max(11.5, Math.min(15, cw * 0.34)), bold: true, r: 6, c: "g3", fill: "tint" })); g.line("fl", x0 - 2, yb, x0 + n * cw + 2, yb, { c: "ink", w: 2 }); st.q.forEach((i, j) => { const [h, k] = P[i], hh = 24 + ((hx - 24) * h) / mh, me = st.c === i, bd = st.bad === i, pos = st.c != null ? st.q.indexOf(st.c) : -1, fr = pos >= 0 && j < pos; const see = st.bad != null && j < st.q.indexOf(st.bad) && h >= P[st.bad][0]; g.box("p" + i, X(j), yb - hh / 2 - 1, bw, hh, { t: String(h), size: 17, bold: true, r: 6, c: bd ? "red" : me ? "g1" : fr || see || st.ok ? "g2" : "g0", fill: me || bd ? "solid" : "tint" }); g.text("k" + i, X(j), yb + 14, `k ${k}`, { size: 13.5, bold: me || bd, c: bd ? "red" : me ? "g1" : "soft" }); }); y = yb + 28; }
    g.text("floor", 0, y, "");
  },
};
