const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2332, The Latest Time to Catch a Bus. Seat everyone on the buses in order. If the last bus has a free seat, arrive as it leaves, otherwise arrive just when its last passenger did. Then step back while that minute is taken. Viewers play, pause, step or scrub, switch language, change speed and try random small timetables.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 10, 16], [1, 4, 5, 9, 13, 14, 15], 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[10, 20], [2, 17, 18, 19], 2] },
    ex1: { name: ["Xe cuối còn chỗ", "The last bus has room"], input: [[5, 12], [1, 2, 3, 12], 3] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const pk = (k, a, b) => { const s = new Set(); while (s.size < k) s.add(r(a, b)); return [...s]; }; return [pk(r(1, 3), 2, 16), pk(r(1, 7), 2, 16), r(1, 3)];
  },
  code: [
    ["sắp xếp xe và khách theo giờ,     j = 0", "sort buses and passengers by time,     j = 0"],
    ["với mỗi xe:     cho khách j lên khi còn chỗ và khách tới kịp", "for each bus:     let passenger j on while there is a seat and they arrived in time"],
    ["xe cuối còn chỗ:   t = giờ xe cuối chạy", "last bus has a free seat:   t = its leaving time"],
    ["xe cuối đầy:   t = giờ tới của người cuối cùng lên được", "last bus is full:   t = arrival of the last person who got on"],
    ["khi t trùng giờ của một khách đã lên:   t −= 1", "while t is the time of someone who got on:   t −= 1"],
    ["trả về t", "return t"],
  ],

  record([B0, P0, c]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const B = [...B0].sort((a, b) => a - b), P = [...P0].sort((a, b) => a - b), on = Array(P.length).fill(-1), T = []; let j = 0, left = 0; B.forEach((b, z) => { left = c; const f = j; while (left && j < P.length && P[j] <= b) { on[j] = z; j++; left--; } T.push({ z, b, got: P.slice(f, j), left, on: [...on] }); }); const full = left === 0, t0 = full ? P[j - 1] : B[B.length - 1], C = [t0]; let t = t0, q = j; while (q > 0 && P[q - 1] === t) { t--; q--; C.push(t); } const answer = t, lo = Math.min(B[0], P[0], answer), hi = Math.max(B[B.length - 1], P[P.length - 1]), sm = hi - lo <= 19 && P.length <= 12, lb = B[B.length - 1];
    push(0, ["Tới muộn nhất mà vẫn kịp xe", "Arrive as late as possible"], [`Mỗi xe chở <b>${num(c)}</b> người, ai tới trước lên trước. Không được tới <b>trùng giờ</b> với khách khác.`, `Each bus takes <b>${numE(c)}</b> ${c === 1 ? "person" : "people"}, first come first served. Your minute must <b>not equal</b> anyone else's.`], {});
    push(0, [`Muộn nhất: ${num(answer)}`, `The latest: ${numE(answer)}`], ["Khách xếp theo giờ ở hàng trên, xe ở hàng dưới.", "Passengers stand above by time, buses below."], { on, t: answer });
    push(1, ["Tới đúng lúc xe cuối chạy?", "Arrive just as the last bus leaves?"], full ? [`Lúc ${num(lb)} thì xe cuối đã <b>đủ ${num(c)} người</b>.`, `By ${numE(lb)} the last bus already has <b>all ${numE(c)}</b> on board.`] : C.length > 1 ? [`Xe còn chỗ, nhưng lúc ${num(lb)} <b>đã có khách khác</b> tới.`, `There is room, but <b>someone else</b> arrives at ${numE(lb)}.`] : ["Lần này được vì xe còn chỗ. Xe đầy thì không lên được.", "Fine here as there is room. A full bus would leave you behind."], { on, t: lb, bad: answer !== lb });
    push(2, ["Cho khách lên xe trước", "Seat the others first"], ["Sắp theo giờ rồi xếp từng xe. Ta chỉ quan tâm <b>xe cuối cùng</b>.", "Sort by time and fill bus by bus. We only care about <b>the last bus</b>."], { on: on.map(() => -1), lines: [0] });
    if (sm) T.forEach((x) => push(2, [`Xe lúc ${x.b}: ${x.got.length ? "khách " + x.got.join(", ") : "không có ai"}`, `Bus at ${x.b}: ${x.got.length ? "passengers " + x.got.join(", ") : "nobody"}`], x.left ? [`Còn <b>${x.left}</b> chỗ trống.`, `<b>${x.left}</b> seat${es(x.left)} left.`] : ["Xe <b>đầy</b>.", "The bus is <b>full</b>."], { on: x.on, bus: x.z, lines: [1] })); else push(2, ["Xếp lần lượt từng xe", "Fill the buses in turn"], ["Một con trỏ đi dọc hàng khách.", "One pointer walks along the line."], { lines: [1] });
    C.slice(0, 6).forEach((x, z) => push(2, z ? [`Lùi về ${num(x)}`, `Step back to ${numE(x)}`] : full ? [`Xe cuối đầy: thử lúc ${num(x)}`, `The last bus is full: try ${numE(x)}`] : [`Xe cuối còn chỗ: thử lúc ${num(x)}`, `The last bus has room: try ${numE(x)}`], z < C.length - 1 ? [`Lúc ${num(x)} đã có khách tới: <b>trùng</b>.`, `Someone arrives at ${numE(x)}: <b>taken</b>.`] : ["Không ai tới lúc này: <b>được</b>.", "Nobody arrives then: <b>good</b>."], { on, t: x, bad: z < C.length - 1, lines: z ? [4] : [full ? 3 : 2, 4] }));
    end([`Tới muộn nhất lúc <b>${num(answer)}</b>.`, `Arrive no later than <b>${numE(answer)}</b>.`], ["Sắp xếp rồi đi một lượt: <b>O(b log b + p log p)</b>.", "Sort, then one pass: <b>O(b log b + p log p)</b>."], ["Mô phỏng một lần rồi <b>chen vào chỗ tốt nhất</b>.", "Simulate once, then <b>slip into the best place</b>."], { on, t: answer, lines: [5] });
    return { answer, steps, B: sm ? B : [], P: sm ? P : [], lo, hi, sm, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { B, P, lo, hi, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(khoảng thời gian quá dài để vẽ)", "(time range too long to draw)"]); else { const u = Math.min(26, (W - 28) / (hi - lo + 1)), X = (v) => W / 2 + (v - (lo + hi) / 2) * u, r = Math.min(11, u / 2 - 0.5), kd = ["g0", "g1", "g3", "g4"], ys = y + 24, yp = ys + 34, ya = yp + 22, yb = ya + 62, fz = r < 10 ? 11 : 12; g.line("ax", X(lo) - u / 2, ya, X(hi) + u / 2, ya, { c: "soft", w: 1.4 }); for (let v = lo; v <= hi; v++) g.line("tk" + v, X(v), ya - 3, X(v), ya + 3, { c: "soft", w: 1.2 }); P.forEach((p, i) => { const z = st.on ? st.on[i] : -1; if (z >= 0) g.line("ln" + i, X(p), yp + r + 1, X(B[z]), yb - r - 2, { c: kd[z % 4], w: st.bus === z ? 3 : 1.8 }); g.box("p" + i, X(p), yp, 2 * r, 2 * r, { t: String(p), size: fz, bold: true, r, c: z >= 0 ? kd[z % 4] : "soft", fill: z >= 0 ? "tint" : "pane", on: st.bus != null && st.bus === z }); }); B.forEach((b, z) => g.box("b" + z, X(b), yb, 2 * r + 1, 26, { t: String(b), size: fz, bold: true, r: 4, c: kd[z % 4], fill: "solid", on: st.bus === z })); if (st.t != null) { const c = st.bad ? "red" : "g2"; g.line("yl", X(st.t), ys + 9, X(st.t), st.bad && P.includes(st.t) ? yp - r - 2 : ya - 2, { c, w: 2.6, arrow: true }); g.text("yt", Math.max(34, Math.min(W - 34, X(st.t))), ys, [`bạn: ${st.t}${st.bad ? " ✗" : " ✓"}`, `you: ${st.t}${st.bad ? " ✗" : " ✓"}`], { size: 13.5, bold: true, c }); } y = yb + 20; note("lg", ["trên: khách, dưới: xe buýt", "above: passengers, below: buses"], { size: 12.5, c: "soft" }); }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
