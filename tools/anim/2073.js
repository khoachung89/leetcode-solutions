const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2073, Time Needed to Buy Tickets. One ticket is sold per second, so the time is the number of tickets sold until person k is done: people up to k take part in every round, people behind k in one round fewer. Viewers play, pause, step or scrub, switch language, change speed and try random queues of 3 to 6 people.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 5, 3, 4, 1], 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 3, 2], 2] },
    ex1: { name: ["Đứng đầu hàng", "First in line"], input: [[5, 1, 1, 1], 0] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(3, 6); return [arr(n, () => r(1, 6)), r(0, n - 1)];
  },
  code: [
    "need = tickets[k]",
    "total = 0",
    "for i, t in enumerate(tickets):",
    "    if i <= k:",
    "        total += min(t, need)",
    "    else:",
    "        total += min(t, need - 1)",
    "return total",
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, T = A[k], left = [...A], when = A.map(() => []), S = []; let sec = 0, total = 0;
    while (left[k] > 0) for (let i = 0; i < n && left[k] > 0; i++) if (left[i]) { left[i]--; when[i].push(++sec); }
    A.forEach((t, i) => { const lim = i <= k ? T : T - 1, x = Math.min(t, lim); total += x; S.push({ i, t, lim, x, total }); });
    const answer = total, naive = A.reduce((a, t) => a + Math.min(t, T), 0);
    if (answer !== sec) throw new Error("recorded run differs from the real queue");
    const parts = S.slice(0, 8).map((q) => q.x).join(" + ") + (n > 8 ? " + …" : "");
    push(0, [`Người ${k} mua xong lúc nào?`, `When is person ${k} done?`], [`Mỗi giây người đầu hàng mua <b>một vé</b>, còn thiếu thì xuống cuối hàng. Người ${k} cần ${T} vé.`, `Each second the front person buys <b>one ticket</b> and, if more are needed, goes to the back. Person ${k} needs ${T} ticket${es(T)}.`], { upto: 0 });
    push(0, [`Sau ${num(answer)} giây`, `After ${numE(answer)} second${es(answer)}`], [`Số trong mỗi ô là <b>giây bán vé đó</b>. Vé cuối cùng của người ${k} bán ở giây ${num(answer)}.`, `The number in each box is <b>the second it is sold</b>. Person ${k} gets the last one at second ${numE(answer)}.`], { upto: n, last: true });
    push(1, naive !== answer ? [`Ai cũng mua được tới ${T} vé?`, `Does everyone get up to ${T}?`] : ["Diễn lại cả hàng người?", "Play the whole queue?"], naive !== answer ? [`Cộng như vậy ra ${num(naive)}, <b>dư ${num(naive - answer)}</b>: khi người ${k} mua xong, người đứng sau chưa kịp mua ở vòng cuối. Diễn lại từng giây thì đúng nhưng mất ${num(answer)} bước.`, `That adds up to ${numE(naive)}, <b>${numE(naive - answer)} too many</b>: once person ${k} is done, those behind miss the last round. Playing every second is right but takes ${numE(answer)} steps.`] : [`Đúng, nhưng mất ${num(answer)} bước, mỗi vé một bước.`, `That works, but takes ${numE(answer)} step${es(answer)}, one per ticket.`], { upto: n, last: true });
    push(1, ["Mỗi giây bán đúng một vé", "Exactly one ticket per second"], [`Vậy thời gian = <b>tổng số vé đã bán</b>. Tới người ${k} trở về trước: đủ ${T} vòng. Đứng sau người ${k}: chỉ <b>${T - 1} vòng</b>.`, `So the time = <b>the number of tickets sold</b>. Up to person ${k}: ${T === 1 ? "the only round" : `all ${T} rounds`}. Behind person ${k}: only <b>${T - 1} round${es(T - 1)}</b>.`], { upto: 0, lims: true });
    push(2, [`Người ${k} cần ${T} vòng`, `Person ${k} needs ${T} round${es(T)}`], ["Mỗi hàng ô là một vòng. Vạch cam là số vòng nhiều nhất mà mỗi người kịp mua.", "Each row of boxes is one round. The orange bar is the most rounds each person can get."], { upto: 0, lims: true, total: 0, lines: [0, 1] });
    S.forEach((q) => push(2, [`Người ${q.i}: nhỏ hơn giữa ${q.t} và ${q.lim} là ${q.x}`, `Person ${q.i}: the smaller of ${q.t} and ${q.lim} is ${q.x}`], [`${q.i < k ? "Đứng trước" : q.i === k ? "Chính là người cần tìm" : "Đứng sau"}, ${q.i <= k ? `đủ ${T} vòng` : `chỉ kịp ${T - 1} vòng`}. ${q.t < q.lim ? "Mua đủ sớm rồi về. " : ""}Tổng: <b>${num(q.total)}</b>.`, `${q.i < k ? "In front" : q.i === k ? "The person in question" : "Behind"}: ${q.i <= k ? `${T === 1 ? "the only round" : `all ${T} rounds`}` : `only ${T - 1} round${es(T - 1)}`}. ${q.t < q.lim ? "Done early, then leaves. " : ""}Total: <b>${numE(q.total)}</b>.`], { upto: q.i + 1, i: q.i, lims: true, total: q.total, lines: q.i <= k ? [2, 3, 4] : [2, 5, 6] }));
    end([`${n > 1 ? parts + " = " : ""}<b>${num(answer)}</b> giây.`, `${n > 1 ? parts + " = " : ""}<b>${numE(answer)}</b> second${es(answer)}.`], ["Mỗi người tính một lần: <b>O(n)</b>, không phụ thuộc số vé.", "One sum per person: <b>O(n)</b>, whatever the number of tickets."], ["Mỗi bước tốn đúng một đơn vị thời gian? Hãy <b>đếm xem ai làm được bao nhiêu</b> thay vì diễn lại từng bước.", "Does each step take one unit of time? <b>Count how much each one gets</b> instead of playing every step."], { upto: n, last: true, lims: true, lines: [7] });
    return { answer, steps, A, k, T, n, when };
  },

  draw(st, g, { A, k, T, n, when, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const most = Math.min(8, Math.max(...A)), c = Math.min(56, (W - 12) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * c, h = 28, base = 8 + most * h + 6;
    A.forEach((t, i) => {
      for (let j = 0; j < Math.min(t, most); j++) {
        const sold = i < st.upto && j < when[i].length, end = st.last && i === k && j === when[i].length - 1;
        g.box("t" + i + "_" + j, X(i), base - (j + .5) * h, c - 8, h - 4, { t: sold ? when[i][j] : "", size: 15, bold: true, r: 5, c: end ? "g2" : sold ? (i === st.i ? "g1" : "g0") : "line", fill: end || sold && i === st.i ? "solid" : sold ? "tint" : "pane", ink: end || sold && i === st.i ? undefined : "ink", dash: !sold && i < st.upto });
      }
      if (st.lims) { const yy = base - Math.min(most, i <= k ? T : T - 1) * h; g.line("m" + i, X(i) - c / 2 + 1, yy, X(i) + c / 2 - 1, yy, { c: "g1", w: 3.6 }); }
      g.box("n" + i, X(i), base + 19, c - 8, 26, { t: i, size: 15, bold: true, r: 12, c: i === k ? "g3" : "line", fill: i === k ? "solid" : "pane", ink: i === k ? undefined : "ink" });
    });
    g.line("fl", X(0) - c / 2, base + 2, X(n - 1) + c / 2, base + 2, { c: "soft", w: 2 });
    y = base + 38;
    note("cap", [`cột: từng người, tím là người ${k}`, `columns: people, purple is person ${k}`], { size: 13 });
    if (st.total !== undefined) note("s", [`tổng: ${st.total}`, `total: ${st.total}`], { size: 15, bold: true, c: "g2" });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
