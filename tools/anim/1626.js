const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1626, Best Team With No Conflicts. Line the players up by age, and by score within the same age. A team without conflict is then simply a run of scores that never goes down, so look for the one with the largest sum. Viewers play, pause, step or scrub, switch language, change speed and try random scores and ages.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 9, 3, 8, 7, 6], [2, 1, 3, 4, 2, 3]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[4, 5, 6, 5], [2, 1, 2, 1]] },
    ex1: { name: ["Càng trẻ càng giỏi", "Younger means better"], input: [[10, 1, 10, 1, 10], [5, 4, 3, 2, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 8); return [arr(n, () => r(1, 9)), arr(n, () => r(1, 4))];
  },
  code: [
    ["xếp cầu thủ theo tuổi,     cùng tuổi thì theo điểm", "sort players by age,     then by score"],
    ["với mỗi i từ trái sang phải:", "for each i from left to right:"],
    ["    trước = tốt nhất[j] lớn nhất     với j &lt; i và điểm[j] ≤ điểm[i]", "    before = largest best[j]     with j &lt; i and score[j] ≤ score[i]"],
    ["    tốt nhất[i] = trước + điểm[i]", "    best[i] = before + score[i]"],
    ["trả về số lớn nhất trong tốt nhất", "return the largest in best"],
  ],

  record([S, G]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = S.length, P = S.map((s, i) => [G[i], s]).sort((p, q) => p[0] - q[0] || p[1] - q[1]), D = [], pv = []; P.forEach(([, s], i) => { let b = 0, p = -1; for (let j = 0; j < i; j++) if (P[j][1] <= s && D[j] > b) { b = D[j]; p = j; } D.push(b + s); pv.push(p); }); const answer = Math.max(...D), sm = n <= 9 && Math.max(...S) <= 99, tm = []; let c = D.indexOf(answer); while (c >= 0) { tm.unshift(c); c = pv[c]; } const od = P.map((_, i) => i).sort((p, q) => P[q][1] - P[p][1] || p - q), gr = []; for (const i of od) if (gr.every((j) => { const [a, b] = i < j ? [i, j] : [j, i]; return P[a][0] === P[b][0] || P[a][1] <= P[b][1]; })) gr.push(i); const gs = gr.reduce((a, i) => a + P[i][1], 0), bad = gs < answer;
    push(0, ["Đội có tổng điểm lớn nhất", "The team with the largest total"], ["Xung đột khi một người <b>trẻ hơn</b> lại <b>điểm cao hơn hẳn</b> người lớn tuổi hơn. Cùng tuổi thì không sao. Chọn đội không xung đột, tổng điểm lớn nhất.", "A conflict is a <b>younger</b> player with a <b>strictly higher score</b> than an older one. Same age is fine. Pick the conflict-free team with the largest total."], { d: 0 });
    push(0, [`Nhiều nhất ${num(answer)}`, `At most ${numE(answer)}`], sm ? [`${tm.map((i) => P[i][1]).join(" + ")} = ${answer}.`, `${tm.map((i) => P[i][1]).join(" + ")} = ${answer}.`] : [`Đội có ${num(tm.length)} người.`, `The team has ${numE(tm.length)} players.`], { d: 0, tm });
    push(1, ["Chọn người điểm cao nhất trước?", "Pick the top scorer first?"], sm && bad ? [`Chọn dần từ điểm cao, bỏ ai xung đột: chỉ được <b>${gs}</b>. Một người trẻ điểm cao <b>cản mất nhiều người</b> lớn tuổi.`, `Going from the top and skipping conflicts gives only <b>${gs}</b>. One young star <b>shuts out many</b> older players.`] : ["Một người trẻ điểm cao có thể <b>cản mất nhiều người</b> lớn tuổi hơn.", "One young star can <b>shut out many</b> older players."], { d: 0, tm: sm && bad ? gr.slice().sort((p, q) => p - q) : [], bad: true });
    push(2, ["Xếp theo tuổi, cùng tuổi theo điểm", "Sort by age, then by score"], ["Giờ đi từ trái sang phải, đội không xung đột là dãy có điểm <b>không bao giờ giảm</b>. Tìm dãy như vậy có tổng lớn nhất.", "Now, from left to right, a conflict-free team is a run of scores that <b>never goes down</b>. Find the one with the largest sum."], { d: 0, lines: [0] });
    if (sm) P.forEach(([a, s], i) => { const p = pv[i]; push(2, [`Người ${s} điểm: ${p >= 0 ? `${D[p]} + ` : ""}${s} = ${D[i]}`, `Score ${s}: ${p >= 0 ? `${D[p]} + ` : ""}${s} = ${D[i]}`].map((z) => (p >= 0 ? z : z.replace(/: .*/, `: ${s}`))), p >= 0 ? [`Đứng sau người ${P[p][1]} điểm, đội đó đang có tổng tốt nhất là ${D[p]}.`, `Joins after the player with ${P[p][1]}, whose best team totals ${D[p]}.`] : [i ? "Ai đứng trước cũng điểm cao hơn, nên bắt đầu đội mới." : "Người đầu tiên, đội chỉ có một mình.", i ? "Everyone before scores higher, so start a new team." : "The first player, a team of one."], { d: i + 1, i, p, lines: [1, 2, 3] }); }); else push(2, ["Mỗi người nối vào đội tốt nhất", "Join the best earlier team"], [`${num(n)} người, mỗi người nhìn lại những người trước.`, `${numE(n)} players, each looking back at the earlier ones.`], { d: 0, lines: [1, 2, 3] });
    end([`Tổng lớn nhất: <b>${num(answer)}</b>.`, `The largest total: <b>${numE(answer)}</b>.`], ["Mỗi người nhìn lại phía trước: <b>O(n²)</b>.", "Each player looks back: <b>O(n²)</b>."], ["Điều kiện có <b>hai chiều</b>? Sắp theo một chiều, chiều kia thành bài dãy con tăng.", "A condition in <b>two dimensions</b>? Sort by one, and the other becomes an increasing subsequence problem."], { d: n, tm, lines: [4] });
    return { answer, steps, P: sm ? P : [], D: sm ? D : [], n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { P, D, n, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều cầu thủ để vẽ)", "(too many players to draw)"]); else { const sw = 44, u = Math.min(46, (W - sw - 8) / n), x0 = (W - sw - u * n) / 2 + sw, X = (i) => x0 + (i + 0.5) * u, mx = Math.max(...P.map((p) => p[1])), H = 110, yb = y + 42 + H, hh = (s) => (s / mx) * (H - 14) + 14, C = ["g0", "g1", "g3", "g4"], ags = [...new Set(P.map((p) => p[0]))], tm = st.tm || []; P.forEach(([a, s], i) => { const on = tm.includes(i), off = tm.length && !on, now = st.i === i, c = on ? (st.bad ? "red" : "g2") : C[ags.indexOf(a) % 4], h = hh(s); g.box("b" + i, X(i), yb - h / 2, u - 7, h, { t: "", r: 4, c, fill: "tint", on: on || now || st.p === i, dim: off || (st.i != null && i > st.i) }); g.text("s" + i, X(i), yb - h + 13, String(s), { size: 16, bold: true, c: "ink" }); g.text("a" + i, X(i), yb + 14, String(a), { size: 14, bold: true, c: C[ags.indexOf(a) % 4] }); const sh = i < st.d; if (st.part >= 2) g.box("d" + i, X(i), yb + 42, u - 6, 28, { t: sh ? String(D[i]) : "", size: 15, bold: true, r: 6, c: sh ? "g2" : "line", fill: sh ? "tint" : "pane", dash: !sh, on: now }); }); if (st.p >= 0) g.line("ar", X(st.p), yb - hh(P[st.p][1]) - 3, X(st.i), yb - hh(P[st.i][1]) - 4, { c: "g2", w: 2.4, arrow: true, bend: 20 }); g.text("la", 22, yb + 14, ["tuổi", "age"], { size: 13 }); if (st.part >= 2) g.text("ld", 22, yb + 42, ["tổng", "total"], { size: 13 }); y = yb + (st.part >= 2 ? 62 : 28); }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
