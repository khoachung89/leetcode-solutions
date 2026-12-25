const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1621, Number of Sets of K Non-Overlapping Line Segments. Touching segments share a point, which spoils a simple count of endpoints. Add a copy of the point after each segment's end, and now every drawing is just a choice of 2k different points. Viewers play, pause, step or scrub, switch language, change speed and try random points and segments.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [5, 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [4, 2] },
    ex1: { name: ["Chỉ một đoạn", "Only one segment"], input: [3, 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(2, 30); return [n, r(1, n - 1)];
  },
  code: [
    ["m = n + k − 1          (thêm k − 1 điểm bản sao)", "m = n + k − 1          (k − 1 copied points added)"],
    ["tử = m × (m − 1) × …          (2k thừa số)", "top = m × (m − 1) × …          (2k factors)"],
    ["mẫu = 1 × 2 × … × 2k", "bottom = 1 × 2 × … × 2k"],
    ["trả về tử / mẫu     mod 1.000.000.007", "return top / bottom     mod 1,000,000,007"],
  ],

  record([n, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = n + k - 1, q = 2 * k; let c = 1n; for (let i = 0; i < q; i++) c = (c * BigInt(m - i)) / BigInt(i + 1); const MD = 1000000007n, answer = Number(c % MD), big = c >= MD, sm = n <= 8 && m <= 10, all = [], rec = (p, S) => { if (all.length > 400) return; if (S.length === k) { all.push(S); return; } for (let a = p; a < n - 1; a++) for (let b = a + 1; b < n; b++) rec(b, S.concat([[a, b]])); }; if (sm) rec(0, []); const tc = (S) => S.filter((s, i) => i && S[i - 1][1] === s[0]).length, by = all.slice().sort((x, z) => tc(z) - tc(x)), pick = sm ? [...new Set([by.find((S) => tc(S) === k - 1 && S[k - 1][1] === n - 1) || by[0], by[Math.floor(by.length / 2)], by[by.length - 1]])] : [], nt = all.filter((S) => !tc(S)).length, sS = (S) => S.map((s) => s[0] + "-" + s[1]).join(", ");
    push(0, [`Vẽ ${num(k)} đoạn trên ${num(n)} điểm`, `Draw ${numE(k)} segment${es(k)} on ${numE(n)} points`], ["Mỗi đoạn nối hai điểm khác nhau, các đoạn <b>không chồng lên nhau</b>, nhưng được <b>chạm đầu mút</b>. Có bao nhiêu cách vẽ?", "Each segment joins two different points. Segments may <b>not overlap</b>, but they <b>may touch</b> at an end. How many drawings?"], { S: pick[0] || [] });
    push(0, [`Có ${num(answer)} cách`, `${numE(answer)} way${es(answer)}`], big ? ["Đã lấy dư cho 1.000.000.007.", "Taken modulo 1,000,000,007."] : sm && all.length <= 6 ? [`${all.map(sS).join("; ")}.`, `${all.map(sS).join("; ")}.`] : [`Ví dụ: ${sm ? sS(by[by.length - 1]) : "nhiều kiểu"}.`, `For example: ${sm ? sS(by[by.length - 1]) : "many kinds"}.`], { S: pick[pick.length - 1] || [] });
    push(1, [`Chọn ${num(q)} đầu mút trong ${num(n)} điểm?`, `Choose ${numE(q)} ends among ${numE(n)} points?`], k === 1 ? ["Một đoạn thì đúng. Từ hai đoạn trở lên, hai đoạn chạm nhau <b>dùng chung một điểm</b> nên bị sót.", "Right for one segment. With two or more, touching segments <b>share a point</b> and would be missed."] : sm ? [`Chỉ được <b>${nt}</b> cách, vì bỏ sót mọi kiểu chạm nhau: chúng <b>dùng chung một điểm</b>.`, `That gives only <b>${nt}</b>, missing every touching pair: those <b>share a point</b>.`] : ["Bỏ sót mọi kiểu chạm nhau, vì chúng <b>dùng chung một điểm</b>.", "It misses all touching segments, because they <b>share a point</b>."], { S: k > 1 && pick[0] ? pick[0] : pick[pick.length - 1] || [], bad: k > 1 });
    push(2, ["Chép thêm một điểm sau mỗi đoạn", "Copy a point after each segment"], [`Sau điểm cuối của mỗi đoạn (trừ đoạn cuối), chèn thêm <b>bản sao</b> của nó. Hàng dài ra thành ${num(n)} + ${num(k - 1)} = <b>${num(m)}</b> điểm, và đoạn sau bắt đầu ở bản sao.`, `After each segment's end (except the last), insert a <b>copy</b> of that point. The row grows to ${numE(n)} + ${numE(k - 1)} = <b>${numE(m)}</b> points, and the next segment can start at the copy.`], { S: pick[0] || [], low: true, lines: [0] });
    pick.forEach((S) => push(2, [`Vẽ ${sS(S)}`, `Draw ${sS(S)}`], [`Ở hàng dưới, ${q} đầu mút <b>luôn khác nhau</b>. Chọn ${q} điểm bất kỳ rồi gộp bản sao lại thì ra đúng một cách vẽ.`, `In the lower row the ${q} ends are <b>always different</b>. Pick any ${q} points, merge the copies, and you get exactly one drawing.`], { S, low: true, hit: true, lines: [0] }));
    push(2, [`Chọn ${num(q)} trong ${num(m)} điểm`, `Choose ${numE(q)} of ${numE(m)} points`], [big ? `C(${num(m)}, ${num(q)}) lấy dư là <b>${num(answer)}</b>.` : `C(${num(m)}, ${num(q)}) = <b>${num(answer)}</b>.`, big ? `C(${numE(m)}, ${numE(q)}) modulo is <b>${numE(answer)}</b>.` : `C(${numE(m)}, ${numE(q)}) = <b>${numE(answer)}</b>.`], { S: pick[pick.length - 1] || [], low: true, hit: true, lines: [1, 2, 3] });
    end([`Có <b>${num(answer)}</b> cách vẽ.`, `<b>${numE(answer)}</b> drawing${es(answer)}.`], ["Khoảng 2k phép nhân: <b>O(k)</b>.", "About 2k multiplications: <b>O(k)</b>."], ["Vướng vì được <b>dùng chung</b>? Chép thêm bản sao để mọi thứ khác nhau, rồi đếm cách chọn.", "Trouble with <b>shared</b> items? Add copies so all are different, then count choices."], { S: pick[pick.length - 1] || [], low: true, hit: true, lines: [3] });
    return { answer, steps, n, k, m, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { n, k, m, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều điểm để vẽ)", "(too many points to draw)"]); else { const C = ["g0", "g1", "g3", "g4"], pad = 26, y0 = y + 28, X = (i) => (n > 1 ? pad + (i * (W - 2 * pad)) / Math.max(n - 1, 1) : W / 2), wx = Math.min(W - 2 * pad, 70 * (n - 1)), Xa = (i) => W / 2 - wx / 2 + (i * wx) / (n - 1), S = st.S; g.line("ax", Xa(0), y0, Xa(n - 1), y0, { c: "line", w: 2 }); S.forEach(([a, b], j) => g.line("s" + j, Xa(a) + 7, y0, Xa(b) - 7, y0, { c: st.bad ? "red" : C[j % 4], w: 7 })); for (let i = 0; i < n; i++) { const own = S.map((s, j) => (s[0] === i || s[1] === i ? j : -1)).filter((j) => j >= 0), two = own.length > 1; g.box("p" + i, Xa(i), y0, 16, 16, { t: "", r: 8, c: st.bad && two ? "red" : own.length ? C[own[0] % 4] : "soft", fill: own.length ? "solid" : "pane", on: two }); g.text("n" + i, Xa(i), y0 + 22, String(i), { size: 14, bold: own.length > 0 }); } y = y0 + 34; if (st.low) { const y1 = y0 + 92, wl = Math.min(W - 2 * pad, 62 * (m - 1)), Xb = (i) => W / 2 - wl / 2 + (i * wl) / Math.max(1, m - 1), row = []; for (let i = 0; i < n; i++) { row.push([i, 0]); S.forEach(([a, b], j) => { if (b === i && j < S.length - 1) row.push([i, 1]); }); } g.line("bx", Xb(0), y1, Xb(m - 1), y1, { c: "line", w: 2 }); const sel = {}; S.forEach(([a, b], j) => { sel[a + j] = j; sel[b + j] = j; if (st.hit) g.line("t" + j, Xb(a + j) + 7, y1, Xb(b + j) - 7, y1, { c: C[j % 4], w: 7 }); }); row.forEach(([v, cp], i) => { const j = sel[i], on = st.hit && j != null; g.box("q" + i, Xb(i), y1, 16, 16, { t: "", r: 8, c: on ? C[j % 4] : cp ? "g2" : "soft", fill: on ? "solid" : cp ? "tint" : "pane", on: cp === 1, dash: cp === 1 && !on }); g.text("m" + i, Xb(i), y1 + 22, v + (cp ? "′" : ""), { size: 14, bold: on || cp === 1, c: cp ? "g2" : "ink" }); }); y = y1 + 34; note("lg", [`hàng dưới có ${m} điểm, chọn ${2 * k}`, `lower row: ${m} points, choose ${2 * k}`], { size: 14 }); } }
    if (st.done) ans([`${out} cách`, `${outE} way` + (answer === 1 ? "" : "s")]);
    g.text("floor", 0, y, "");
  },
};
