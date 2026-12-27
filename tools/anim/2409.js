const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2409, Count Days Spent Together. Turn every date into its number within the year, so each stay is an interval of whole numbers. The overlap runs from the later arrival to the earlier departure. Viewers play, pause, step or scrub, switch language, change speed and try random pairs of stays that may cross a month.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["02-20", "03-03", "02-26", "03-10"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["08-15", "08-18", "08-16", "08-19"] },
    ex1: { name: ["Không gặp nhau", "They never meet"], input: ["01-10", "01-20", "02-05", "02-14"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const D = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31], f = (d) => { let m = 0; while (d > D[m]) d -= D[m++]; return String(m + 1).padStart(2, "0") + "-" + String(d).padStart(2, "0"); }, b = r(1, 280), one = () => { const a = b + r(0, 35), z = a + r(0, 35); return [f(a), f(z)]; }; return [...one(), ...one()];
  },
  code: [
    "DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]",
    "def day(date):",
    "    month, d = int(date[:2]), int(date[3:])",
    "    return sum(DAYS[:month - 1]) + d",
    "start = max(day(arriveAlice), day(arriveBob))",
    "stop = min(day(leaveAlice), day(leaveBob))",
    "return max(0, stop - start + 1)",
  ],

  record([a1, a2, b1, b2]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31], S = [a1, a2, b1, b2], day = (s) => DAYS.slice(0, +s.slice(0, 2) - 1).reduce((a, v) => a + v, 0) + +s.slice(3);
    let plain = 0; for (let m = 1; m <= 12; m++) for (let d = 1; d <= DAYS[m - 1]; d++) { const s = String(m).padStart(2, "0") + "-" + String(d).padStart(2, "0"); if (s >= a1 && s <= a2 && s >= b1 && s <= b2) plain++; }
    const N = S.map(day), start = Math.max(N[0], N[2]), stop = Math.min(N[1], N[3]), answer = Math.max(0, stop - start + 1), s0 = a1 > b1 ? a1 : b1, s1 = a2 < b2 ? a2 : b2, raw = (s) => +s.replace("-", ""), naive = Math.max(0, raw(s1) - raw(s0) + 1);
    if (answer !== plain) throw new Error("recorded run differs from walking through the year");
    const who = [["Alice đến", "Alice arrives"], ["Alice đi", "Alice leaves"], ["Bob đến", "Bob arrives"], ["Bob đi", "Bob leaves"]];
    push(0, ["Hai người ở chung thành phố mấy ngày?", "How many days are both in town?"], [`Alice ở từ ${a1} đến ${a2}, Bob ở từ ${b1} đến ${b2} (viết tháng-ngày). <b>Tính cả</b> ngày đến và ngày đi.`, `Alice stays from ${a1} to ${a2}, Bob from ${b1} to ${b2} (month-day). Arrival and departure days <b>both count</b>.`], { q: 0 });
    push(0, answer ? [`Cùng có mặt ${answer} ngày`, `Together for ${answer} day${es(answer)}`] : ["Không có ngày nào chung: 0", "No day in common: 0"], answer ? [answer === 1 ? `Đúng một ngày: ${s0}.` : `Từ ${s0} đến hết ${s1}.`, answer === 1 ? `Just one day: ${s0}.` : `From ${s0} through ${s1}.`] : [`${s1} đã có người đi, mà ${s0} người kia mới đến.`, `One leaves on ${s1}, and the other only arrives on ${s0}.`], { q: 0, c: 2 });
    push(1, ["Trừ thẳng hai ngày?", "Subtract the dates directly?"], naive !== answer ? [`Bỏ dấu gạch rồi trừ: ${raw(s1)} − ${raw(s0)} + 1 = <b>${num(naive)}</b>, sai hẳn. Tháng không có 100 ngày nên qua tháng là hỏng.`, `Drop the dash and subtract: ${raw(s1)} − ${raw(s0)} + 1 = <b>${numE(naive)}</b>, far off. A month does not have 100 days, so crossing into the next month breaks it.`] : ["Ở ví dụ này thì ổn, nhưng qua tháng là hỏng: từ 02-27 đến 03-02 chỉ có 4 ngày, mà 302 − 227 + 1 = <b>76</b>.", "It happens to work here, but it breaks across months: 02-27 to 03-02 is only 4 days, yet 302 − 227 + 1 = <b>76</b>."], { q: 0 });
    push(1, ["Đánh số ngày trong năm: 1 đến 365", "Number the days of the year: 1 to 365"], ["Số thứ tự = tổng ngày của <b>các tháng trước</b> + ngày trong tháng. Lúc đó trừ được bình thường.", "Day number = the days of <b>all earlier months</b> + the day of the month. Then plain subtraction works."], { q: 0 });
    S.forEach((s, i) => { const m = +s.slice(0, 2) - 1, d = +s.slice(3), p = N[i] - d; push(2, [`${who[i][0]}: ${s} là ngày ${N[i]}`, `${who[i][1]}: ${s} is day ${N[i]}`], m ? [m === 1 ? `Tháng 1 có ${p} ngày, thêm ${d}: <b>${N[i]}</b>.` : `${m} tháng trước có tất cả ${p} ngày, thêm ${d}: <b>${N[i]}</b>.`, m === 1 ? `January has ${p} days, plus ${d}: <b>${N[i]}</b>.` : `The ${m} earlier months have ${p} days in all, plus ${d}: <b>${N[i]}</b>.`] : [`Tháng 1 không có tháng nào đứng trước: 0 + ${d} = <b>${N[i]}</b>.`, `No month comes before January: 0 + ${d} = <b>${N[i]}</b>.`], { q: i + 1, on: [i], lines: [2, 3] }); });
    push(2, [`Bắt đầu chung: ngày ${start}`, `The overlap starts on day ${start}`], [`Phải đợi người <b>đến muộn hơn</b>: max(${N[0]}, ${N[2]}) = <b>${start}</b>.`, `We wait for the <b>later arrival</b>: max(${N[0]}, ${N[2]}) = <b>${start}</b>.`], { q: 4, on: [0, 2], v: [start], lines: [4] });
    push(2, [`Kết thúc chung: ngày ${stop}`, `The overlap stops on day ${stop}`], [`Hết khi người <b>đi sớm hơn</b> rời đi: min(${N[1]}, ${N[3]}) = <b>${stop}</b>.`, `It ends with the <b>earlier departure</b>: min(${N[1]}, ${N[3]}) = <b>${stop}</b>.`], { q: 4, on: [1, 3], v: [start, stop], lines: [5] });
    push(2, answer ? [`${stop} − ${start} + 1 = ${answer}`, `${stop} − ${start} + 1 = ${answer}`] : [`${stop} đứng trước ${start}: 0 ngày`, `${stop} comes before ${start}: 0 days`], answer ? ["Phải <b>cộng 1</b> vì tính cả ngày đầu lẫn ngày cuối.", "<b>Add 1</b> because the first and the last day both count."] : [`${stop} − ${start} + 1 = ${num(stop - start + 1)} không dương, nên lấy <b>0</b>.`, `${stop} − ${start} + 1 = ${numE(stop - start + 1)} is not positive, so the result is <b>0</b>.`], { q: 4, c: 1, v: [start, stop], lines: [6] });
    end(answer ? [`Hai người ở chung <b>${answer}</b> ngày.`, `They spend <b>${answer}</b> day${es(answer)} together.`] : ["Hai người không gặp nhau: <b>0</b> ngày.", "They never meet: <b>0</b> days."], ["Chỉ vài phép cộng và so sánh: <b>O(1)</b>.", "Only a few additions and comparisons: <b>O(1)</b>."], ["Giao hai đoạn: <b>max của hai đầu trái, min của hai đầu phải</b>. Dữ liệu khó trừ như ngày tháng thì đổi ra số nguyên trước.", "Overlap of two intervals: <b>max of the left ends, min of the right ends</b>. Turn awkward data like dates into whole numbers first."], { q: 4, c: 1 });
    return { answer, steps, S, N, start, stop, DAYS };
  },

  draw(st, g, { S, N, start, stop, DAYS, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 4; const lo = Math.min(N[0], N[2]) - 1, hi = Math.max(N[1], N[3]) + 1, x0 = 10, ww = W - 20, X = (d) => x0 + (d - lo) / (hi - lo + 1) * ww, top = y;
    const VI = (m) => "T" + (m + 1), EN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    let first = 1; DAYS.forEach((c, m) => { const a = Math.max(first, lo), b = Math.min(first + c, hi + 1); first += c; if (b <= a) return; const w = X(b) - X(a); g.box("mo" + m, (X(a) + X(b)) / 2, top + 11, Math.max(3, w - 2), 22, { t: w >= 30 ? [VI(m), EN[m]] : "", size: 12.5, r: 4, c: m % 2 ? "g3" : "g4", fill: "tint", ink: "ink", layer: 0 }); });
    y = top + 36;
    const label = (i) => (st.q > i ? [`${S[i]} (ngày ${N[i]})`, `${S[i]} (day ${N[i]})`] : [S[i], S[i]]);
    ["Alice", "Bob"].forEach((name, k) => { const a = N[2 * k], b = N[2 * k + 1], on = (j) => st.on && st.on.includes(2 * k + j);
      g.text("nm" + k, x0, y + 8, name, { size: 14, bold: true, a: "start", c: k ? "g1" : "g0" });
      g.text("fr" + k, x0 + 100, y + 8, label(2 * k), { size: 13, bold: on(0), a: "middle", c: "ink" });
      g.text("to" + k, W - x0, y + 8, label(2 * k + 1), { size: 13, bold: on(1), a: "end", c: "ink" });
      g.box("bar" + k, (X(a) + X(b + 1)) / 2, y + 32, Math.max(5, X(b + 1) - X(a)), 24, { t: "", r: 5, c: k ? "g1" : "g0", fill: on(0) || on(1) ? "solid" : "tint", on: true });
      y += 56; });
    const yb = y + 14; if (st.c && answer) g.box("both", (X(start) + X(stop + 1)) / 2, yb, Math.max(5, X(stop + 1) - X(start)), 24, { t: X(stop + 1) - X(start) > 26 ? String(answer) : "", size: 15, bold: true, r: 5, c: "g2", fill: "solid" });
    (st.v || []).forEach((d, i) => { g.line("va" + i, X(d + i), top + 54, X(d + i), top + 90, { c: "g2", w: 3, layer: 2 }); g.line("vb" + i, X(d + i), top + 110, X(d + i), yb + 16, { c: "g2", w: 3, layer: 2 }); });
    if (st.c && !answer) g.text("no", W / 2, yb, ["không có phần chung", "nothing in common"], { size: 14, bold: true, c: "red" });
    y = yb + 22; note("cap", st.c && answer ? ["phần chung", "the overlap"] : [" ", " "], { size: 13.5, c: "g2", bold: true });
    if (st.done) ans([`${answer} ngày`, `${answer} day${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
