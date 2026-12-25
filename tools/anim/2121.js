const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2121, Intervals Between Identical Elements. Group the positions by value. Inside a group the ones before are all smaller and the ones after all larger, so two running sums give each total without looking at every pair. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 9, 4, 4, 9, 1, 4]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 1, 3, 1, 2, 3, 3]] },
    ex1: { name: ["Không số nào lặp", "Nothing repeats"], input: [[1, 2, 3, 4]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 10), () => r(1, 4))];
  },
  code: [
    ["gom các vị trí theo giá trị,     mỗi nhóm tăng dần", "group the positions by value,     each group ascending"],
    ["với mỗi nhóm,   với vị trí thứ k là p:", "for each group,   with p as its k-th position:"],
    ["    trái = k × p − tổng các vị trí trước", "    left = k × p − sum of the positions before"],
    ["    phải = tổng các vị trí sau − (số vị trí sau) × p", "    right = sum of the positions after − (how many after) × p"],
    ["    kết quả[p] = trái + phải", "    result[p] = left + right"],
    ["trả về kết quả", "return result"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, G = new Map(); A.forEach((v, i) => { if (!G.has(v)) G.set(v, []); G.get(v).push(i); }); const answer = Array(n).fill(0), sm = n <= 10 && Math.max(...A) < 1000, T = []; let bg = null; for (const [v, P] of G) { if (!bg || P.length > bg[1].length) bg = [v, P]; let bf = 0; const tt = P.reduce((a, b) => a + b, 0); P.forEach((p, k) => { const af = tt - bf - p, m = P.length - k - 1, L = p * k - bf, R = af - p * m; answer[p] = L + R; if (sm) T.push({ v, p, k, m, bf, af, L, R, s: L + R, P }); bf += p; }); } const D = [...T], ord = [], first = bg ? bg[0] : null; D.filter((t) => t.v === first).forEach((t) => ord.push(t)); D.filter((t) => t.v !== first).forEach((t) => ord.push(t)); const mp = bg[1][Math.floor(bg[1].length / 2)], pr = [...G.values()].reduce((a, q) => a + q.length * (q.length - 1), 0);
    push(0, ["Tổng khoảng cách tới các số giống mình", "Total distance to equal numbers"], ["Với mỗi vị trí, cộng khoảng cách tới <b>mọi vị trí khác có cùng giá trị</b>.", "For each position, add the distances to <b>all other positions with the same value</b>."], { p: sm ? mp : null, ks: sm ? bg[1] : [], ds: true });
    push(0, ["Kết quả của từng vị trí", "The result of each position"], sm ? [`Ví dụ ở vị trí ${mp}: <b>${answer[mp]}</b>.`, `For example at position ${mp}: <b>${answer[mp]}</b>.`] : ["Mỗi vị trí một tổng.", "One total per position."], { S: sm ? [...Array(n).keys()] : [] });
    push(1, ["Đo từng cặp?", "Measure every pair?"], [`Ở đây là ${num(pr)} phép đo, nhưng 100 nghìn số giống nhau thì <b>10 tỉ</b>.`, `Only ${numE(pr)} here, but 100 thousand equal numbers need <b>10 billion</b>.`], { S: [] });
    push(2, ["Gom vị trí theo giá trị", "Group the positions by value"], ["Trong nhóm, vị trí trước đều nhỏ hơn, vị trí sau đều lớn hơn. Bỏ được dấu trị tuyệt đối, chỉ cần <b>tổng dồn</b>.", "Inside a group, earlier positions are smaller and later ones larger. No absolute values needed, just <b>running sums</b>."], { S: [], gp: true, lines: [0] });
    if (sm) { const seen = []; ord.slice(0, 11).forEach((t) => { seen.push(t.p); if (t.P.length === 1) { push(2, [`Vị trí ${t.p}: 0`, `Position ${t.p}: 0`], [`Số ${t.v} chỉ có một, không có ai để đo.`, `There is only one ${t.v}, nothing to measure.`], { S: [...seen], p: t.p, ks: t.P, lines: [1, 4] }); return; } push(2, [`Vị trí ${t.p}: ${t.L} + ${t.R} = ${t.s}`, `Position ${t.p}: ${t.L} + ${t.R} = ${t.s}`], [`Trái: ${t.k} × ${t.p} − ${t.bf} = <b>${t.L}</b>. Phải: ${t.af} − ${t.m} × ${t.p} = <b>${t.R}</b>.`, `Left: ${t.k} × ${t.p} − ${t.bf} = <b>${t.L}</b>. Right: ${t.af} − ${t.m} × ${t.p} = <b>${t.R}</b>.`], { S: [...seen], p: t.p, ks: t.P, lines: [1, 2, 3, 4] }); }); } else push(2, ["Mỗi vị trí hai phép tính", "Two small sums per position"], ["Tổng các vị trí trước tăng dần khi ta đi.", "The sum of earlier positions grows as we go."], { lines: [1, 2, 3, 4] });
    end(["Mọi vị trí đã có tổng.", "Every position has its total."], ["Gom một lượt, tính một lượt: <b>O(n)</b>.", "One pass to group, one to compute: <b>O(n)</b>."], ["Tổng khoảng cách trên một đường thẳng? <b>Tách trái phải</b>, dùng tổng dồn.", "Sums of distances on a line? <b>Split left and right</b>, use running sums."], { S: sm ? [...Array(n).keys()] : [], lines: [5] });
    return { answer, steps, A: sm ? A : [], n, sm, U: sm ? [...G.keys()] : [], answer };
  },

  draw(st, g, { A, n, sm, U, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá dài để vẽ)", "(array too long to draw)"]); else { const sw = 40, cw = Math.min(42, (W - sw - 6) / n), x0 = W / 2 - (sw + cw * n) / 2 + sw, X = (i) => x0 + (i + 0.5) * cw, ks = st.ks || [], ya = y + 88, yb = ya + 62; g.text("l0", x0 - sw / 2, ya, ["số", "value"], { size: 12.5, c: "soft" }); A.forEach((v, i) => { const cur = st.p === i, mt = ks.includes(i); g.box("a" + i, X(i), ya, cw - 5, 34, { t: String(v), size: v > 99 ? 12 : 17, bold: true, r: 6, c: st.gp || !ks.length ? "g" + (U.indexOf(v) % 5) : cur ? "g2" : mt ? (i < st.p ? "g0" : "g1") : "line", ink: ks.length && !mt ? "soft" : undefined, fill: cur ? "solid" : ks.length && !mt ? "pane" : "tint", on: mt }); g.text("i" + i, X(i), ya + 26, String(i), { size: 12, c: "soft" }); }); ks.forEach((q) => { if (q === st.p) return; const a = Math.min(q, st.p), b = Math.max(q, st.p), d = b - a, bd = Math.min(62, 10 + d * 9), c = q < st.p ? "g0" : "g1"; g.line("r" + q, X(a), ya - 18, X(b), ya - 18, { c, w: 2.4, bend: bd }); g.box("d" + q, X(q), ya - 30, 20, 17, { t: String(d), size: 12.5, bold: true, r: 4, c, fill: "solid", layer: 2 }); }); if (st.S) { g.text("l1", x0 - sw / 2, yb, ["tổng", "total"], { size: 12.5, c: "soft" }); answer.forEach((v, i) => { const on = st.S.includes(i), cur = st.p === i; g.box("s" + i, X(i), yb, cw - 5, 32, { t: on ? String(v) : "", size: 15, bold: true, r: 6, c: on ? "g2" : "line", fill: on ? (cur ? "solid" : "tint") : "none", dash: !on }); }); y = yb + 26; } else y = ya + 40; }
    if (st.done) ans(sm ? `[${answer.join(", ")}]` : ["xong", "done"]);
    g.text("floor", 0, y, "");
  },
};
