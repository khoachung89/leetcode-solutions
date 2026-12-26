const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1619, Mean of Array After Removing Some Elements. After sorting, the smallest 5% are the first n / 20 values and the largest 5% the last n / 20. Average the middle. Viewers play, pause, step or scrub, switch language, change speed and try random 20 numbers from 0 to 20.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[6, 2, 7, 5, 1, 2, 0, 3, 10, 2, 5, 0, 5, 5, 0, 8, 7, 6, 8, 0]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 3]] },
    ex1: { name: ["Một số lạc xa hẳn", "One wild value"], input: [[2, 3, 2, 4, 3, 2, 3, 4, 3, 40, 3, 2, 4, 3, 3, 2, 3, 4, 3, 3]] },
  },
  expected: (c) => { const v = [...c.input[0]].sort((a, b) => a - b), k = v.length / 20, q = v.slice(k, v.length - k), e = q.reduce((a, b) => a + b, 0) / q.length; return Math.abs(e - c.output) < 1e-5 ? e : c.output; },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(20, () => r(0, 20))];
  },
  code: [
    "values = sorted(arr)",
    "cut = len(values) // 20             # 5%",
    "kept = values[cut : len(values) - cut]",
    "return sum(kept) / len(kept)",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, cut = n / 20, O = A.map((v, i) => i).sort((a, b) => A[a] - A[b] || a - b), V = O.map((i) => A[i]), kept = V.slice(cut, n - cut), sum = kept.reduce((a, b) => a + b, 0), answer = sum / kept.length, all = A.reduce((a, b) => a + b, 0), toy = n === 20 && V[n - 1] <= 60;
    { const q = [...A]; for (let k = 0; k < cut; k++) { q.splice(q.indexOf(Math.min(...q)), 1); q.splice(q.indexOf(Math.max(...q)), 1); } if (Math.abs(q.reduce((a, b) => a + b, 0) / q.length - answer) > 1e-6) throw new Error("differs from removing extremes one by one"); }
    const f = (v) => { const [a, b] = String(Math.round(v * 1000) / 1000).split("."); return [num(+a) + (b ? "," + b : ""), numE(+a) + (b ? "." + b : "")]; }, res = f(answer), wr = f(all / n), bad = wr[0] !== res[0], lo = V.slice(0, cut), hi = V.slice(n - cut), J = (L, g) => L.slice(0, 3).map(g).join(", ") + (L.length > 3 ? ", …" : "");
    push(0, ["Trung bình sau khi bỏ hai đầu 5%", "The mean without the outer 5%"], [`Bỏ <b>5% nhỏ nhất</b> và <b>5% lớn nhất</b>, rồi tính trung bình. Với ${num(n)} số thì mỗi đầu bỏ ${num(cut)} số.`, `Drop the <b>smallest 5%</b> and the <b>largest 5%</b>, then average. With ${numE(n)} numbers that is ${numE(cut)} from each end.`], {});
    push(0, [`Trung bình: ${res[0]}`, `The mean: ${res[1]}`], [`Còn ${num(kept.length)} số được tính.`, `${numE(kept.length)} numbers are counted.`], { sorted: true, cut: true });
    push(1, ["Tính trung bình tất cả?", "Average everything?"], bad ? [`Ra <b>${wr[0]}</b> thay vì ${res[0]}: vài số ở hai đầu kéo lệch kết quả.`, `It gives <b>${wr[1]}</b>, not ${res[1]}: a few extreme values pull the result away.`] : ["Ở đây tình cờ bằng nhau. Chỉ một số lạc xa là kết quả <b>bị kéo lệch</b> ngay.", "They happen to agree here. A single wild value would <b>pull the result away</b>."], { red: true });
    push(1, ["Sắp xếp thì hai đầu tự lộ ra", "Sorting exposes both ends"], ["Số nhỏ nhất nằm ở <b>đầu</b>, lớn nhất nằm ở <b>cuối</b>. Phần giữa là <b>một đoạn liền</b>.", "The smallest sit at the <b>front</b>, the largest at the <b>back</b>. The rest is <b>one stretch</b>."]);
    push(2, ["Sắp xếp tăng dần", "Sort in rising order"], ["Từ thấp tới cao.", "From low to high."], { sorted: true, lines: [0] });
    push(2, [`5% của ${num(n)} là ${num(cut)}`, `5% of ${numE(n)} is ${numE(cut)}`], ["Độ dài luôn là bội của 20 nên phép chia này <b>không dư</b>.", "The length is always a multiple of 20, so this divides <b>exactly</b>."], { sorted: true, ends: true, lines: [1] });
    push(2, [`Bỏ ${J(lo, num)} và ${J(hi, num)}`, `Drop ${J(lo, numE)} and ${J(hi, numE)}`], [`Giữ lại ${num(kept.length)} số ở giữa.`, `Keep the ${numE(kept.length)} in the middle.`], { sorted: true, cut: true, lines: [2] });
    push(2, [`${num(sum)} : ${num(kept.length)} = ${res[0]}`, `${numE(sum)} ÷ ${numE(kept.length)} = ${res[1]}`], ["Chia bằng <b>số thực</b>, và chia cho số phần tử <b>còn lại</b>.", "Use <b>real-number</b> division, by the count that <b>remains</b>."], { sorted: true, cut: true, mean: true, lines: [3] });
    end([`<b>${res[0]}</b>.`, `<b>${res[1]}</b>.`], ["Sắp xếp: <b>O(n log n)</b>. Phần còn lại là một lượt cộng.", "Sorting: <b>O(n log n)</b>. The rest is one adding pass."], ["Bỏ “k nhỏ nhất” và “k lớn nhất”? <b>Sắp xếp rồi cắt hai đầu</b>. Chỉ bỏ một số mỗi đầu thì không cần sắp xếp, như bài 1491.", "Dropping the “k smallest” and “k largest”? <b>Sort and trim the ends</b>. For just one at each end no sorting is needed, as in problem 1491."], { sorted: true, cut: true, mean: true });
    return { answer, steps, A, O, n, cut, toy, res, answer };
  },

  draw(st, g, { A, O, n, cut, toy, res, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!toy) note("b", ["(nhiều số quá, không vẽ)", "(too many numbers to draw)"]); else {
      const c = Math.min(30, (W - 8) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * c, m = Math.max(...A, 1), H = 130, u = H / m, base = y + H + 22;
      A.forEach((v, i) => { const k = st.sorted ? O.indexOf(i) : i, e = st.sorted && (k < cut || k >= n - cut); g.box("b" + i, X(k), base - Math.max(3, v * u) / 2, c - 4, Math.max(3, v * u), { r: 3, ...look(st.red ? "red" : e && st.cut ? "line~" : e && st.ends ? "red#" : st.cut ? "g2" : "g0") }); g.text("v" + i, X(k), base - Math.max(3, v * u) - 9, v, { size: Math.min(13.5, c * .72), bold: true, c: e && st.cut ? "soft" : "ink" }); });
      g.line("ax", X(0) - c / 2, base + 1, X(n - 1) + c / 2, base + 1, { c: "soft", w: 2 });
      if (st.mean) g.line("mn", X(0) - c / 2, base - answer * u, X(n - 1) + c / 2, base - answer * u, { c: "g1", w: 2.2, dash: true, layer: 0 });
      y = base + 8; note("k", st.mean ? ["đường cam: trung bình", "orange line: the mean"] : [" ", " "], { size: 13 });
    }
    if (st.done) ans(res);
    g.text("floor", 0, y, "");
  },
};
