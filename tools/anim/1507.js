const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1507, Reformat Date. The date always has three parts in a fixed order. Drop two letters from the day, look the month up, and pad both to two digits. Viewers play, pause, step or scrub, switch language, change speed and try random any date from 1900 to 2100.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["6th Jun 1933"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["20th Oct 2052"] },
    ex1: { name: ["Ngày 1 tháng 1", "New Year's Day"], input: ["1st Jan 1900"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const d = r(1, 28), M = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], s = d > 3 && d < 21 ? "th" : ["th", "st", "nd", "rd", "th", "th", "th", "th", "th", "th"][d % 10]; return [d + s + " " + M[r(0, 11)] + " " + r(1900, 2100)];
  },
  code: [
    "day, month, year = date.split()",
    "d = int(day[:-2])                 # drop st, nd, rd, th",
    "m = months.index(month) + 1       # Jan is 1",
    "return f\"{year}-{m:02d}-{d:02d}\"",
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const M = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], [D, mo, yr] = s.split(" "), d = parseInt(D.slice(0, -2), 10), m = M.indexOf(mo) + 1, p = (v) => String(v).padStart(2, "0"), answer = yr + "-" + p(m) + "-" + p(d), toy = true, plain = yr + "-" + m + "-" + d, bad = plain !== answer, sf = D.slice(-2);
    { const u = new Date(Date.UTC(+yr, m - 1, d)).toISOString().slice(0, 10); if (u !== answer) throw new Error("differs from the calendar: " + u); }
    push(0, ["Đổi ngày viết chữ sang dạng số", "Turn a written date into digits"], [`“${s}” phải thành <b>năm-tháng-ngày</b>, tháng và ngày luôn có <b>hai chữ số</b>.`, `“${s}” must become <b>year-month-day</b>, with <b>two digits</b> for month and day.`]);
    push(0, [`Kết quả: ${answer}`, `The result: ${answer}`], ["Ba phần đổi chỗ cho nhau: ngày ra cuối, năm lên đầu.", "The parts trade places: the day goes last, the year first."], { o: [yr, p(m), p(d)] });
    push(1, ["Ghép luôn các con số?", "Just join the numbers?"], bad ? [`Ra <b>${plain}</b>, thiếu số 0. Dạng này xếp theo chữ cái sẽ <b>sai thứ tự</b> ngày.`, `It gives <b>${plain}</b>, with a 0 missing. Sorted as text, such dates come out in the <b>wrong order</b>.`] : [`Ở đây không sao vì ${num(m)} và ${num(d)} đều có hai chữ số. Ngày 6 tháng 6 thì hỏng: phải là 06.`, `It does no harm here because ${numE(m)} and ${numE(d)} have two digits. 6 June fails: it must be 06.`], bad ? { o: [yr, String(m), String(d)], bad: true } : {});
    push(1, ["Ba phần, mỗi phần một việc nhỏ", "Three parts, one small job each"], ["Phần đuôi luôn đúng <b>2 chữ</b> nên cứ cắt bỏ. Tháng thì <b>tra bảng</b>. Năm giữ nguyên.", "The ending is always <b>2 letters</b>, so cut it off. The month is <b>looked up</b>. The year stays."]);
    push(2, ["Tách tại dấu cách", "Split at the spaces"], [`Được ba phần: ${D}, ${mo} và ${yr}.`, `Three parts: ${D}, ${mo} and ${yr}.`], { o: ["", "", ""], all: true, lines: [0] });
    push(2, [`Bỏ “${sf}”: ngày ${num(d)}`, `Drop “${sf}”: day ${numE(d)}`], [`Cắt 2 chữ cuối của ${D}.`, `Cut the last 2 letters of ${D}.`], { o: ["", "", String(d)], now: 0, lines: [1] });
    push(2, [`${mo} là tháng ${num(m)}`, `${mo} is month ${numE(m)}`], [`Vị trí ${num(m - 1)} trong bảng, cộng 1 vì bảng đếm từ 0.`, `Place ${numE(m - 1)} in the table, plus 1 because the table counts from 0.`], { o: ["", String(m), String(d)], now: 1, tab: true, lines: [2] });
    push(2, ["Năm giữ nguyên", "The year stays as it is"], [`${yr} lên đầu.`, `${yr} goes first.`], { o: [yr, String(m), String(d)], now: 2, lines: [3] });
    push(2, bad ? ["Thêm số 0 cho đủ hai chữ số", "Pad with 0 to two digits"] : ["Đã đủ hai chữ số", "Already two digits"], bad ? [m < 10 && d < 10 ? `${m} thành <b>${p(m)}</b>, ${d} thành <b>${p(d)}</b>.` : m < 10 ? `Tháng ${m} thành <b>${p(m)}</b>.` : `Ngày ${d} thành <b>${p(d)}</b>.`, m < 10 && d < 10 ? `${m} becomes <b>${p(m)}</b>, ${d} becomes <b>${p(d)}</b>.` : m < 10 ? `Month ${m} becomes <b>${p(m)}</b>.` : `Day ${d} becomes <b>${p(d)}</b>.`] : ["Không phải thêm gì.", "Nothing to add."], { o: [yr, p(m), p(d)], pad: true, lines: [3] });
    end([`<b>${answer}</b>.`, `<b>${answer}</b>.`], ["Độ dài đầu vào cố định, bảng 12 tháng cũng cố định: <b>O(1)</b>.", "The input length is fixed and so is the 12-month table: <b>O(1)</b>."], ["Chuỗi có <b>khuôn cố định</b>? Tách rồi xử lý từng phần, đừng gọi thư viện ngày giờ. Luôn nhớ <b>thêm số 0</b>.", "A string with a <b>fixed shape</b>? Split it and treat each part; no date library needed. Never forget the <b>padding</b>."], { o: [yr, p(m), p(d)] });
    return { answer, steps, D, mo, yr, M, m, p };
  },

  draw(st, g, { D, mo, yr, M, m, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const X = (i) => W / 2 + (i - 1) * 100, C = ["g3", "g4", "g0"], I = [D, mo, yr], nm = [["ngày", "day"], ["tháng", "month"], ["năm", "year"]];
    nm.forEach((t, i) => { g.text("h" + i, X(i), y + 9, t, { size: 13 }); g.box("i" + i, X(i), y + 38, 78, 38, { t: I[i], size: 18, bold: true, r: 7, ...look(i === st.now ? "g1#" : C[i] + (st.all ? "#" : "")) }); });
    const Y = y + 142;
    [2, 1, 0].forEach((src, k) => { const v = st.o ? st.o[k] : ""; g.box("o" + k, X(k), Y, 78, 38, { r: 7, layer: 0, ...look("line~") }); if (v) { g.box("r" + src, X(k), Y, 78, 38, { t: v, size: 18, bold: true, r: 7, ...look(st.bad && k ? "red#" : st.pad && k && v[0] === "0" ? "g2#" : src === st.now ? "g1#" : C[src]) }); g.line("a" + src, X(src), y + 62, X(k), Y - 24, { c: src === st.now ? "g1" : "soft", w: src === st.now ? 2.6 : 1.8, arrow: true }); } });
    g.text("d1", W / 2 - 50, Y, "-", { size: 20, bold: true }); g.text("d2", W / 2 + 50, Y, "-", { size: 20, bold: true });
    y = Y + 32;
    if (st.tab) { const c = Math.min(50, (W - 10) / 6); M.forEach((t, i) => g.box("m" + i, W / 2 + ((i % 6) - 2.5) * c, y + 14 + Math.floor(i / 6) * 30, c - 6, 25, { t, size: 13, bold: true, r: 5, ...look(i === m - 1 ? "g1#" : "line") })); y += 62; } else if (!st.done) y += 62;
    if (st.done) ans(answer);
    g.text("floor", 0, y, "");
  },
};
