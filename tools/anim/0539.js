const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 539, Minimum Time Difference. Put the times on a round clock and walk around it once. The closest two are always neighbours, and the only pair easily forgotten is the one across midnight, from the last time back to the first. Viewers play, pause, step or scrub, switch language, change speed and try random two to seven times of day.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["13:40", "05:31", "22:08", "00:35", "08:50"]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["23:59", "00:00"]] },
    ex1: { name: ["Có giờ trùng", "A repeated time"], input: [["07:15", "18:30", "07:15"]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const o = arr(r(2, 7), () => { const m = r(0, 1439); return String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0"); }); if (!r(0, 5)) o[0] = o[o.length - 1]; return [o];
  },
  code: [
    ["đổi mỗi giờ ra phút: giờ · 60 + phút", "turn each time into minutes: hours · 60 + minutes"],
    ["đánh dấu từng phút;     phút nào trùng thì trả về 0", "mark each minute;     a repeated one means return 0"],
    ["đi qua 1440 phút theo thứ tự:", "walk the 1440 minutes in order:"],
    ["    nhỏ nhất = min(nhỏ nhất, phút này − phút trước)", "    best = min(best, this minute − previous)"],
    ["xét thêm: đầu + 1440 − cuối", "also try: first + 1440 − last"],
  ],

  record([T]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = T.length, V = T.map((t) => +t.slice(0, 2) * 60 + +t.slice(3)), id = V.map((_, i) => i), O = [...id].sort((a, b) => V[a] - V[b] || a - b); const seen = {}; let dup = null; V.forEach((v, i) => { if (dup === null && seen[v] !== undefined) dup = [seen[v], i]; if (seen[v] === undefined) seen[v] = i; }); let best = 1440, bp = null; const S = []; if (!dup) for (let k = 0; k < n; k++) { const a = O[k], b = O[(k + 1) % n], d = k + 1 < n ? V[b] - V[a] : V[b] + 1440 - V[a]; const w = d < best; if (w) { best = d; bp = [a, b]; } S.push({ a, b, d, w, best }); } const answer = dup ? 0 : best; if (dup) bp = dup;
    let nb = 1440; for (let i = 0; i < n; i++) for (let j = 0; j < i; j++) nb = Math.min(nb, Math.abs(V[i] - V[j]));
    push(0, ["Hai giờ nào gần nhau nhất?", "Which two times are closest?"], ["Mặt đồng hồ này có <b>24 giờ</b>, là một <b>vòng tròn</b>: sau 23:59 là 00:00. Tính khoảng cách nhỏ nhất, bằng phút.", "This dial has <b>24 hours</b> and is a <b>circle</b>: after 23:59 comes 00:00. Find the smallest gap in minutes."], { o: id });
    push(0, [`${num(answer)} phút`, `${numE(answer)} minute${es(answer)}`], [dup ? `${T[bp[0]]} có hai lần.` : `Giữa ${T[bp[0]]} và ${T[bp[1]]}.`, dup ? `${T[bp[0]]} appears twice.` : `Between ${T[bp[0]]} and ${T[bp[1]]}.`], { o: O, p: dup ? null : bp, two: dup ? bp : null, d: num(answer) });
    push(1, ["Sắp xếp rồi trừ hai số cạnh nhau?", "Sort and subtract neighbours?"], nb > answer ? [`Chỉ làm vậy thì được ${num(nb)}, <b>sai</b>: bỏ sót khoảng <b>qua nửa đêm</b>. So mọi cặp thì đủ nhưng là O(n²).`, `That alone gives ${numE(nb)}, <b>wrong</b>: it misses the gap <b>across midnight</b>. Comparing every pair works but is O(n²).`] : ["Ở đây tình cờ đủ, nhưng nó <b>bỏ sót khoảng qua nửa đêm</b>: 23:59 và 00:00 sẽ ra 1.439 thay vì 1.", "Enough here by luck, but it <b>misses the gap across midnight</b>: 23:59 and 00:00 would give 1,439 instead of 1."], { o: O });
    push(2, ["Đổi ra số phút từ nửa đêm", "Turn into minutes after midnight"], [`${T[0]} là ${+T[0].slice(0, 2)} · 60 + ${+T[0].slice(3)} = <b>${num(V[0])}</b>. Chỉ có 1.440 phút khác nhau, nên <b>đánh dấu</b> vào 1.440 ô là đã có thứ tự, khỏi sắp xếp.`, `${T[0]} is ${+T[0].slice(0, 2)} · 60 + ${+T[0].slice(3)} = <b>${numE(V[0])}</b>. There are only 1,440 different minutes, so <b>marking</b> 1,440 boxes gives the order without sorting.`], { o: O, mn: 1, lines: [0, 1] });
    if (dup) push(2, [`${T[dup[1]]} đã được đánh dấu rồi`, `${T[dup[1]]} is marked already`], ["Hai giờ trùng nhau: không thể gần hơn, trả về <b>0</b>.", "Two equal times: nothing can be closer, return <b>0</b>."], { o: O, two: dup, d: "0", lines: [1] });
    S.forEach((s, k) => { const wr = k === n - 1; push(2, wr ? ["Vòng qua nửa đêm", "Across midnight"] : [`${T[s.a]} → ${T[s.b]}: ${num(s.d)} phút`, `${T[s.a]} → ${T[s.b]}: ${numE(s.d)} minute${es(s.d)}`], [(wr ? `Từ giờ cuối về giờ đầu: ${num(V[s.b])} + 1.440 − ${num(V[s.a])} = <b>${num(s.d)}</b>. ` : k === 0 ? "Trên vòng tròn, hai giờ gần nhất luôn <b>đứng cạnh nhau</b>. " : "") + (s.w ? `Nhỏ nhất tới giờ: <b>${num(s.best)}</b>.` : `Không nhỏ hơn ${num(s.best)}.`), (wr ? `From the last time to the first: ${numE(V[s.b])} + 1,440 − ${numE(V[s.a])} = <b>${numE(s.d)}</b>. ` : k === 0 ? "On a circle the closest two are always <b>neighbours</b>. " : "") + (s.w ? `Smallest so far: <b>${numE(s.best)}</b>.` : `Not below ${numE(s.best)}.`)], { o: O, p: [s.a, s.b], d: num(s.d), mn: 1, lines: wr ? [4] : [2, 3] }); });
    end([`Gần nhất: <b>${num(answer)}</b> phút.`, `Closest: <b>${numE(answer)}</b> minute${es(answer)}.`], ["Đánh dấu rồi đi một vòng: <b>O(n + 1.440)</b>.", "Mark, then one walk around: <b>O(n + 1,440)</b>."], ["Dữ liệu nằm trên vòng tròn: đừng quên <b>cặp cuối – đầu</b>.", "Data on a circle: never forget the <b>last–first pair</b>."], { o: O, p: dup ? null : bp, two: dup ? bp : null, d: num(answer) });
    return { answer, steps, T, V, n, as: num(answer), answer };
  },

  draw(st, g, { T, V, n, as, answer }) {
    const { W } = g;
    let y = 0;
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const R = 72, cx = W / 2, cy = y + R + 24, at = (m, q) => { const a = (m / 1440) * 2 * Math.PI - Math.PI / 2; return [cx + q * Math.cos(a), cy + q * Math.sin(a)]; }; g.box("dial", cx, cy, 2 * R, 2 * R, { t: "", r: R, fill: "none", c: "line", layer: 0 });
    [0, 6, 12, 18].forEach((h) => { const [a, b] = at(h * 60, R + 15); g.text("h" + h, a, b, String(h), { size: 12, c: "soft" }); }); if (st.p) { const a = V[st.p[0]], d = (V[st.p[1]] - a + 1440) % 1440, k = Math.max(1, Math.ceil(d / 30)); for (let i = 0; i < k; i++) { const [x1, y1] = at(a + (d * i) / k, R), [x2, y2] = at(a + (d * (i + 1)) / k, R); g.line("ar" + i, x1, y1, x2, y2, { c: st.done || st.part === 0 ? "g2" : "g1", w: 5, layer: 0 }); } }
    const hot = st.p || st.two || []; V.forEach((m, i) => { const [a, b] = at(m, R); g.box("pt" + i, a, b, 13, 13, { t: "", r: 6.5, c: hot.includes(i) ? (st.done || st.part === 0 ? "g2" : "g1") : "g0", fill: "solid" }); }); if (st.d) g.text("dd", cx, cy, [st.d + " phút", st.d.replace(/\./g, ",") + " min"][0] && g.t([st.d + " phút", st.d.replace(/\./g, ",") + " min"]), { size: 17, bold: true, c: st.done || st.part === 0 ? "g2" : "g1" });
    y = cy + R + 44; const cw = Math.min(64, (W - 8) / n), x0 = (W - n * cw) / 2; st.o.forEach((q, p) => { const on = hot.includes(q); g.box("t" + q, x0 + (p + 0.5) * cw, y, cw - 4, 30, { t: T[q], size: cw < 50 ? 12.5 : 14.5, bold: true, r: 6, c: on ? (st.done || st.part === 0 ? "g2" : "g1") : "g0", fill: "tint", on }); if (st.mn) g.text("v" + q, x0 + (p + 0.5) * cw, y + 26, String(V[q]), { size: 12, c: "soft" }); }); y += 42;
    if (st.done) ans([as, as.replace(/\./g, ",")]);
    g.text("floor", 0, y, "");
  },
};
