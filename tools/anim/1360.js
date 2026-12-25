const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1360, Number of Days Between Two Dates. Turn both dates into day counts from one fixed start and subtract. Viewers play, pause, step or scrub, switch language, change speed and try random dates. It reads like a calendar arithmetic visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["2020-01-15", "2019-12-31"] },
    leap: { name: ["Qua ngày 29/2", "Across February 29"], input: ["2000-03-01", "2000-02-28"] },
    next: { name: ["Hôm sau", "The next day"], input: ["2019-06-29", "2019-06-30"] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n), d = () => `${1971 + f(130)}-${String(1 + f(12)).padStart(2, "0")}-${String(1 + f(28)).padStart(2, "0")}`; return [d(), d()]; },
  code: [
    "def days(date):  # since 1971-01-01",
    "    y, m, d = parts of the date",
    "    total = days of the full years 1971..y-1",
    "    total += days of the full months 1..m-1",
    "    return total + d - 1",
    "return abs(days(date1) - days(date2))",
  ],

  record([A, B]) {
    const steps = [], leap = (y) => y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0), ML = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31], vi = (v) => v.toLocaleString("vi-VN"), en = (v) => v.toLocaleString("en-US"), rows = [[], []];
    // Reference answer: let the calendar of the language subtract.
    const plain = Math.abs(Math.round((Date.parse(A) - Date.parse(B)) / 864e5)), D = [A, B].map((s) => s.split("-").map(Number)), viD = D.map(([y, m, d]) => `${d}/${m}/${y}`), s = (k) => k === 1 ? "" : "s";
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, rows: rows.map((r) => [...r]), ...extra });

    push(0, ["Hai ngày cách nhau bao nhiêu ngày?", "How many days lie between two dates?"], [`Từ <b>${viD[0]}</b> tới <b>${viD[1]}</b>. Ngày nào trước cũng được.`, `From <b>${A}</b> to <b>${B}</b>. Either may come first.`]);
    push(0, [`Ở đây là ${vi(plain)} ngày`, `Here it is ${en(plain)} day${s(plain)}`], ["Trả về số không âm.", "The answer is never negative."]);
    push(1, ["Trừ năm, trừ tháng, trừ ngày?", "Subtract years, months and days?"], ["Tháng <b>dài ngắn khác nhau</b>, lại thêm năm nhuận: rất dễ sai.", "Months <b>differ in length</b> and leap years interfere: easy to get wrong."]);
    push(1, ["Cùng đếm từ một ngày mốc", "Count both from one fixed day"], ["Đổi mỗi ngày thành <b>số ngày kể từ 1/1/1971</b>. Lúc đó chỉ còn một phép trừ.", "Turn each date into <b>days since January 1, 1971</b>. Then a single subtraction is left."]);

    const tot = D.map(([y, m, d], k) => {
      let ys = 0, lc = 0, ms = 0;
      for (let q = 1971; q < y; q++) { ys += leap(q) ? 366 : 365; lc += leap(q); }
      for (let q = 1; q < m; q++) ms += ML[q - 1] + (q === 2 && leap(y) ? 1 : 0);
      const N = y - 1971, name = [viD[k], k ? B : A];
      rows[k].push(ys); push(2, [`${name[0]}: năm trọn ${vi(ys)}`, `${name[1]}: full years ${en(ys)}`], [`${N} năm × 365 + ${lc} ngày nhuận.`, `${N} year${s(N)} × 365 + ${lc} leap day${s(lc)}.`], { k, c: 0, lines: [0, 1, 2] });
      rows[k].push(ms); push(2, [`${name[0]}: tháng trọn ${ms}`, `${name[1]}: full months ${ms}`], m > 1 ? [`${m - 1} tháng đầu năm ${y}${m > 2 ? leap(y) ? ", tháng 2 có 29 ngày" : ", tháng 2 có 28 ngày" : ""}.`, `The first ${m - 1} month${s(m - 1)} of ${y}${m > 2 ? leap(y) ? ", February has 29" : ", February has 28" : ""}.`] : ["Đang ở tháng 1.", "It is January."], { k, c: 1, lines: [3] });
      rows[k].push(d - 1, ys + ms + d - 1); push(2, [`${name[0]}: tổng ${vi(ys + ms + d - 1)}`, `${name[1]}: total ${en(ys + ms + d - 1)}`], [`Cộng thêm ${d} − 1 = ${d - 1}.`, `Add ${d} − 1 = ${d - 1}.`], { k, c: 3, lines: [4] });
      return ys + ms + d - 1;
    }), answer = Math.abs(tot[0] - tot[1]), hi = Math.max(...tot), lo = Math.min(...tot);
    if (answer !== plain) throw new Error("recorded run differs from the calendar");
    push(2, [`${vi(hi)} − ${vi(lo)} = ${vi(answer)}`, `${en(hi)} − ${en(lo)} = ${en(answer)}`], ["Lấy giá trị tuyệt đối nên thứ tự không quan trọng.", "The absolute value makes the order irrelevant."], { diff: true, lines: [5] });

    push(3, ["Xong", "Done"], [`Trả về <b>${answer}</b>.`, `Return <b>${answer}</b>.`], { diff: true, lines: [5] });
    push(3, ["Chi phí", "Cost"], ["Nhiều nhất 129 năm và 11 tháng cho mỗi ngày: coi như <b>O(1)</b>.", "At most 129 years and 11 months per date: effectively <b>O(1)</b>."], { diff: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Muốn so hai thứ phức tạp, đổi cả hai về <b>một con số chung gốc</b> rồi trừ. Bài 1185 và 1154 dùng cùng phép đếm.", "To compare two awkward things, turn both into <b>numbers from one origin</b> and subtract. 1185 and 1154 count the same way."], { diff: true });
    return { viD, A, B, tot, answer, steps };
  },

  draw(st, g, { viD, A, B, tot, answer }) {
    const { W } = g, room = Math.min(W - 10, 560), q = room / 4, X = (i) => W / 2 + (i - 1.5) * q, head = [["năm", "years"], ["tháng", "months"], ["ngày", "days"], ["tổng", "total"]], C = ["g0", "g1"], loc = (v) => [v.toLocaleString("vi-VN"), v.toLocaleString("en-US")];
    head.forEach((h, i) => g.text("h" + i, X(i), 13, h, { size: 15, c: "soft" }));
    [0, 1].forEach((k) => { const y = 74 + k * 82; g.text("d" + k, W / 2, y - 34, [viD[k], k ? B : A], { size: 17, bold: true, c: C[k] }); for (let i = 0; i < 4; i++) { const v = st.rows[k][i], now = st.k === k && (st.c === i || (st.c === 3 && i === 2)); g.box(`c${k}_${i}`, X(i), y, q - 10, 38, { t: v === undefined ? "" : loc(v), size: Math.min(19, (q - 18) / 6 * 1.7), bold: i === 3, c: v === undefined ? "line" : i === 3 ? "g2" : C[k], fill: v === undefined ? "none" : "tint", dash: v === undefined, on: now || (st.diff && i === 3) }); } });
    if (st.diff) g.text("df", W / 2, 208, [`cách nhau ${loc(answer)[0]} ngày`, `${loc(answer)[1]} day${answer === 1 ? "" : "s"} apart`], { size: 21, bold: true, c: "g2" });
    g.text("floor", 0, 228, "");
  },
};
