const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 462, Minimum Moves to Equal Array Elements II. Slide the meeting point along the line. Each step to the right adds one for everyone behind it and saves one for everyone ahead, so it pays to move until both sides are equally crowded, which is the median. Viewers play, pause, step or scrub, switch language, change speed and try random two to seven numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 10, 2, 9, 3]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 10, 2, 9]] },
    ex1: { name: ["Có số âm", "Negative numbers"], input: [[-3, 0, 3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 7), () => r(-3, 11))];
  },
  code: [
    ["sắp xếp mảng", "sort the array"],
    ["giữa = số ở vị trí n / 2          (trung vị)", "mid = the number at place n / 2          (the median)"],
    ["trả về tổng của |x − giữa| với mọi x", "return the sum of |x − mid| over all x"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const K = [...A].sort((a, b) => a - b), n = K.length, h = n >> 1, cost = (t) => K.reduce((a, x) => a + Math.abs(x - t), 0), answer = cost(K[h]), mean = Math.round(K.reduce((a, b) => a + b, 0) / n), cm = cost(mean), sm = n <= 8 && K[n - 1] - K[0] <= 16; const ds = (N, t) => K.map((x) => N(Math.abs(x - t))).join(" + ");
    push(0, ["Ít bước nhất để mọi số bằng nhau", "Fewest steps to make all numbers equal"], ["Mỗi bước tăng hoặc giảm <b>một số</b> đi 1. Ta được chọn mọi số cùng về đâu.", "One step raises or lowers <b>one number</b> by 1. We may choose where they all meet."], { });
    push(0, [`${num(answer)} bước`, `${numE(answer)} step${es(answer)}`], [`Mọi số cùng về ${num(K[h])}.`, `All numbers meet at ${numE(K[h])}.`], { t: K[h], ok: 1 });
    push(1, [`Cùng về trung bình cộng?`, `Meet at the average?`], [`Trung bình khoảng ${num(mean)}, tốn <b>${num(cm)}</b> bước${cm > answer ? `, <b>không phải ít nhất</b>. Một số ở rất xa kéo trung bình lệch về phía nó.` : ". Ở đây tình cờ cũng ít nhất, nhưng một số ở rất xa sẽ kéo trung bình lệch đi."}`, `The average is about ${numE(mean)} and costs <b>${numE(cm)}</b>${cm > answer ? `, <b>not the fewest</b>. One far-away number drags the average towards itself.` : ". Here that happens to be the fewest too, but one far-away number would drag the average off."}`], { t: mean });
    push(2, ["Dịch điểm hẹn sang phải một chút", "Move the meeting point a little right"], ["Mỗi số ở <b>bên trái</b> phải đi thêm 1, mỗi số ở <b>bên phải</b> bớt được 1. Bên nào <b>đông hơn</b> thì nên dịch về bên đó. Bắt đầu từ số nhỏ nhất.", "Everyone on the <b>left</b> walks 1 more, everyone on the <b>right</b> 1 less. So move towards the <b>more crowded</b> side. Start at the smallest number."], { t: K[0], lines: [0] });
    if (sm) for (let i = 0; i < h; i++) { const gp = K[i + 1] - K[i], l = i + 1, rr = n - l, c0 = cost(K[i]), c1 = cost(K[i + 1]); push(2, gp ? [`Dịch từ ${num(K[i])} tới ${num(K[i + 1])}`, `Move from ${numE(K[i])} to ${numE(K[i + 1])}`] : [`${num(K[i])} có hai lần: đứng yên`, `${numE(K[i])} appears twice: stay`], gp ? [`${l} số ở phía sau, ${rr} số ở phía trước: ${l < rr ? "còn lợi" : "hai bên bằng nhau, không lợi không thiệt"}. Tổng ${num(c0)} → <b>${num(c1)}</b>.`, `${l} behind, ${rr} ahead: ${l < rr ? "still a gain" : "both sides equal, neither gain nor loss"}. Total ${numE(c0)} → <b>${numE(c1)}</b>.`] : [`Giờ có ${l + 1} số không ở bên phải nữa.`, `Now ${l + 1} numbers are no longer to the right.`], { t: K[i + 1], mv: K[i], lines: [1] }); } else push(2, ["Dịch tới khi hai bên cân bằng", "Move until both sides balance"], [`Dừng ở ${num(K[h])}.`, `Stop at ${numE(K[h])}.`], { t: K[h], lines: [1] });
    push(2, [`Dừng ở số chính giữa: ${num(K[h])}`, `Stop at the middle one: ${numE(K[h])}`], [`Đi tiếp thì bên trái đông hơn bên phải, chỉ có thiệt. Tổng: ${n <= 8 ? ds(num, K[h]) + " = " : ""}<b>${num(answer)}</b>.`, `Going on would put more numbers behind than ahead, a loss. Total: ${n <= 8 ? ds(numE, K[h]) + " = " : ""}<b>${numE(answer)}</b>.`], { t: K[h], ok: 1, lines: [1, 2] });
    end([`Ít nhất <b>${num(answer)}</b> bước.`, `At least <b>${numE(answer)}</b> step${es(answer)}.`], ["Sắp xếp là phần tốn nhất: <b>O(n log n)</b>.", "Sorting costs the most: <b>O(n log n)</b>."], ["Tổng khoảng cách nhỏ nhất ở <b>trung vị</b>, không phải trung bình.", "The sum of distances is smallest at <b>the median</b>, not at the average."], { t: K[h], ok: 1 });
    return { answer, steps, K: sm ? K : [], n, sm, as: num(answer), answer };
  },

  draw(st, g, { K, n, sm, as }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const mi = (v) => String(v).replace("-", "−"); if (!sm) note("b", ["(khoảng quá rộng để vẽ)", "(range too wide to draw)"]); else { const lo = Math.min(K[0], K[n - 1] - 1), hi = Math.max(K[n - 1], K[0] + 1), u = Math.min(40, (W - 74) / (hi - lo)), x0 = 18 + (W - 74 - (hi - lo) * u) / 2, X = (v) => x0 + (v - lo) * u, rh = 27, y0 = y + 28, c = st.ok ? "g2" : "g1", xs = W - 24; g.text("hd", xs, y + 6, st.t != null ? g.t(["bước", "steps"]) : "", { size: 12.5, c: "soft" }); if (st.t != null) g.line("tl", X(st.t), y0 - 18, X(st.t), y0 + (n - 1) * rh + 16, { c, w: 2.4, dash: true, layer: 0 }); K.forEach((v, i) => { const yy = y0 + i * rh; if (st.t != null && v !== st.t) g.line("d" + i, X(v), yy, X(st.t), yy, { c, w: 4, layer: 0 }); g.box("p" + i, X(v), yy, 24, 22, { t: mi(v), size: 13.5, bold: true, r: 7, c: st.t === v ? c : "g0", fill: st.t === v ? "solid" : "pane" }); if (st.t != null) g.text("s" + i, xs, yy, String(Math.abs(v - st.t)), { size: 14.5, bold: true, c: v === st.t ? "soft" : c }); }); const ya = y0 + n * rh; g.line("ax", X(lo) - 6, ya - 6, X(hi) + 6, ya - 6, { c: "line", w: 1.4 }); const sk = u < 19 ? 2 : 1; for (let v = lo; v <= hi; v++) if ((v - lo) % sk === 0) g.text("k" + v, X(v), ya + 8, mi(v), { size: 11.5, c: "soft" }); if (st.t != null) { const s = K.reduce((a, v) => a + Math.abs(v - st.t), 0); g.box("sm", xs, ya + 4, 40, 26, { t: String(s), size: 15, bold: true, r: 6, c, fill: "tint" }); } y = ya + 26; }
    if (st.done) ans([as, as.replace(/\./g, ",")]);
    g.text("floor", 0, y, "");
  },
};
