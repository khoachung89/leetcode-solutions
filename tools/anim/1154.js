const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1154, Day of the Year. Decide whether February has 29 days, add the full months before, then the day. Viewers play, pause, step or scrub, switch language, change speed and try random dates. It reads like a calendar arithmetic visualizer.",
  samples: {
    main: { name: ["Năm nhuận", "A leap year"], input: ["2004-05-09"] },
    plain: { name: ["Năm thường", "An ordinary year"], input: ["2019-02-10"] },
    century: { name: ["Năm 1900", "The year 1900"], input: ["1900-03-01"] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n), y = 1900 + f(120), m = 1 + f(12), d = 1 + f(28); return [`${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`]; },
  code: [
    "year, month, day = parts of the date",
    "days = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]",
    "if year % 4 == 0 and year % 100 != 0 or year % 400 == 0:",
    "    days[1] = 29",
    "return sum(days[:month - 1]) + day",
  ],

  record([date]) {
    const [Y, M, D] = date.split("-").map(Number), steps = [], days = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    // Reference answer: let the calendar of the language count the days.
    const plain = Math.round((Date.UTC(Y, M - 1, D) - Date.UTC(Y, 0, 1)) / 864e5) + 1, leap = Y % 4 === 0 && Y % 100 !== 0 || Y % 400 === 0;
    let sum = 0;
    const calc = () => [{ c: "g2", t: [`tổng <strong>${sum}</strong>`, `total <strong>${sum}</strong>`] }], EN = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, feb: 28, full: 0, ...extra });

    push(0, ["Ngày này là ngày thứ mấy trong năm?", "Which day of the year is it?"], [`<b>${D}/${M}/${Y}</b>. Ngày 1 tháng 1 là ngày thứ 1.`, `<b>${EN[M - 1]} ${D}, ${Y}</b>. January 1 is day 1.`]);
    push(0, [`Ở đây là ngày thứ ${plain}`, `Here it is day ${plain}`], M > 1 ? [`${M - 1} tháng trọn vẹn, cộng thêm ${D} ngày.`, `${M - 1} full month${M === 2 ? "" : "s"} plus ${D} day${D === 1 ? "" : "s"}.`] : ["Vẫn đang ở tháng 1.", "It is still January."], { full: M - 1, part2: true, feb: leap ? 29 : 28 });
    push(1, ["Năm chia hết cho 4 là nhuận?", "Is every fourth year a leap year?"], ["Chưa đủ: <b>1900 không nhuận</b>, còn <b>2000 thì nhuận</b>.", "Not quite: <b>1900 was not</b> a leap year, yet <b>2000 was</b>."]);
    push(1, ["Ba luật của năm nhuận", "The three leap year rules"], ["Chia hết cho 4 thì nhuận. <b>Nhưng</b> chia hết cho 100 thì không, <b>trừ khi</b> cũng chia hết cho 400. Rồi chỉ việc cộng.", "Divisible by 4 is a leap year. <b>But</b> divisible by 100 is not, <b>unless</b> it is also divisible by 400. Then simply add."]);

    push(2, [`Tách ra: ${Y}, ${M}, ${D}`, `Split: ${Y}, ${M}, ${D}`], ["Năm, tháng, ngày.", "Year, month, day."], { calc: calc(), lines: [0, 1] });
    const why = Y % 4 ? ["không chia hết cho 4", "is not divisible by 4"] : Y % 100 ? ["chia hết cho 4, không chia hết cho 100", "is divisible by 4 but not by 100"] : Y % 400 ? ["chia hết cho 100 mà không chia hết cho 400", "is divisible by 100 but not by 400"] : ["chia hết cho 400", "is divisible by 400"];
    if (leap) days[1] = 29;
    push(2, leap ? [`${Y} là năm nhuận`, `${Y} is a leap year`] : [`${Y} không nhuận`, `${Y} is not a leap year`], [`Vì ${why[0]}. Tháng 2 có <b>${days[1]} ngày</b>.`, `It ${why[1]}. February has <b>${days[1]} days</b>.`], { feb: days[1], now: 1, calc: calc(), lines: leap ? [2, 3] : [2] });
    for (let k = 0; k < M - 1; k++) { sum += days[k]; push(2, [`Cộng tháng ${k + 1}: ${days[k]} ngày`, `Add ${EN[k]}: ${days[k]} days`], [`${sum - days[k]} + ${days[k]} = <b>${sum}</b>.`, `${sum - days[k]} + ${days[k]} = <b>${sum}</b>.`], { feb: days[1], full: k + 1, now: k, calc: calc(), lines: [4] }); }
    sum += D;
    push(2, [`Cộng ${D} ngày của tháng ${M}`, `Add ${D} day${D === 1 ? "" : "s"} of ${EN[M - 1]}`], [`${sum - D} + ${D} = <b>${sum}</b>.`, `${sum - D} + ${D} = <b>${sum}</b>.`], { feb: days[1], full: M - 1, part2: true, now: M - 1, calc: calc(), lines: [4] });
    if (sum !== plain) throw new Error("recorded run differs from the calendar");

    const end = { feb: days[1], full: M - 1, part2: true };
    push(3, ["Xong", "Done"], [`Trả về <b>${sum}</b>.`, `Return <b>${sum}</b>.`], { ...end, lines: [4] });
    push(3, ["Chi phí", "Cost"], ["Nhiều nhất 12 phép cộng: <b>O(1)</b> thời gian và bộ nhớ.", "At most 12 additions: <b>O(1)</b> time and memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Chỉ cộng các tháng <b>đã qua trọn vẹn</b>, là tháng 1 tới tháng trước. Bài 1360 và 1185 dùng cùng cách đếm ngày.", "Add only the months <b>fully passed</b>, up to the one before. 1360 and 1185 count days the same way."], end);
    return { D, M, answer: sum, steps };
  },

  draw(st, g, { D, M }) {
    const { W } = g, days = [31, st.feb, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31], cols = W < 560 ? 4 : 6, p = Math.min(92, (W - 10) / cols), w = p - 8, h = 58, rows = 12 / cols;
    days.forEach((d, k) => { const x = W / 2 + (k % cols - (cols - 1) / 2) * p, y = 12 + h / 2 + Math.floor(k / cols) * (h + 10), full = k < st.full, here = k === M - 1, some = st.part2 && here, c = full ? "g2" : here ? "g1" : "g0"; g.box("m" + k, x, y, w, h, { t: "", c, fill: full ? "tint" : "pane", on: st.now === k, r: 9, layer: 0, dim: st.part > 1 && !full && !here && k !== st.now && .45 }); if (some) g.box("f", x - w / 2 + w * D / d / 2, y, w * D / d, h - 2, { t: "", c: "g1", fill: "tint", r: 7, layer: 0 }); g.text("n" + k, x, y - 13, [`tháng ${k + 1}`, ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][k]], { size: 14, c }); g.text("d" + k, x, y + 11, some ? `${D} / ${d}` : String(d), { size: 19, bold: true, c: full || some ? c : "ink" }); });
    g.text("floor", 0, 12 + rows * (h + 10), "");
  },
};
