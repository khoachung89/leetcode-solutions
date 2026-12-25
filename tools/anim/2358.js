const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2358, Maximum Number of Groups Entering a Competition. The grades never matter. Sort them and cut groups of 1, 2, 3… people, every later group has more people with grades at least as high. So only count how many steps of a staircase fit. Viewers play, pause, step or scrub, switch language, change speed and try random short lists of grades.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[7, 2, 9, 4, 4, 1, 6, 3]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[10, 6, 12, 7, 3, 5]] },
    ex1: { name: ["Hai người bằng điểm", "Two equal grades"], input: [[8, 8]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 14), () => r(1, 12))];
  },
  code: [
    ["n = số sinh viên,     k = 0          (không cần nhìn điểm)", "n = number of students,     k = 0          (no need to look at the grades)"],
    ["khi 1 + 2 + … + (k + 1) ≤ n:     k += 1", "while 1 + 2 + … + (k + 1) ≤ n:     k += 1"],
    ["trả về k", "return k"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, S = [...A].sort((a, b) => a - b); let k = 0; while (((k + 1) * (k + 2)) / 2 <= n) k++; const answer = k, sm = n <= 15, tri = (x) => (x * (x + 1)) / 2, sums = []; for (let g = 0; g < k; g++) sums.push(S.slice(tri(g), g === k - 1 ? n : tri(g + 1)).reduce((a, b) => a + b, 0)); const ex = n - tri(k);
    push(0, ["Chia được nhiều nhóm nhất", "Make as many groups as possible"], ["Nhóm sau phải <b>đông hơn</b> và có <b>tổng điểm lớn hơn</b> nhóm trước. Ai cũng phải vào nhóm.", "Each group needs <b>more people</b> and a <b>larger total</b> than the one before. Everyone joins a group."], {});
    push(0, [`Nhiều nhất ${num(answer)} nhóm`, `${numE(answer)} group${es(answer)} at most`], sm ? [`Tổng điểm: ${sums.join(" < ")}.`, `Totals: ${sums.join(" < ")}.`] : ["Số người và tổng điểm đều tăng.", "Sizes and totals both increase."], { g: k, tot: true });
    push(1, ["Thử nhiều cách chia theo điểm?", "Try many splits by grade?"], ["Số cách chia nhiều vô kể. Mà hoá ra <b>điểm không ảnh hưởng gì</b>.", "There are countless splits. And it turns out <b>the grades do not matter</b>."], {});
    push(2, ["Sắp xếp điểm tăng dần", "Sort the grades"], ["Cắt lần lượt 1, 2, 3… người. Nhóm sau <b>đông hơn</b> và <b>ai cũng không thua điểm</b> nhóm trước, nên tổng chắc chắn lớn hơn.", "Cut off 1, 2, 3… people. A later group has <b>more people</b>, all with <b>grades at least as high</b>, so its total is larger."], { so: true, g: 0, lines: [0] });
    if (sm) for (let g = 1; g <= k; g++) push(2, [`Nhóm ${g}: ${g} người`, `Group ${g}: ${g} ${g === 1 ? "person" : "people"}`], [`Đã dùng 1 + … + ${g} = <b>${tri(g)}</b> người, còn ${n - tri(g)}.`, `Used 1 + … + ${g} = <b>${tri(g)}</b>, ${n - tri(g)} left.`].map((s) => (g === 1 ? s.replace("1 + … + 1 = ", "") : s)), { so: true, g, only: true, lines: [1] });
    push(2, [`Nhóm ${num(k + 1)} cần ${num(k + 1)} người`, `Group ${numE(k + 1)} needs ${numE(k + 1)} people`], ex ? [`Chỉ còn ${num(ex)}: không đủ. Cho ${ex === 1 ? "người này" : "họ"} vào <b>nhóm cuối</b>.`, `Only ${numE(ex)} left: not enough. Put ${ex === 1 ? "this one" : "them"} into <b>the last group</b>.`] : ["Không còn ai, vừa khít.", "Nobody is left, a perfect fit."], { so: true, g: k, tot: true, lines: [1] });
    end([`Nhiều nhất <b>${num(answer)}</b> nhóm.`, `At most <b>${numE(answer)}</b> group${es(answer)}.`], ["Tăng k tới khi hết người: <b>O(√n)</b>.", "Raise k until people run out: <b>O(√n)</b>."], ["Trước khi tính toán, hỏi: <b>dữ liệu nào thật sự cần</b>?", "Before computing, ask: <b>which data really matters</b>?"], { so: true, g: k, tot: true, lines: [2] });
    return { answer, steps, A: sm ? A : [], S: sm ? S : [], n, k0: k, sums, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, S, n, k0, sums, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá đông để vẽ)", "(too many to draw)"]); else { const kd = ["g0", "g1", "g3", "g4", "g2"], tri = (x) => (x * (x + 1)) / 2, cw = Math.min(34, (W - 10) / n), yr = y + 16, gi = (i) => { let q = 0; while (tri(q + 1) <= i) q++; return q; }; const g0 = st.g || 0, src = st.so || st.g ? S : A; if (!(st.g && !st.so)) for (let i = 0; i < n; i++) { const u = i < tri(g0) || (st.tot && st.g); g.box("a" + i, W / 2 + (i - (n - 1) / 2) * cw, yr, cw - 3, 28, { t: String(src[i]), size: Math.min(15, cw * 0.5), bold: true, r: 5, c: u ? "soft" : "g0", fill: u ? "pane" : "tint", dim: u }); } y = yr + 24; const h = 36, bw = Math.min(36, (W - 150) / Math.max(k0 + (n - tri(k0)), 1)), x0 = W / 2 - 45 - ((k0 + n - tri(k0)) * bw) / 2 + 30, y0 = y + 18; for (let q = 0; q < k0; q++) { const cy = y0 + q * h, on = q < g0; g.text("gn" + q, x0 - 34, cy, ["nhóm " + (q + 1), "group " + (q + 1)], { size: 12.5, bold: st.only && q === g0 - 1, c: on ? kd[q % 5] : "soft" }); for (let j = 0; j <= q; j++) { const i = tri(q) + j; g.box("s" + i, x0 + (j + 0.5) * bw, cy, bw - 4, 28, { t: on ? String(S[i]) : "", size: Math.max(11, Math.min(15, bw * 0.45)), bold: true, r: 5, c: on ? kd[q % 5] : "line", fill: on ? "tint" : "none", dash: !on, on: st.only && q === g0 - 1 }); } if (q === k0 - 1 && st.tot) for (let i = tri(k0); i < n; i++) g.box("s" + i, x0 + (q + 1 + i - tri(k0) + 0.5) * bw, cy, bw - 4, 28, { t: String(S[i]), size: Math.max(11, Math.min(15, bw * 0.45)), bold: true, r: 5, c: kd[q % 5], fill: "tint", dash: true, on: true }); if (st.tot) g.text("t" + q, x0 + (k0 + n - tri(k0)) * bw + 34, cy, [`tổng ${sums[q]}`, `total ${sums[q]}`], { size: 13, bold: true, c: kd[q % 5] }); } y = y0 + k0 * h - 12; }
    if (st.done) ans([`${out} nhóm`, `${outE} group${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
