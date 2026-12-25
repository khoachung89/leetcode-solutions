const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 551, Student Attendance Record I. One counter collects absences and another follows the current run of late days. Viewers play, pause, step or scrub, switch language, change speed and try random records. It reads like a streak checking visualizer.",
  limit: 60,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["PPALLP"] },
    late: { name: ["Trễ 3 ngày liền", "Late 3 days running"], input: ["LLPLLLA"] },
    absent: { name: ["Vắng 2 ngày", "Absent twice"], input: ["PAPLPLPAP"] },
  },
  random() { return [Array.from({ length: 4 + Math.floor(Math.random() * 7) }, () => { const r = Math.random(); return r < .15 ? "A" : r < .5 ? "L" : "P"; }).join("")]; },
  code: [
    "absences = late_streak = 0",
    "for ch in s:",
    "    if ch == \"A\":",
    "        absences += 1",
    "        if absences >= 2: return False",
    "    if ch == \"L\":",
    "        late_streak += 1",
    "        if late_streak >= 3: return False",
    "    else: late_streak = 0",
    "return True",
  ],

  record([s]) {
    const absent = s.split("A").length - 1, plain = absent < 2 && !s.includes("LLL"), steps = [];
    let a = 0, l = 0, answer = true, stop;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, a, l, ...extra }), bar = () => [{ c: a > 1 ? "red" : "g1", t: [`vắng <strong>${a}</strong> / 1`, `absent <strong>${a}</strong> / 1`] }, { c: l > 2 ? "red" : "g3", t: [`trễ liền <strong>${l}</strong> / 2`, `late in a row <strong>${l}</strong> / 2`] }];

    push(0, ["Có được thưởng chuyên cần không?", "Does the student earn the award?"], ["P: có mặt, A: vắng, L: đi trễ. Được thưởng khi vắng <b>dưới 2 ngày</b> và <b>không bao giờ trễ 3 ngày liền</b>.", "P: present, A: absent, L: late. The award needs <b>fewer than 2</b> absences and <b>never 3 late days in a row</b>."]);
    push(0, plain ? ["Ở đây là có", "Here the answer is yes"] : ["Ở đây là không", "Here the answer is no"], plain ? ["Không vi phạm điều nào.", "Neither rule is broken."] : absent > 1 ? [`Vắng tới <b>${absent}</b> ngày.`, `There are <b>${absent}</b> absences.`] : ["Có <b>LLL</b>: trễ 3 ngày liền.", "It contains <b>LLL</b>: 3 late days running."], { verdict: plain });
    push(1, ["Đếm tổng số ngày trễ?", "Count all the late days?"], [`Ở đây trễ tổng cộng ${s.split("L").length - 1} ngày, nhưng <b>tổng không quan trọng</b>. Chỉ các ngày <b>liền nhau</b> mới tính.`, `There are ${s.split("L").length - 1} in total, but <b>the total does not matter</b>. Only days <b>in a row</b> do.`]);
    push(1, ["Hai bộ đếm khác tính nhau", "Two counters of different kinds"], ["Vắng: <b>cộng dồn mãi</b>. Trễ: <b>về 0</b> ngay khi gặp ngày không trễ.", "Absences <b>only add up</b>. Late days <b>go back to 0</b> on any day that is not late."]);

    push(2, ["Cả hai bắt đầu từ 0", "Both start at 0"], ["Đọc từng ngày.", "Read day by day."], { calc: bar(), lines: [0] });
    for (let i = 0; i < s.length && answer; i++) {
      const c = s[i], was = l;
      if (c === "A") { a++; if (a >= 2) answer = false; }
      if (answer) { if (c === "L") { l++; if (l >= 3) answer = false; } else l = 0; }
      if (!answer) stop = i;
      const reset = was && c !== "L" ? [` Chuỗi trễ ${was} ngày bị cắt.`, ` The late run of ${was} is cut.`] : ["", ""];
      push(2, c === "P" ? [`Ngày ${i + 1}: có mặt`, `Day ${i + 1}: present`] : c === "A" ? [`Ngày ${i + 1}: vắng lần ${a}`, `Day ${i + 1}: absence ${a}`] : [`Ngày ${i + 1}: trễ ${l} ngày liền`, `Day ${i + 1}: late, ${l} in a row`], !answer ? ["<b>Vi phạm!</b> Dừng ngay, không cần đọc tiếp.", "<b>Rule broken!</b> Stop here, no need to read on."] : [`${c === "P" ? "Không có gì phải đếm." : c === "A" ? "Vẫn còn được phép." : l === 2 ? "Thêm một ngày nữa là hỏng." : "Chưa sao."}${reset[0]}`, `${c === "P" ? "Nothing to count." : c === "A" ? "Still allowed." : l === 2 ? "One more would spoil it." : "Fine so far."}${reset[1]}`], { i, bad: !answer, calc: bar(), lines: c === "A" ? answer ? [1, 2, 3, 4, 8] : [1, 2, 3, 4] : c === "L" ? [1, 5, 6, 7] : [1, 8] });
    }
    if (answer !== plain) throw new Error("recorded run differs from searching the text");

    const end = { verdict: answer, stop };
    push(3, ["Xong", "Done"], [`Trả về <b>${answer}</b>.`, `Return <b>${answer}</b>.`], { ...end, lines: [answer ? 9 : a > 1 ? 4 : 7] });
    push(3, ["Chi phí", "Cost"], ["Một lượt: thời gian <b>O(n)</b>. Hai bộ đếm: bộ nhớ <b>O(1)</b>.", "One pass: <b>O(n)</b> time. Two counters: <b>O(1)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["“Liền nhau” nghĩa là bộ đếm phải <b>về 0 khi bị ngắt</b>. “Tổng cộng” thì không bao giờ về 0.", "“In a row” means the counter must <b>reset when broken</b>. “In total” never resets."], end);
    return { s, answer, steps };
  },

  draw(st, g, { s }) {
    const { W } = g, n = s.length, p = Math.min(60, (W - 10) / Math.max(n, 4)), c = p - Math.min(6, p * .12), y = 34, X = (k) => W / 2 + (k - (n - 1) / 2) * p, tone = { P: "g0", A: "g1", L: "g3" }, at = st.i ?? n;
    [...s].forEach((ch, k) => { const now = st.i === k, run = st.part === 2 && st.i !== undefined && k <= st.i && k > st.i - st.l, cut = st.i < k || st.stop < k; g.box("c" + k, X(k), y, c, c, { t: ch, size: c * .5, c: now && st.bad ? "red" : tone[ch], fill: ch === "P" ? "pane" : "tint", on: now || run, dim: cut && .4 }); });
    // Two gauges: slots fill up, and the last slot is the forbidden one.
    if (st.part === 2) [["vắng", "absent", st.a, 2, "g1"], ["trễ liền", "late in a row", st.l, 3, "g3"]].forEach(([vi, en, v, max, col], q) => {
      const x = W / 2 + (q ? 1 : -1) * Math.min(150, W / 4), y2 = 128;
      for (let k = 0; k < max; k++) g.box(`g${q}-${k}`, x + (k - (max - 1) / 2) * 40, y2, 34, 34, { t: "", c: k === max - 1 ? "red" : col, fill: k < v ? "solid" : "none", dash: k === max - 1 && k >= v, r: 17, on: k < v && k === max - 1 });
      g.text("l" + q, x, y2 + 36, [vi, en], { size: 15, c: col });
    });
    else if (st.verdict !== undefined) g.text("v", W / 2, 128, st.verdict ? ["được thưởng", "award earned"] : ["không được thưởng", "no award"], { size: 21, bold: true, c: st.verdict ? "g2" : "red" });
    g.text("floor", 0, 176, "");
  },
};
