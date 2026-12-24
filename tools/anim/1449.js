const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1449, Form Largest Integer With Digits That Add up to Target. First a table finds how many digits the budget can buy, then the digits are chosen from the front, largest first. Viewers play, pause, step or scrub, switch language, change speed and try random prices. It reads like an unbounded knapsack visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[6, 6, 2, 4, 2, 7, 4, 2, 3], 7] },
    seven: { name: ["Kết quả 7772", "Result 7772"], input: [[4, 3, 2, 5, 6, 7, 2, 5, 5], 9] },
    none: { name: ["Không thể", "Impossible"], input: [[2, 4, 6, 2, 4, 6, 4, 4, 4], 5] },
  },
  random() { return [Array.from({ length: 9 }, () => 2 + Math.floor(Math.random() * 6)), 6 + Math.floor(Math.random() * 4)]; },
  code: [
    ["best = [0] + [-1] * target      # nhiều chữ số nhất", "best = [0] + [-1] * target      # most digits"],
    "for t in range(1, target + 1):",
    "    for c in cost:",
    "        if c <= t and best[t - c] >= 0:",
    "            best[t] = max(best[t], best[t - c] + 1)",
    'if best[target] < 0: return "0"',
    ["while t > 0:      # chọn từ trái sang", "while t > 0:      # pick from the left"],
    ["    d = chữ số lớn nhất có best[t - cost] == best[t] - 1", "    d = largest digit with best[t - cost] == best[t] - 1"],
  ],

  record([cost, T]) {
    const steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), small = T <= 10, best = [0, ...Array(T).fill(-1)], by = Array(T + 1).fill(0);
    for (let t = 1; t <= T; t++) for (let d = 9; d >= 1; d--) { const c = cost[d - 1]; if (c <= t && best[t - c] >= 0 && best[t - c] + 1 > best[t]) { best[t] = best[t - c] + 1; by[t] = d; } }
    let ans = "0"; const picks = []; if (best[T] > 0) { ans = ""; let t = T; while (t > 0) for (let d = 9; d >= 1; d--) { const c = cost[d - 1]; if (c <= t && best[t - c] === best[t] - 1) { const worse = []; for (let e = 9; e > d; e--) worse.push(e); picks.push({ d, from: t, to: t - c, worse, pre: ans }); ans += d; t -= c; break; } } }
    if (T <= 9) { let z = "0"; const go = (s, t) => { if (!t) { if (s.length > z.length || (s.length === z.length && s > z)) z = s; return; } for (let d = 1; d <= 9; d++) if (cost[d - 1] <= t) go(s + d, t - cost[d - 1]); }; const cheap = Math.min(...cost); if (cheap > 1 || T <= 5) { go("", T); if (z !== ans) throw new Error(`trying every number gives ${z}, not ${ans}`); } }
    let gr = "", t0 = T; for (let i = 0; i < T; i++) { let d = 9; while (d && cost[d - 1] > t0) d--; if (!d) break; gr += d; t0 -= cost[d - 1]; } const ds = (l) => `${l} ${l === 1 ? "digit" : "digits"}`;

    push(0, ["Số lớn nhất mua được", "The largest number you can buy"], [`Mỗi chữ số 1 tới 9 có một giá, mua bao nhiêu lần cũng được. Tiêu <b>vừa hết ${T}</b> để ghép thành <b>số lớn nhất</b>.`, `Each digit from 1 to 9 has a price and can be bought again and again. Spend <b>exactly ${T}</b> to build <b>the largest number</b>.`], {});
    push(1, ["Cứ lấy chữ số lớn nhất?", "Always take the largest digit?"], gr === ans ? [`Lần này được ${gr}, may mà đúng. Thường thì cách này <b>còn dư tiền</b>, hoặc ra số <b>ít chữ số hơn</b>.`, `This time it gives ${gr}, by luck. Usually it <b>leaves money over</b> or yields <b>fewer digits</b>.`] : t0 ? [gr ? `Mua ${[...gr].join(", ")} thì <b>còn dư ${t0}</b>, không mua được gì nữa. Phải tiêu vừa hết.` : "Không mua nổi chữ số nào.", gr ? `Buying ${[...gr].join(", ")} <b>leaves ${t0}</b>, which buys nothing. The budget must be spent exactly.` : "No digit is affordable at all."] : [`Được ${gr}. Nhưng ${ans} <b>nhiều chữ số hơn</b> nên lớn hơn.`, `That gives ${gr}. But ${ans} <b>has more digits</b>, so it is larger.`], {});
    push(2, ["Nhiều chữ số hơn là lớn hơn", "More digits always win"], ["Không có số 0, nên trước hết hỏi: tiêu vừa hết t thì mua được <b>nhiều nhất mấy chữ số</b>? Tiêu 0 thì được 0 chữ số.", "There is no zero, so first ask: spending exactly t, <b>how many digits at most</b>? Spending 0 buys 0 digits."], { upto: 0, lines: [0] });
    if (small) for (let t = 1; t <= T; t++) { const opt = cost.map((c, i) => [i + 1, c]).filter(([, c]) => c <= t && best[t - c] >= 0), src = [...new Set(opt.map(([, c]) => t - c))]; push(2, best[t] < 0 ? [`Tiêu ${t}: không được`, `Spend ${t}: impossible`] : [`Tiêu ${t}: ${best[t]} chữ số`, `Spend ${t}: ${ds(best[t])}`], best[t] < 0 ? ["Không chữ số nào đưa về được một mức <b>tiêu vừa hết</b>.", "No digit leads back to an amount that can be <b>spent exactly</b>."] : [`Chữ số cuối cùng giá ${cost[by[t] - 1]}, trước đó đã tiêu ${t - cost[by[t] - 1]}: <b>${best[t - cost[by[t] - 1]]} + 1 = ${best[t]}</b>.`, `The last digit costs ${cost[by[t] - 1]}, after spending ${t - cost[by[t] - 1]}: <b>${best[t - cost[by[t] - 1]]} + 1 = ${best[t]}</b>.`], { upto: t, i: t, src, win: best[t] < 0 ? -1 : t - cost[by[t] - 1], dig: best[t] < 0 ? [] : cost.map((c, i) => i + 1).filter((d) => cost[d - 1] === cost[by[t] - 1]), lines: [1, 2, 3, 4] }); }
    else push(2, ["Điền cả bảng", "Fill the table"], ["Mỗi mức tiêu thử cả 9 chữ số làm chữ số cuối.", "For each amount, try all 9 digits as the last one."], { lines: [1, 2, 3, 4] });
    if (small && picks.length) picks.forEach(({ d, from, to, pre, worse }, i) => push(2, [`Chữ số thứ ${i + 1}: ${d}`, `Digit ${i + 1}: ${d}`], [`Còn ${from}, cần ${best[from]} chữ số. ${worse.length ? `Thử từ 9 xuống, <b>${d}</b> là số đầu tiên để lại đủ ${best[to]} chữ số.` : `Chọn ngay <b>9</b>, phần còn lại vẫn đủ ${best[to]} chữ số.`}`, `${from} left for ${ds(best[from])}. ${worse.length ? `Going down from 9, <b>${d}</b> is the first that still leaves ${ds(best[to])}.` : `Take <b>9</b> at once; the rest still holds ${ds(best[to])}.`}`], { upto: T, i: from, src: [to], win: to, dig: [d], no: worse, out: pre + d, lines: [6, 7] }));
    const E = small ? { upto: T, out: ans, fin: true } : {};
    push(3, [ans.length > 12 ? "Kết quả" : `Kết quả: ${ans}`, ans.length > 12 ? "Result" : `Result: ${ans}`], ans === "0" ? [`Không thể tiêu vừa hết ${T}, nên trả về <b>0</b>.`, `Spending exactly ${T} is impossible, so the answer is <b>0</b>.`] : [`Số lớn nhất có <b>${ans.length} chữ số</b>${ans.length > 12 ? "" : `: <b>${ans}</b>`}.`, `The largest number has <b>${ds(ans.length)}</b>${ans.length > 12 ? "" : `: <b>${ans}</b>`}.`], { ...E, lines: ans === "0" ? [5] : [6, 7] });
    push(3, ["Chi phí", "Cost"], ["Mỗi mức tiêu thử 9 chữ số: <b>9 × target</b> bước, cộng thêm lúc ghép số.", "Nine digits per amount: <b>9 × target</b> steps, plus building the number."], E);
    push(3, ["Điều nên nhớ", "What to remember"], ["Tách hai câu hỏi: <b>dài nhất bao nhiêu</b> trước, rồi <b>lấy chữ số lớn nhất từ trái sang</b> mà vẫn giữ được độ dài đó.", "Split it in two: <b>how long can it be</b>, then <b>the largest digit from the left</b> that keeps that length."], E);
    return { answer: ans, steps, cost, T, best, small };
  },

  draw(st, g, { cost, T, best, small }) {
    const { W } = g, side = W > 640, lab = side ? 90 : 54, u = Math.min(side ? 56 : 34, (W - lab - 4) / 9), x0 = (W - lab - u * 9) / 2 + lab; g.text("l1", x0 - 8, 20, ["chữ số", "digit"], { size: 14, a: "end" }); g.text("l2", x0 - 8, 54, ["giá", "price"], { size: 14, a: "end" });
    cost.forEach((c, i) => { const d = i + 1, on = st.dig?.includes(d), no = st.no?.includes(d), cc = on ? "g1" : no ? "red" : "soft"; g.box("d" + d, x0 + (i + 0.5) * u, 20, u - 4, 32, { t: String(d), size: 18, bold: true, c: cc, fill: on || no ? "tint" : "pane", on, r: 6 }); g.text("p" + d, x0 + (i + 0.5) * u, 54, String(c), { size: 16, bold: on, c: on ? "g1" : "ink" }); });
    if (small && st.upto !== undefined) { const n = T + 1, v = Math.min(side ? 56 : 34, (W - 4) / n), L = (W - v * n) / 2, X = (t) => L + (t + 0.5) * v, y = 172; g.text("tl", W / 2, 90, ["nhiều chữ số nhất khi tiêu vừa hết", "most digits when spending exactly"], { size: 14 }); for (let t = 0; t <= T; t++) { const kn = t <= st.upto, now = t === st.i, w = t === st.win, s = st.src?.includes(t), c = now ? "g2" : w ? "g1" : s ? "g0" : "soft"; g.text("t" + t, X(t), y + 32, String(t), { size: 14, bold: now }); g.box("b" + t, X(t), y, v - 4, 34, { t: kn ? (best[t] < 0 ? "×" : String(best[t])) : "", size: 17, bold: c !== "soft", c, fill: c === "soft" ? "pane" : "tint", on: now, dim: kn && best[t] < 0 && !now, r: 5 }); } if (st.win >= 0) { const len = st.i - st.win; g.line("arc", X(st.win), y - 20, X(st.i), y - 20, { bend: Math.min(34, 10 + len * 5), arrow: true, c: "g1", w: 2.5 }); g.text("arct", (X(st.win) + X(st.i)) / 2, y - 36 - Math.min(34, 10 + len * 5) * 0.5 + (len > 3 ? 14 : 4), "", { size: 14 }); }
      if (st.out) { const m = st.out.length, z = Math.min(44, (W - 10) / Math.max(m, 1)); [...st.out].forEach((d, i) => g.box("o" + i, W / 2 + (i - ((st.fin ? m : Math.max(m, best[T])) - 1) / 2) * z, 250, z - 6, 42, { t: d, size: 22, bold: true, c: "g2", fill: "tint", on: st.fin || i === m - 1, r: 7 })); } }
    g.text("floor", 0, 278, "");
  },
};
