const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1185, Day of the Week. Count the days since a known Friday, then keep the remainder by seven. Viewers play, pause, step or scrub, switch language, change speed and try random dates. It reads like a calendar arithmetic visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [31, 8, 2019] },
    leap: { name: ["Ngày 29 tháng 2", "February 29"], input: [29, 2, 2000] },
    first: { name: ["Ngày mốc", "The starting day"], input: [1, 1, 1971] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n); return [1 + f(28), 1 + f(12), 1971 + f(130)]; },
  code: [
    "days = 0  # since 1971-01-01, a Friday",
    "for y in range(1971, year):",
    "    days += 366 if is_leap(y) else 365",
    "for m in range(1, month):",
    "    days += days in month m of this year",
    "days += day - 1",
    "return names[(5 + days) % 7]",
  ],

  record([day, month, year]) {
    const EN = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], VI = ["Chủ Nhật", "thứ Hai", "thứ Ba", "thứ Tư", "thứ Năm", "thứ Sáu", "thứ Bảy"], ML = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31], leap = (y) => y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0);
    // Reference answer: ask the calendar of the language.
    const plain = new Date(Date.UTC(year, month - 1, day)).getUTCDay(), steps = [], sums = [];
    const vi = (v) => v.toLocaleString("vi-VN"), en = (v) => v.toLocaleString("en-US");
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, sums: [...sums], ...extra });

    push(0, ["Ngày này là thứ mấy?", "What day of the week is it?"], [`Ngày <b>${day}/${month}/${year}</b>. Đề cho năm từ 1971 đến 2100.`, `The date is <b>${year}-${month}-${day}</b>. Years run from 1971 to 2100.`]);
    push(0, [`Ở đây là ${VI[plain]}`, `Here it is a ${EN[plain]}`], ["Trả về tên thứ bằng tiếng Anh.", "Return the English name of the day."], { end: plain });
    push(1, ["Lật lịch từng ngày?", "Turn the calendar day by day?"], ["Có thể tới hơn <b>47.000 ngày</b>. Không cần đi từng ngày như vậy.", "That may be over <b>47,000 days</b>. There is no need to walk them all."]);
    push(1, ["Cứ 7 ngày lại lặp lại", "Everything repeats after 7 days"], ["Biết <b>1/1/1971 là thứ Sáu</b>. Đếm số ngày từ đó, rồi chỉ giữ <b>phần dư khi chia 7</b>.", "We know <b>January 1, 1971 was a Friday</b>. Count the days since then and keep <b>the remainder by 7</b>."], { start: true });

    let ys = 0, lc = 0, ms = 0;
    for (let y = 1971; y < year; y++) { ys += leap(y) ? 366 : 365; lc += leap(y); }
    for (let m = 1; m < month; m++) ms += ML[m - 1] + (m === 2 && leap(year) ? 1 : 0);
    const N = year - 1971, days = ys + ms + day - 1, end = (5 + days) % 7;
    push(2, ["Mốc: thứ Sáu", "Start: a Friday"], ["Chưa đếm ngày nào.", "No days counted yet."], { start: true, lines: [0] });
    sums.push(ys); push(2, [`Các năm trọn: ${vi(ys)} ngày`, `Full years: ${en(ys)} days`], N ? [`${N} năm, trong đó <b>${lc} năm nhuận</b>: ${N} × 365 + ${lc}.`, `${N} year${N === 1 ? "" : "s"}, <b>${lc} of them leap</b>: ${N} × 365 + ${lc}.`] : ["Vẫn ở năm 1971.", "Still in 1971."], { start: true, now: 0, lines: [1, 2] });
    sums.push(ms); push(2, [`Các tháng trọn: ${vi(ms)} ngày`, `Full months: ${en(ms)} days`], month > 1 ? [`${month - 1} tháng đầu của năm ${year}${leap(year) && month > 2 ? ", tháng 2 có 29 ngày" : ""}.`, `The first ${month - 1} month${month === 2 ? "" : "s"} of ${year}${leap(year) && month > 2 ? ", with 29 days in February" : ""}.`] : ["Vẫn ở tháng 1.", "Still in January."], { start: true, now: 1, lines: [3, 4] });
    sums.push(day - 1); push(2, [`Trong tháng: ${day} − 1 = ${day - 1}`, `Within the month: ${day} − 1 = ${day - 1}`], ["Trừ 1 vì ngày mùng 1 cách đầu tháng 0 ngày.", "Subtract 1 because the 1st is 0 days into the month."], { start: true, now: 2, lines: [5] });
    push(2, [`Tổng ${vi(days)}, chia 7 dư ${days % 7}`, `${en(days)} in all, remainder ${days % 7}`], [`Từ thứ Sáu đi tiếp <b>${days % 7} ngày</b>: ${VI[end]}.`, `Move <b>${days % 7} day${days % 7 === 1 ? "" : "s"}</b> on from Friday: ${EN[end]}.`], { start: true, end, lines: [6] });
    if (end !== plain) throw new Error("recorded run differs from the calendar");

    push(3, ["Xong", "Done"], [`Trả về <b>${EN[end]}</b>.`, `Return <b>${EN[end]}</b>.`], { end, lines: [6] });
    push(3, ["Chi phí", "Cost"], ["Nhiều nhất 129 năm và 11 tháng để cộng: coi như <b>O(1)</b>.", "At most 129 years and 11 months to add: effectively <b>O(1)</b>."], { end });
    push(3, ["Điều nên nhớ", "What to remember"], ["Bài lịch: chọn <b>một ngày mốc</b> đã biết, đổi mọi thứ ra số ngày, rồi <b>chia lấy dư</b>. Bài 1360 cũng đổi ra số ngày.", "For calendar tasks pick <b>a known day</b>, turn everything into days, then <b>take the remainder</b>. 1360 counts days too."], { end });
    return { answer: EN[end], steps };
  },

  draw(st, g) {
    const { W } = g, p = Math.min(92, (W - 10) / 7), s = p - Math.min(8, p * .14), X = (i) => W / 2 + (i - 3) * p, y2 = 136, q = Math.min(150, (W - 10) / 3), lab = [["năm", "years"], ["tháng", "months"], ["ngày", "days"]], sh = [["CN", "Sun"], ["T2", "Mon"], ["T3", "Tue"], ["T4", "Wed"], ["T5", "Thu"], ["T6", "Fri"], ["T7", "Sat"]];
    lab.forEach((w, k) => { const x = W / 2 + (k - 1) * q, v = st.sums[k]; g.text("l" + k, x, 13, w, { size: 15, c: "soft" }); g.box("s" + k, x, 46, q - 12, 42, { t: v === undefined ? "" : [v.toLocaleString("vi-VN"), v.toLocaleString("en-US")], size: 20, c: ["g0", "g3", "g4"][k], fill: v === undefined ? "none" : "tint", dash: v === undefined, on: st.now === k }); });
    sh.forEach((w, i) => { const e = st.end === i, b = st.start && i === 5; g.box("d" + i, X(i), y2, s, 44, { t: w, size: Math.min(19, s * .4), c: e ? "g2" : b ? "g1" : "g0", fill: e || b ? "tint" : "pane", on: e || b }); });
    if (st.start) g.text("st", X(5), y2 + 38, ["mốc", "start"], { size: 14, c: "g1" });
    if (st.start && st.end !== undefined && st.end !== 5) g.line("go", X(5), y2 - 27, X(st.end), y2 - 27, { bend: st.end > 5 ? 12 : -14, arrow: true, c: "g2", w: 3 });
    g.text("floor", 0, y2 + 52, "");
  },
};
