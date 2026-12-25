const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1124, Longest Well-Performing Interval. Score +1 for a tiring day and −1 otherwise. The running score moves one step at a time, so the earliest lower point before a day is where score − 1 first appeared. Viewers play, pause, step or scrub, switch language, change speed and try random working hours of a few days.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[6, 6, 9, 9, 6, 9, 6, 6]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[9, 9, 6, 0, 6, 6, 9]] },
    ex1: { name: ["Không ngày nào mệt", "No tiring day"], input: [[6, 6, 6]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 10), () => (r(0, 1) ? r(9, 12) : r(4, 8)))];
  },
  code: [
    ["điểm = 0,     lần đầu[điểm] = ngày đầu tiên có điểm đó", "score = 0,     first[score] = the first day with that score"],
    ["với từng ngày i:     điểm + 1 nếu làm hơn 8 giờ,     không thì − 1", "for each day i:     score + 1 if over 8 hours,     else − 1"],
    ["    điểm > 0:     dài i + 1          (cả đoạn từ đầu)", "    score > 0:     length i + 1          (everything from the start)"],
    ["    không thì:     dài i − lần đầu[điểm − 1],     nếu đã từng gặp", "    otherwise:     length i − first[score − 1],     if it was seen"],
    ["    ghi lần đầu[điểm] nếu chưa có", "    store first[score] if missing"],
    ["trả về độ dài lớn nhất", "return the largest length"],
  ],

  record([H]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = H.length, P = [0], F = new Map([[0, 0]]), T = []; let s = 0, answer = 0, bw = null; H.forEach((h, i) => { s += h > 8 ? 1 : -1; P.push(s); let l = 0, j = -1; if (s > 0) { l = i + 1; j = 0; } else if (F.has(s - 1)) { j = F.get(s - 1); l = i + 1 - j; } const up = l > answer; if (up) { answer = l; bw = [j, i + 1]; } const nw = !F.has(s); if (nw) F.set(s, i + 1); if (i < 14) T.push({ i, h, s, l, j, up, nw, a: answer }); }); const td = H.filter((h) => h > 8).length, sm = n <= 12, v = (x) => String(x).replace("-", "−");
    push(0, ["Đoạn ngày dài nhất có nhiều ngày mệt hơn", "Longest stretch with more tiring days"], ["Ngày <b>mệt</b> là ngày làm <b>hơn 8 giờ</b>. Trong đoạn, số ngày mệt phải nhiều hơn hẳn số ngày không mệt.", "A <b>tiring</b> day has <b>more than 8 hours</b>. In the stretch, tiring days must strictly outnumber the others."], { k: 0 });
    push(0, [`Dài nhất ${num(answer)} ngày`, `The longest has ${numE(answer)} day${es(answer)}`], [`Cả dãy có ${num(td)} ngày mệt trong ${num(n)} ngày.`, `In all, ${numE(td)} of ${numE(n)} day${es(n)} ${td === 1 ? "is" : "are"} tiring.`], bw && sm ? { k: 0, w: bw } : { k: 0 });
    push(1, ["Cửa sổ trượt: thu lại khi chưa đủ?", "A sliding window, shrinking when it fails?"], ["Không dùng được: thêm một ngày có thể làm đoạn <b>tốt lên hoặc xấu đi</b>, nên không biết lúc nào phải thu. Thử mọi đoạn thì có tới <b>50 triệu</b>.", "It does not work: one more day may make it <b>better or worse</b>, so there is no sign when to shrink. Trying all stretches means up to <b>50 million</b>."], { k: 0 });
    push(2, ["Mệt +1, không mệt −1", "Tiring +1, not tiring −1"], ["Đoạn tốt là đoạn có <b>tổng dương</b>, tức điểm ở cuối <b>cao hơn</b> điểm ở đầu. Vẽ điểm cộng dồn sau mỗi ngày.", "A good stretch has a <b>positive sum</b>: the score at its end is <b>higher</b> than at its start. Draw the running score after each day."], { k: 0, z: 1, lines: [0] });
    push(2, ["Điểm chỉ lên xuống từng bậc 1", "The score moves one step at a time"], ["Muốn xuống tới điểm − 2 thì phải <b>đi qua điểm − 1 trước</b>. Vậy chỗ thấp hơn sớm nhất là <b>lần đầu gặp điểm − 1</b>.", "To get down to score − 2 it must <b>pass score − 1 first</b>. So the earliest lower point is where <b>score − 1 first appeared</b>."], { k: 0, z: 1, lines: [3] });
    if (sm) T.forEach((t) => push(2, [`Ngày ${t.i}: ${t.h} giờ, điểm ${v(t.s)}`, `Day ${t.i}: ${t.h} hours, score ${v(t.s)}`], t.s > 0 ? [`Điểm dương: cả ${t.l} ngày từ đầu đều được. Dài nhất: <b>${t.a}</b>.`, `Positive: all ${t.l} day${es(t.l)} from the start will do. Longest: <b>${t.a}</b>.`] : t.j >= 0 ? [`Điểm ${v(t.s - 1)} gặp lần đầu ${t.j ? `sau ngày ${t.j - 1}` : "lúc đầu"}: dài ${t.l}. Dài nhất: <b>${t.a}</b>.`, `Score ${v(t.s - 1)} first appeared after day ${t.j - 1}: length ${t.l}. Longest: <b>${t.a}</b>.`] : [`Chưa từng có điểm ${v(t.s - 1)}, tức chưa có chỗ nào thấp hơn.`, `Score ${v(t.s - 1)} was never seen, so nothing before is lower.`], { k: t.i + 1, z: 1, i: t.i, j: t.j, lines: t.s > 0 ? [1, 2] : [1, 3, 4] })); else push(2, ["Mỗi ngày một lần tra bảng", "One lookup per day"], [`Dài nhất: ${num(answer)}.`, `Longest: ${numE(answer)}.`], { k: 0, z: 1, lines: [1, 2, 3, 4] });
    end([`Dài nhất <b>${num(answer)}</b> ngày.`, `The longest is <b>${numE(answer)}</b> day${es(answer)}.`], ["Một lượt, mỗi ngày một lần tra: <b>O(n)</b>.", "One pass, one lookup per day: <b>O(n)</b>."], ["\"Cái này nhiều hơn cái kia\": gán <b>+1 và −1</b> rồi nhìn tổng cộng dồn.", "\"More of this than that\": use <b>+1 and −1</b> and look at running sums."], { k: n, z: 1, w: bw && sm ? bw : undefined, lines: [5] });
    return { answer, steps, H: sm ? H : [], P, n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { H, P, n, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều ngày để vẽ)", "(too many days to draw)"]); else { const u = Math.min(44, (W - 46) / n), x0 = W / 2 - (n * u) / 2 + 8, G = (j) => x0 + j * u, y0 = y + 18, w = st.w || (st.j >= 0 && !st.done ? [st.j, st.i + 1] : null); H.forEach((h, i) => { const t = h > 8, inn = w && i >= w[0] && i < w[1]; g.box("h" + i, G(i) + u / 2, y0, u - 6, 32, { t: String(h), size: 15.5, bold: t, r: 7, c: t ? "g1" : "g0", fill: t ? "tint" : "pane", on: !!inn || st.i === i }); }); if (w) g.line("wl", G(w[0]) + 3, y0 + 24, G(w[1]) - 3, y0 + 24, { c: "g2", w: 5 }); y = y0 + 34; if (st.z) { const hi = Math.max(1, ...P), lo = Math.min(-1, ...P), s = Math.min(26, 150 / (hi - lo)), yt = y + 14, Y = (p) => yt + (hi - p) * s; g.line("zero", G(0) - 6, Y(0), G(n) + 6, Y(0), { c: "line", w: 1.6 }); for (let p = lo; p <= hi; p++) if ((hi - lo) <= 8 || p % 2 === 0) g.text("ay" + p, G(0) - 18, Y(p), String(p).replace("-", "−"), { size: 12, c: "soft" }); for (let j = 1; j <= n; j++) if (j <= st.k) g.line("ln" + j, G(j - 1), Y(P[j - 1]), G(j), Y(P[j]), { c: P[j] > P[j - 1] ? "g1" : "g0", w: 2.6 }); if (st.j >= 0 && st.i != null && !st.done) g.line("lv", G(st.j), Y(P[st.j]), G(st.i + 1), Y(P[st.j]), { c: "g2", w: 1.8, dash: true }); for (let j = 0; j <= st.k; j++) { const cu = st.i === j - 1 && st.i != null, sr = st.j === j && !st.done, ed = st.done && w && (j === w[0] || j === w[1]); g.box("pt" + j, G(j), Y(P[j]), cu || sr || ed ? 15 : 9, cu || sr || ed ? 15 : 9, { t: "", r: 7.5, c: sr || ed ? "g2" : cu ? "red" : "soft", fill: "solid", layer: 2 }); } y = Y(lo) + 16; } }
    if (st.done) ans([`${out} ngày`, `${outE} day${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
