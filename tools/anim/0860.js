const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 860, Lemonade Change. For a twenty, give back a ten and a five first, because fives are the most useful. Viewers play, pause, step or scrub, switch language, change speed and try random queues. It reads like a greedy algorithm visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 5, 5, 10, 5, 20, 20]] },
    no: { name: ["Hết tiền thối", "Out of change"], input: [[5, 5, 10, 10, 20]] },
    three: { name: ["Ba tờ 5", "Three fives"], input: [[5, 5, 5, 20]] },
  },
  random() { const n = 6 + Math.floor(Math.random() * 4); return [Array.from({ length: n }, (_, i) => { const r = Math.random(); return i < 1 || r < .55 ? 5 : r < .8 ? 10 : 20; })]; },
  code: [
    "fives = tens = 0",
    "for bill in bills:",
    "    if bill == 5: fives += 1",
    "    elif bill == 10:",
    "        if fives == 0: return False",
    "        fives -= 1; tens += 1",
    "    elif tens > 0 and fives > 0: tens -= 1; fives -= 1",
    "    elif fives >= 3: fives -= 3",
    "    else: return False",
    "return True",
  ],

  record([bills]) {
    const n = bills.length, steps = [];
    // Reference answer: try both ways of paying back fifteen.
    const can = (i, f, t) => i === n ? true : f < 0 || t < 0 ? false : bills[i] === 5 ? can(i + 1, f + 1, t) : bills[i] === 10 ? f > 0 && can(i + 1, f - 1, t + 1) : t > 0 && f > 0 && can(i + 1, f - 1, t - 1) || f > 2 && can(i + 1, f - 3, t), plain = can(0, 0, 0);
    let f = 0, t = 0, answer = true, last = 9, stop;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, f, t, ...extra });

    push(0, ["Có thối đủ tiền cho mọi khách?", "Can everyone get change?"], ["Mỗi ly nước giá <b>5 đồng</b>. Khách xếp hàng, trả bằng tờ 5, 10 hoặc 20. Lúc đầu trong tay <b>không có tiền</b>.", "Each lemonade costs <b>5</b>. Customers in a line pay with a 5, 10 or 20. We start with <b>no money</b>."]);
    push(0, plain ? ["Ở đây là được", "Here the answer is yes"] : ["Ở đây là không", "Here the answer is no"], plain ? ["Khách nào cũng được thối đúng.", "Every customer gets the right change."] : ["Tới một lúc không thối nổi.", "At some point we cannot pay back."]);
    push(1, ["Thử mọi cách thối?", "Try every way to pay back?"], ["Chỉ tờ 20 mới có hai cách: <b>10 + 5</b> hoặc <b>5 + 5 + 5</b>. Thử hết thì số khả năng <b>tăng gấp đôi</b> mỗi lần.", "Only a 20 has two ways: <b>10 + 5</b> or <b>5 + 5 + 5</b>. Trying all <b>doubles</b> the cases each time."]);
    push(1, ["Giữ tờ 5 lại càng nhiều càng tốt", "Hold on to the fives"], ["Tờ 5 thối được cho <b>cả tờ 10 lẫn tờ 20</b>. Tờ 10 chỉ thối được cho tờ 20. Vậy hễ có tờ 10 thì <b>dùng tờ 10 trước</b>.", "A five helps with <b>both a 10 and a 20</b>. A ten helps only with a 20. So when there is a ten, <b>use it first</b>."]);

    push(2, ["Trong tay chưa có gì", "Nothing in hand"], ["Phục vụ từng khách.", "Serve one customer at a time."], { hand: true, lines: [0] });
    for (let i = 0; i < n; i++) {
      const b = bills[i];
      let say, lines, gave = [0, 0], fail = false;
      if (b === 5) { f++; say = ["Vừa đủ tiền. Cất tờ 5.", "Exact money. Keep the five."]; lines = [1, 2]; }
      else if (b === 10 && f) { f--; t++; gave = [1, 0]; say = ["Thối <b>5</b>. Cất tờ 10.", "Give back <b>5</b>. Keep the ten."]; lines = [1, 3, 5]; }
      else if (b === 20 && t && f) { t--; f--; gave = [1, 1]; say = ["Cần thối 15: đưa <b>10 + 5</b>, giữ lại các tờ 5 khác.", "Fifteen to give: hand over <b>10 + 5</b> and save the other fives."]; lines = [1, 6]; }
      else if (b === 20 && f > 2) { f -= 3; gave = [3, 0]; say = ["Không có tờ 10: đành đưa <b>5 + 5 + 5</b>.", "No ten in hand: we must give <b>5 + 5 + 5</b>."]; lines = [1, 7]; }
      else { fail = true; answer = false; stop = i; last = b === 10 ? 4 : 8; say = [`Cần thối ${b - 5} mà không đủ. <b>Dừng.</b>`, `${b - 5} to give back, and we cannot. <b>Stop.</b>`]; lines = [1, last]; }
      push(2, [`Khách ${i + 1} đưa tờ ${b}`, `Customer ${i + 1} pays with ${b}`], say, { i, gave, fail, hand: true, lines });
      if (fail) break;
    }
    if (answer !== plain) throw new Error("recorded run differs from trying both ways");

    push(3, ["Xong", "Done"], [`Trả về <b>${answer}</b>.`, `Return <b>${answer}</b>.`], { hand: true, end: true, stop, lines: [last] });
    push(3, ["Chi phí", "Cost"], ["Mỗi khách một bước: thời gian <b>O(n)</b>. Chỉ hai số đếm: bộ nhớ <b>O(1)</b>.", "One step per customer: <b>O(n)</b> time. Two counters: <b>O(1)</b> memory."], { hand: true, end: true, stop });
    push(3, ["Điều nên nhớ", "What to remember"], ["Tham lam: tiêu thứ <b>ít linh hoạt nhất</b> trước, để dành thứ <b>dùng được nhiều nơi</b>.", "Greedy: spend the <b>least flexible</b> thing first and save what <b>fits everywhere</b>."], { hand: true, end: true, stop });
    return { bills, most: Math.max(3, ...steps.map((s) => Math.max(s.f + (s.gave?.[0] ?? 0), s.t + (s.gave?.[1] ?? 0)))), answer, steps };
  },

  draw(st, g, { bills, most }) {
    const { W } = g, n = bills.length, cols = Math.min(n, W < 500 ? 10 : 20), p = Math.min(60, (W - 12) / Math.max(cols, 5)), rows = Math.ceil(n / cols), tone = { 5: "g2", 10: "g0", 20: "g3" }, X = (i) => W / 2 + (i % cols - (cols - 1) / 2) * p, Y = (i) => 42 + Math.floor(i / cols) * 50;
    g.text("lq", W / 2, 12, ["hàng khách", "the queue"], { size: 14, c: "soft" });
    bills.forEach((b, i) => { const now = st.i === i, past = st.end ? st.stop === undefined || i < st.stop : st.i !== undefined && i < st.i, bad = now && st.fail || st.end && st.stop === i; g.box("b" + i, X(i), Y(i), p - 7, 36, { t: String(b), size: Math.min(19, p * .4), c: bad ? "red" : tone[b], fill: now || bad ? "tint" : "pane", on: now || bad, dim: past && !st.end && .35 }); });
    const y2 = 42 + (rows - 1) * 50 + 74, lab = 62, q = Math.min(48, (W - lab - 14) / most), x0 = W / 2 - (lab + most * q) / 2 + lab;
    if (st.hand) [[5, st.f, st.gave?.[0] ?? 0], [10, st.t, st.gave?.[1] ?? 0]].forEach(([v, have, gave], r) => {
      const y = y2 + r * 52;
      g.text("h" + v, x0 - lab / 2, y, [`tờ ${v}: ${have}`, `${v}s: ${have}`], { size: 15, bold: true, c: tone[v] });
      for (let k = 0; k < have + gave; k++) { const out = k >= have; g.box(`m${v}_${k}`, x0 + (k + .5) * q, y, q - 6, 36, { t: String(v), size: Math.min(18, q * .42), c: out ? "red" : tone[v], fill: out ? "none" : "tint", dash: out }); }
    });
    g.text("floor", 0, y2 + 82, "");
  },
};
