const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3201, Find the Maximum Length of Valid Subsequence I. Only odd or even matters. Every sum even means all numbers of one kind, every sum odd means the kinds alternate, so just three patterns compete and each is counted in one pass. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 5, 2, 7, 4, 6, 1, 9]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 1, 1, 2, 1, 2]] },
    ex1: { name: ["Toàn số chẵn là dài nhất", "All even wins"], input: [[2, 4, 6, 8, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 9), () => r(1, 9))];
  },
  code: [
    ["chẵn = 0,     lẻ = 0,     xen kẽ = 0,     số vừa lấy = chưa có", "even = 0,     odd = 0,     alternating = 0,     last = none"],
    ["với mỗi số x:", "for each number x:"],
    ["    đếm x vào chẵn hoặc lẻ", "    count x as even or odd"],
    ["    x khác loại với số vừa lấy:   xen kẽ += 1,   số vừa lấy = x", "    x is of the other kind than last:   alternating += 1,   last = x"],
    ["trả về max(chẵn,   lẻ,   xen kẽ)", "return max(even,   odd,   alternating)"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 10, T = [], P = [[], [], []]; let ev = 0, od = 0, al = 0, last = -1; for (let i = 0; i < n; i++) { const p = A[i] % 2; if (p) { od++; if (sm) P[1].push(i); } else { ev++; if (sm) P[0].push(i); } const tk = p !== last; if (tk) { al++; last = p; if (sm) P[2].push(i); } if (sm) T.push({ i, p, tk, P: P.map((w) => [...w]) }); } const answer = Math.max(ev, od, al), win = [ev, od, al].indexOf(answer), nm = [["toàn chẵn", "all even"], ["toàn lẻ", "all odd"], ["xen kẽ", "alternating"]][win];
    push(0, ["Tổng hai số kề cùng tính chẵn lẻ", "Neighbor sums all even or all odd"], ["Bỏ bớt số, giữ thứ tự. Các tổng <b>hai số kề</b> phải cùng chẵn hoặc cùng lẻ. Lấy dài nhất.", "Drop some numbers, keep the order. Sums of <b>two neighbors</b> must be all even or all odd. Make it longest."], {});
    push(0, [`Dài nhất là ${num(answer)}`, `The longest is ${numE(answer)}`], [`Đó là một dãy <b>${nm[0]}</b>.`, `It is <b>${nm[1]}</b>.`], { win, W1: true, P });
    push(1, ["Thử mọi dãy con?", "Try every pick?"], ["Có <b>2ⁿ</b> dãy con, n tới 200.000.", "There are <b>2ⁿ</b> picks, with n up to 200,000."], {});
    push(2, ["Chỉ có ba kiểu dãy", "Only three patterns exist"], ["Tổng chẵn: hai số <b>cùng loại</b>. Tổng lẻ: hai số <b>khác loại</b>. Nên dãy là toàn chẵn, toàn lẻ, hoặc xen kẽ.", "Even sum: <b>same kind</b>. Odd sum: <b>other kind</b>. So a pick is all even, all odd, or alternating."], { P: [[], [], []], lines: [0] });
    T.forEach((t) => push(2, [`${A[t.i]} là số ${t.p ? "lẻ" : "chẵn"}`, `${A[t.i]} is ${t.p ? "odd" : "even"}`], t.tk ? ["Khác loại với số vừa lấy, <b>nối luôn</b> vào dãy xen kẽ. Lấy sớm không bao giờ thiệt.", "Other kind than the last taken, <b>so take it</b> for the alternating pick. Early never hurts."] : ["Cùng loại với số vừa lấy, dãy xen kẽ <b>bỏ qua</b> nó.", "Same kind as the last taken, so the alternating pick <b>skips it</b>."], { ...t, lines: t.tk ? [2, 3] : [2] })); if (!sm) push(2, ["Đếm cả ba kiểu trong một lượt", "Count all three in one pass"], ["Mỗi số chỉ cần xem chẵn hay lẻ.", "Each number is just odd or even."], { lines: [1, 2, 3] });
    end([`max(${num(ev)}, ${num(od)}, ${num(al)}) = <b>${num(answer)}</b>.`, `max(${numE(ev)}, ${numE(od)}, ${numE(al)}) = <b>${numE(answer)}</b>.`], ["Một lượt duyệt, ba bộ đếm: <b>O(n)</b>.", "One pass, three counters: <b>O(n)</b>."], ["Điều kiện chỉ nói về chẵn lẻ? <b>Thay mỗi số bằng tính chẵn lẻ</b> rồi nhìn lại.", "The rule is only about parity? <b>Replace each number by its parity</b> and look again."], { win, P, lines: [4] });
    return { answer, steps, A, n, sm };
  },

  draw(st, g, { A, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá dài để vẽ)", "(array too long to draw)"]); else { const pc = (i) => (A[i] % 2 ? "g1" : "g0"); cells("a", A, (_, i) => (st.W1 ? (st.P[st.win].includes(i) ? pc(i) + "!" : "-") : st.i === i ? pc(i) + "!" : st.i != null && i > st.i ? "-" : st.P || st.done ? pc(i) : ""), { max: 42, h: 36, idx: false }); if (st.P && !st.W1) [["toàn chẵn", "all even"], ["toàn lẻ", "all odd"], ["xen kẽ", "alternating"]].forEach((w, q) => { const S = st.P[q]; note("n" + q, [`${w[0]}: ${S.length}`, `${w[1]}: ${S.length}`], { size: 13, bold: st.done && q === st.win, c: st.done && q === st.win ? "g2" : undefined }); cells("p" + q, A.map((v, i) => (S.includes(i) ? v : "")), (v, i) => (v === "" ? "-" : (st.done && q === st.win ? "g2" : pc(i)) + (i === st.i ? "!" : "")), { max: 42, h: 24, idx: false, size: 14 }); }); }
    if (st.done) ans([`dài ${answer}`, `length ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
