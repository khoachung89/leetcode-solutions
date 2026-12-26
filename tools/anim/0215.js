const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 215, Kth Largest Element in an Array. Split the array around one of its numbers and that number lands in its final place. The wanted place lies on one side only, so the other side is dropped unsorted and the work shrinks each round. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 4 to 9 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[7, 3, 9, 5, 8, 2, 6, 4], 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 2, 1, 5, 6, 4], 2] },
    ex1: { name: ["Nhiều số trùng nhau", "Many equal numbers"], input: [[3, 2, 3, 1, 2, 4, 5, 5, 6], 4] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(4, 9); return [arr(n, () => r(1, 12)), r(1, n)];
  },
  code: [
    ["đích = n − k          (chỗ của đáp án nếu xếp tăng dần)", "target = n − k          (the answer's place in increasing order)"],
    ["lặp trong đoạn [đầu, cuối]:", "repeat within [low, high]:"],
    ["    chọn một số làm chốt          (ngẫu nhiên)", "    pick one number as pivot          (at random)"],
    ["    dồn:     nhỏ hơn chốt   |   bằng chốt   |   lớn hơn chốt", "    arrange:     smaller   |   equal   |   larger"],
    ["    đích ở phần nhỏ hơn:     chỉ giữ phần đó", "    target in the smaller part:     keep only that part"],
    ["    đích ở phần lớn hơn:     chỉ giữ phần đó", "    target in the larger part:     keep only that part"],
    ["    đích ở giữa:     trả về chốt", "    target in the middle:     return the pivot"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, tg = n - k, P = A.map((_, i) => i), S = []; let lo = 0, hi = n - 1, answer, wk = 0; for (;;) { const pi = (lo + hi) >> 1, pv = A[P[pi]], bf = [...P], l0 = lo, h0 = hi; let lt = lo, i = lo, gt = hi; while (i <= gt) { const v = A[P[i]]; if (v < pv) { [P[lt], P[i]] = [P[i], P[lt]]; lt++; i++; } else if (v > pv) { [P[i], P[gt]] = [P[gt], P[i]]; gt--; } else i++; } wk += h0 - l0 + 1; const w = tg < lt ? 0 : tg > gt ? 2 : 1; if (n <= 12) S.push({ bf, af: [...P], l0, h0, pv, pi: bf[pi], lt, gt, w }); if (w === 0) hi = lt - 1; else if (w === 2) lo = gt + 1; else { answer = pv; break; } } const sm = n <= 10 && A.every((v) => v >= 0 && v <= 99), so = [...A].sort((a, b) => b - a), id = A.map((_, i) => i), dup = new Set(A).size < n;
    push(0, [`Số lớn thứ ${num(k)} trong mảng`, `Number ${numE(k)} from the top`], [`Nếu xếp giảm dần thì số nào đứng thứ ${num(k)}? Các số bằng nhau <b>vẫn tính riêng</b>.`, `Sorted from large to small, which number would be in place ${numE(k)}? Equal numbers <b>count separately</b>.`], { P: id });
    push(0, [`Đó là ${num(answer)}`, `It is ${numE(answer)}`], [n <= 12 ? `Xếp giảm dần: ${so.map((v, i) => (i === k - 1 ? `<b>${num(v)}</b>` : num(v))).join(", ")}.` : `Trong ${num(n)} số.`, n <= 12 ? `From large to small: ${so.map((v, i) => (i === k - 1 ? `<b>${numE(v)}</b>` : numE(v))).join(", ")}.` : `Out of ${numE(n)} numbers.`], { P: id, z: 1 });
    push(1, ["Sắp xếp cả mảng rồi lấy ra?", "Sort everything, then pick?"], ["Đúng, nhưng tốn <b>O(n log n)</b>: sắp xếp trả lời chỗ của <b>mọi</b> số, trong khi ta chỉ hỏi <b>một</b> chỗ.", "Correct, but <b>O(n log n)</b>: sorting settles the place of <b>every</b> number, and we ask about just <b>one</b>."], { P: id });
    push(2, ["Chia mảng quanh một số", "Split the array around one number"], [`Dồn các số nhỏ hơn sang trái, lớn hơn sang phải thì số ấy (<b>chốt</b>) nằm <b>đúng chỗ cuối cùng</b> của nó. Đáp án phải ở chỗ <b>n − k = ${num(tg)}</b>.`, `Move smaller numbers left and larger ones right, and that number (the <b>pivot</b>) is <b>in its final place</b>. The answer belongs at place <b>n − k = ${numE(tg)}</b>.`], { P: id, tg: 1, lo: 0, hi: n - 1, lines: [0] });
    if (sm) S.forEach((s) => { push(2, [`Chốt: ${num(s.pv)}`, `Pivot: ${numE(s.pv)}`], ["Xanh: nhỏ hơn chốt. Tím: lớn hơn chốt. (Thường chọn ngẫu nhiên, ở đây lấy số đứng giữa.)", "Blue: smaller. Purple: larger. (Usually chosen at random; here it is the middle one.)"], { P: s.bf, tg: 1, lo: s.l0, hi: s.h0, pv: s.pv, lines: [1, 2] }); push(2, s.w === 1 ? [`Đích rơi vào khối ${num(s.pv)}: xong`, `The target is a ${numE(s.pv)}: done`] : s.w === 0 ? ["Đích ở phần nhỏ hơn", "The target is in the smaller part"] : ["Đích ở phần lớn hơn", "The target is in the larger part"], s.w === 1 ? [`Đáp án là <b>${num(s.pv)}</b>, dù hai bên chưa hề được sắp xếp.`, `The answer is <b>${numE(s.pv)}</b>, though neither side was ever sorted.`] : s.w === 0 ? [`Bỏ hẳn từ chỗ ${s.lt} trở đi. Còn ${s.lt - s.l0} số.`, `Drop everything from place ${s.lt} on. ${s.lt - s.l0} number${es(s.lt - s.l0)} left.`] : [`Bỏ hẳn tới chỗ ${s.gt}. Còn ${s.h0 - s.gt} số.`, `Drop everything up to place ${s.gt}. ${s.h0 - s.gt} number${es(s.h0 - s.gt)} left.`], { P: s.af, tg: 1, lo: s.l0, hi: s.h0, pv: s.pv, dr: s.w === 0 ? [s.lt, s.h0] : s.w === 2 ? [s.l0, s.gt] : null, z: s.w === 1 ? 2 : 0, lines: [3, s.w === 0 ? 4 : s.w === 2 ? 5 : 6] }); }); else push(2, ["Chia rồi chỉ đi tiếp một bên", "Split and go on with one side"], [`Tổng cộng xem ${num(wk)} số.`, `${numE(wk)} numbers looked at in total.`], { P: id, lines: [1, 2, 3, 4, 5, 6] });
    end([`Số lớn thứ ${num(k)}: <b>${num(answer)}</b>.`, `Number ${numE(k)} from the top: <b>${numE(answer)}</b>.`], ["Trung bình n + n/2 + n/4 + … ≈ 2n: <b>O(n)</b>.", "On average n + n/2 + n/4 + … ≈ 2n: <b>O(n)</b>."], ["Chỉ cần <b>một vị trí</b>? Đừng sắp xếp hết: mỗi lần chia, <b>bỏ hẳn một bên</b>.", "Need just <b>one place</b>? Don't sort it all: after each split, <b>drop a whole side</b>."], { P: sm ? S.at(-1).af : id, tg: 1, z: sm ? 2 : 1 });
    return { answer, steps, A, n, tg, sm, ai: A.indexOf(answer), as: num(answer), answer };
  },

  draw(st, g, { A, n, tg, sm, ai, as, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng không tiện vẽ)", "(array not practical to draw)"]); else { const u = Math.min(48, (W - 8) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * u, H = 96, mx = Math.max(...A, 1), h = (v) => 8 + (v / mx) * (H - 8), yb = y + H + 24, act = st.lo != null; st.P.forEach((id, i) => { const v = A[id], in1 = act && i >= st.lo && i <= st.hi, out = act && !in1, dr = st.dr && i >= st.dr[0] && i <= st.dr[1], ans1 = st.z === 1 ? id === ai : st.z === 2 && i === tg, c = ans1 ? "g2" : st.done && st.z === 2 ? "soft" : out ? "line" : st.pv == null ? "soft" : v < st.pv ? "g0" : v > st.pv ? "g3" : "g1"; g.box("b" + id, X(i), yb - h(v) / 2, u * 0.68, h(v), { t: "", r: 4, c, fill: ans1 || c === "g1" ? "solid" : out ? "none" : "tint", dash: out || !!dr }); g.text("v" + id, X(i), yb - h(v) - 11, String(v), { size: 14.5, bold: true, c: c === "soft" ? "ink" : c === "line" ? "soft" : c }); }); for (let i = 0; i < n; i++) g.text("i" + i, X(i), yb + 13, String(i), { size: 12.5, c: st.tg && i === tg ? "g2" : "soft", bold: !!st.tg && i === tg }); if (st.dr) g.line("dr", X(st.dr[0]) - u / 2 + 3, yb + 27, X(st.dr[1]) + u / 2 - 3, yb + 27, { c: "red", w: 4 }); if (st.tg) g.text("tg", Math.max(24, Math.min(W - 24, X(tg))), yb + 42, g.t(["▲ đích", "▲ target"]), { size: 13, bold: true, c: "g2" }); y = yb + 56; }
    if (st.done) ans([as, as.replace(/\./g, ",")]);
    g.text("floor", 0, y, "");
  },
};
