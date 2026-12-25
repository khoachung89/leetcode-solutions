const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 954, Array of Doubled Pairs. The number closest to zero has no half in the row, so it must go with its double. Pair it, remove both, and the next closest is forced in the same way. Viewers play, pause, step or scrub, switch language, change speed and try random short rows, negatives and zeros too.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 4, 1, 8, -3, -6]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[4, -2, 2, -4]] },
    ex1: { name: ["Không ghép hết", "Cannot pair all"], input: [[3, 1, 3, 6]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const k = r(1, 5), a = []; for (let i = 0; i < k; i++) { const x = r(-6, 6); a.push(x, 2 * x || 0); } if (r(0, 2) === 0) a[r(0, 2 * k - 1)] = r(-9, 9); for (let i = a.length - 1; i > 0; i--) { const j = r(0, i); [a[i], a[j]] = [a[j], a[i]]; } return [a.map((x) => x || 0)];
  },
  code: [
    ["đếm số lần xuất hiện của mỗi số", "count how often each number occurs"],
    ["xếp các số theo khoảng cách tới 0", "order the numbers by distance from 0"],
    ["với mỗi số x còn chưa ghép:", "for each number x not yet paired:"],
    ["    còn số 2x:     ghép x với 2x", "    a 2x is left:     pair x with 2x"],
    ["    hết số 2x:     trả về sai", "    no 2x is left:     return false"],
    ["trả về đúng", "return true"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, B = [...A].sort((a, b) => Math.abs(a) - Math.abs(b) || a - b), m = (v) => String(v).replace("-", "−"), cnt = new Map(); A.forEach((x) => cnt.set(x, (cnt.get(x) || 0) + 1)); let answer = true; { const c = new Map(cnt); if ((c.get(0) || 0) % 2) answer = false; for (const x of [...c.keys()].sort((a, b) => Math.abs(a) - Math.abs(b))) { if (!x || !c.get(x)) continue; if ((c.get(2 * x) || 0) < c.get(x)) { answer = false; break; } c.set(2 * x, c.get(2 * x) - c.get(x)); } } const sm = n <= 12 && A.every((x) => Math.abs(x) < 1000), us = Array(n).fill(-1), S = [], pr = []; if (sm) for (let i = 0; i < n; i++) { if (us[i] >= 0) continue; const j = B.findIndex((v, k) => k > i && us[k] < 0 && v === 2 * B[i]); if (j < 0) { S.push({ i, bad: 1, p: [...pr] }); break; } us[i] = j; us[j] = i; pr.push([i, j]); S.push({ i, j, p: [...pr] }); } const wu = Array(n).fill(false); let wl = []; if (sm) { A.forEach((x, i) => { if (wu[i]) return; let j = A.findIndex((v, k) => k !== i && !wu[k] && v === 2 * x); if (j < 0) j = A.findIndex((v, k) => k !== i && !wu[k] && 2 * v === x); if (j >= 0) { wu[i] = wu[j] = true; } }); wl = A.filter((_, i) => !wu[i]); } const f1 = pr.length ? `${m(B[pr[0][0]])} – ${m(B[pr[0][1]])}` : "";
    push(0, ["Ghép thành cặp (x, 2x)", "Split into pairs (x, 2x)"], [`Có ${num(n)} số. Ghép <b>hết tất cả</b> sao cho trong mỗi cặp, một số gấp đôi số kia. Được không?`, `There are ${numE(n)} numbers. Pair up <b>all of them</b> so that in each pair one is double the other. Is it possible?`], { b: A });
    push(0, answer ? ["Được", "Yes"] : ["Không được", "No"], [sm && answer ? `Các cặp: ${pr.map(([i, j]) => `(${m(B[i])}; ${m(B[j])})`).join(", ")}.` : answer ? "Mọi số đều có bạn." : "Luôn có số bị lẻ ra.", sm && answer ? `The pairs: ${pr.map(([i, j]) => `(${m(B[i])}, ${m(B[j])})`).join(", ")}.` : answer ? "Every number has a partner." : "Some number is always left alone."], answer ? { b: B, p: pr, ok: 1 } : { b: A });
    push(1, ["Gặp số nào ghép ngay số đó?", "Pair whatever comes first?"], answer && wl.length ? [`Ghép theo thứ tự có sẵn thì <b>${wl.map(m).join(", ")}</b> bị lẻ, trong khi vẫn có cách ghép hết. Một số có thể đi với nửa hoặc với gấp đôi của nó, <b>chọn bừa là hỏng</b>.`, `In the given order <b>${wl.map(m).join(", ")}</b> stay alone, though a full pairing exists. A number may go with its half or its double, and <b>a careless choice fails</b>.`] : ["Một số có thể đi với <b>nửa</b> hoặc với <b>gấp đôi</b> của nó. Chọn bừa có thể hỏng, còn thử mọi cách thì quá lâu.", "A number may go with its <b>half</b> or its <b>double</b>. A careless choice can fail, and trying all ways takes too long."], { b: A });
    push(2, ["Bắt đầu từ số gần 0 nhất", "Start from the number closest to 0"], ["Nửa của nó còn gần 0 hơn nên <b>không có trong dãy</b>. Vậy nó <b>buộc phải</b> đi với số gấp đôi. Xếp theo khoảng cách tới 0, số âm cũng vậy.", "Its half would be even closer, so it is <b>not in the row</b>. It <b>must</b> go with its double. Order by distance from 0, negatives alike."], { b: B, p: [], lines: [0, 1] });
    if (sm) S.forEach((t) => push(2, t.bad ? [`${m(B[t.i])}: không còn số ${m(2 * B[t.i])}`, `${m(B[t.i])}: no ${m(2 * B[t.i])} left`] : [`${m(B[t.i])} đi với ${m(B[t.j])}`, `${m(B[t.i])} goes with ${m(B[t.j])}`], t.bad ? ["Không ai khác ghép được với nó: trả về <b>false</b>.", "Nobody else can go with it: return <b>false</b>."] : B[t.i] === 0 ? ["Gấp đôi của 0 là 0: số 0 chỉ đi với số 0.", "Double of 0 is 0: zeros go with zeros."] : ["Là số gần 0 nhất còn lại, nên không có lựa chọn nào khác.", "It is the closest to 0 of those left, so there is no other choice."], { b: B, p: t.p, u: t.i, v: t.j, bad: t.bad, lines: t.bad ? [2, 4] : [2, 3] })); else push(2, ["Ghép lần lượt", "Pair them one by one"], [`${num(cnt.size)} giá trị khác nhau.`, `${numE(cnt.size)} different values.`], { b: B, p: [], lines: [2, 3, 4] });
    end([answer ? "<b>true</b>: ghép hết được." : "<b>false</b>: không ghép hết được.", answer ? "<b>true</b>: all can be paired." : "<b>false</b>: not all can be paired."], ["Sắp xếp rồi đếm: <b>O(n log n)</b>.", "Sort and count: <b>O(n log n)</b>."], ["Tìm phần tử <b>không còn lựa chọn nào</b> và xử lý nó trước.", "Look for the item that <b>has no choice</b> and settle it first."], S.length ? { b: B, p: pr, ok: answer ? 1 : 0, bad: answer ? 0 : 1, u: answer ? undefined : S.at(-1).i } : { b: B });
    return { answer, steps, n, sm, answer };
  },

  draw(st, g, { n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(dãy quá dài để vẽ)", "(row too long to draw)"]); else { const u = Math.min(48, (W - 12) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * u, cy = y + 96, K = ["g0", "g1", "g2", "g3", "g4", "red"], cl = {}; (st.p || []).forEach(([a, b], k) => { cl[a] = cl[b] = K[k % 5]; const now = st.u === a; g.line("p" + a, X(a), cy - 20, X(b), cy - 20, { c: K[k % 5], w: now ? 4 : 2.6, bend: Math.min(66, 14 + (b - a) * 9), layer: 0 }); }); st.b.forEach((v, i) => { const s = String(v).replace("-", "−"); g.box("b" + i, X(i), cy, u - 6, 36, { t: s, size: Math.max(11, Math.min(17, ((u - 10) / s.length) * 1.7)), bold: true, r: 7, c: st.bad && st.u === i ? "red" : cl[i] || "soft", fill: cl[i] || (st.bad && st.u === i) ? "tint" : "pane", on: st.u === i || st.v === i }); }); y = cy + 30; if (st.p) note("lg", ["xếp theo khoảng cách tới 0", "ordered by distance from 0"], { size: 12.5, c: "soft" }); }
    if (st.done) ans(answer ? ["true: ghép hết", "true: all paired"] : ["false: có số lẻ ra", "false: one is left"]);
    g.text("floor", 0, y, "");
  },
};
