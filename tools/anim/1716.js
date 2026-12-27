const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1716, Calculate Money in Leetcode Bank. Each full week is seven numbers in a row, and every week brings 7 more than the week before. Split the days into full weeks and a remainder, and both parts have a direct formula. Viewers play, pause, step or scrub, switch language, change speed and try random savings of 5 to 28 days.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [17] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [10] },
    ex1: { name: ["Chưa đủ một tuần", "Less than a week"], input: [4] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(5, 28)];
  },
  code: [
    "weeks, days = divmod(n, 7)",
    "full = 28 * weeks + 7 * weeks * (weeks - 1) // 2",
    "partial = days * (weeks + 1) + days * (days - 1) // 2",
    "return full + partial",
  ],

  record([n]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const w = Math.floor(n / 7), d = n % 7, full = 28 * w + 7 * w * (w - 1) / 2, part = d * (w + 1) + d * (d - 1) / 2, answer = full + part, sm = n <= 35;
    let plain = 0; for (let i = 0; i < n; i++) plain += Math.floor(i / 7) + 1 + i % 7; if (plain !== answer) throw new Error("formula differs from day by day");
    const restart = 28 * w + d * (d + 1) / 2, rows = [], sums = []; if (sm) for (let k = 0; k * 7 < n; k++) { const row = Array.from({ length: 7 }, (_, j) => (k * 7 + j < n ? k + 1 + j : 0)); rows.push(row); sums.push(row.reduce((a, b) => a + b, 0)); }
    const list = (a, m) => Array.from({ length: m }, (_, i) => a + i).join(" + ");
    push(0, [`Để dành ${num(n)} ngày được bao nhiêu?`, `How much is saved in ${numE(n)} day${es(n)}?`], ["Thứ Hai đầu tiên bỏ vào 1 đồng, mỗi ngày sau hơn hôm trước 1. <b>Thứ Hai mới</b> hơn thứ Hai tuần trước 1.", "The first Monday gets 1 dollar and each day 1 more than the day before. <b>A new Monday</b> gets 1 more than the last Monday."], {});
    push(0, [`Đáp án: ${num(answer)}`, `The answer: ${numE(answer)}`], ["Cộng hết các ô lại. Mỗi hàng là một tuần.", "Add up all the cells. Each row is a week."], { s: rows.length });
    push(1, ["Tuần nào cũng như tuần nào?", "Is every week the same?"], n > 7 ? [`Nếu thứ Hai nào cũng quay về 1 thì chỉ được <b>${num(restart)}</b>, thiếu ${num(answer - restart)}: mỗi tuần sau đều <b>cao hơn một bậc</b>.`, `If every Monday went back to 1, we would get just <b>${numE(restart)}</b>, ${numE(answer - restart)} short: each new week is <b>one step higher</b>.`] : ["Ở đây mới có một tuần. Từ tuần thứ hai, ô nào cũng <b>hơn ô phía trên</b> 1 đồng.", "There is only one week here. From the second week on, each cell is <b>1 more than the cell above</b>."], { mon: 1 });
    push(1, ["Mỗi tuần hơn tuần trước đúng 7", "Each week beats the last by 7"], ["Bảy ngày, mỗi ngày hơn 1 đồng. Tuần đầu là 1 + 2 + … + 7 = <b>28</b>, rồi 35, 42, … Không cần cộng từng ngày.", "Seven days, 1 more each. The first week is 1 + 2 + … + 7 = <b>28</b>, then 35, 42, … No need to add day by day."], {});
    push(2, [`${num(n)} ngày = ${num(w)} tuần + ${num(d)} ngày lẻ`, `${numE(n)} day${es(n)}: ${numE(w)} full week${es(w)}, ${numE(d)} over`], ["Tính riêng phần tuần đủ và phần ngày lẻ.", "Work out the full weeks and the leftover days separately."], { split: 1, s: 0, lines: [0] });
    if (sm) { let t = 0; for (let k = 0; k < w; k++) { t += 28 + 7 * k; push(2, k ? [`Tuần ${k + 1}: 28 + 7 × ${k} = ${28 + 7 * k}`, `Week ${k + 1}: 28 + 7 × ${k} = ${28 + 7 * k}`] : ["Tuần 1: 28", "Week 1: 28"], k ? [`Hơn tuần trước 7. Cộng tới đây: <b>${t}</b>.`, `7 more than the week before. Up to here: <b>${t}</b>.`] : ["1 + 2 + 3 + 4 + 5 + 6 + 7.", "1 + 2 + 3 + 4 + 5 + 6 + 7."], { split: 1, s: k + 1, r: k, tot: t, lines: [1] }); } }
    push(2, w ? [`Phần tuần đủ: ${num(full)}`, `The full weeks: ${numE(full)}`] : ["Không có tuần đủ nào: 0", "No full week: 0"], w ? [`Công thức: 28 × ${num(w)} + 7 × ${num(w)} × ${num(w - 1)} / 2 = <b>${num(full)}</b>. Bao nhiêu tuần cũng chỉ một phép tính.`, `The formula: 28 × ${numE(w)} + 7 × ${numE(w)} × ${numE(w - 1)} / 2 = <b>${numE(full)}</b>. One calculation, however many weeks.`] : ["Chuyển sang phần ngày lẻ.", "Move on to the leftover days."], { split: 1, s: w, wk: 1, tot: full, lines: [1] });
    push(2, d ? [`${num(d)} ngày lẻ: ${num(part)}`, `${numE(d)} leftover day${es(d)}: ${numE(part)}`] : ["Không có ngày lẻ: 0", "No days left over: 0"], d ? [`Bắt đầu từ ${num(w + 1)}: ${d > 1 ? list(w + 1, d) + " = " : ""}<b>${num(part)}</b>.`, `They start at ${numE(w + 1)}: ${d > 1 ? list(w + 1, d) + " = " : ""}<b>${numE(part)}</b>.`] : ["Số ngày chia hết cho 7.", "The number of days divides by 7."], { split: 1, s: rows.length, r: d ? w : -1, tot: answer, lines: [2] });
    end([`${num(full)} + ${num(part)} = <b>${num(answer)}</b>.`, `${numE(full)} + ${numE(part)} = <b>${numE(answer)}</b>.`], ["Vài phép nhân: <b>O(1)</b>. Cộng từng ngày là O(n).", "A few multiplications: <b>O(1)</b>. Adding day by day is O(n)."], ["Dãy tăng đều? Tổng = <b>số số hạng × (đầu + cuối) / 2</b>. Tuần cũng tăng đều nên dùng công thức hai lần.", "Steady growth? The sum is <b>count × (first + last) / 2</b>. The weeks grow steadily too, so use it twice."], { s: rows.length, tot: answer, lines: [3] });
    return { answer, steps, rows, sums, w, sm, as: [num(answer), numE(answer)] };
  },

  draw(st, g, { rows, sums, w, sm, as }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều ngày để vẽ)", "(too many days to draw)"]);
    else {
      y += 6;
      const days = [["T2", "Mo"], ["T3", "Tu"], ["T4", "We"], ["T5", "Th"], ["T6", "Fr"], ["T7", "Sa"], ["CN", "Su"], ["tổng", "sum"]], shown = (i) => i < (st.s ?? 0);
      table("t", rows.map((r, i) => [...r.map((v) => (v ? String(v) : "")), shown(i) ? String(sums[i]) : ""]), (v, i, j) => { if (j === 7) return shown(i) ? "g2#" : "line~-"; if (!v) return "line~-"; if (st.mon && j === 0) return i ? "red#" : "g1#"; if (st.r === i || (st.wk && i < w)) return "g1#"; return st.split && i >= w ? "g3" : "g0"; }, { top: days, side: rows.map((_, i) => [`tuần ${i + 1}`, `week ${i + 1}`]), sw: 52, max: 42, h: 36 });
      y += 4;
      note("tt", st.tot === undefined ? [" ", " "] : [`tổng tới giờ: ${st.tot}`, `total so far: ${st.tot}`].map((x) => (st.done ? x.replace(" tới giờ", "").replace(" so far", "") : x)), { size: 15.5, bold: true, c: "g2" });
    }
    if (st.done) ans(as);
    g.text("floor", 0, y, "");
  },
};
