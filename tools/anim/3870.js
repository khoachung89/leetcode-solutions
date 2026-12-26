const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3870, Count Commas in Range. Every number from 1,000 up to n carries a first comma, so that comma appears n − 1000 + 1 times, with no need to look at each number. Viewers play, pause, step or scrub, switch language, change speed and try random values of n up to 100,000.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [1002] },
    ex1: { name: ["Số lớn", "A large n"], input: [54321] },
    ex2: { name: ["Dưới một nghìn", "Below one thousand"], input: [998] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [[r(1000, 1010), r(1000, 100000), r(1000, 100000), r(1, 999)][r(0, 3)]];
  },
  code: [
    "total = 0",
    "threshold = 1000",
    "while threshold <= n:",
    "    total += n - threshold + 1",
    "    threshold *= 1000",
    "return total",
  ],

  record([n]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    let right = 0; for (let v = 1; v <= n; v++) right += numE(v).split(",").length - 1;
    const big = n >= 1000, F = numE, e = (x) => es(x);
    push(0, [`Viết các số từ 1 tới ${num(n)}`, `Write the numbers from 1 to ${F(n)}`], ["Số từ một nghìn trở lên được viết kiểu Anh, có <b>dấu phẩy</b> sau mỗi ba chữ số: 1,000. Phải viết bao nhiêu dấu phẩy?", "Numbers are written with a <b>comma</b> between groups of three digits: 1,000. How many commas are written?"], { t: 0 });
    push(0, [`Đáp án: ${num(right)} dấu phẩy`, `The answer: ${F(right)} comma${e(right)}`], big ? [`Các số dưới 1.000 không có. Từ 1.000 tới ${num(n)}, mỗi số có <b>một</b> dấu.`, `Numbers below 1,000 have none. From 1,000 to ${F(n)}, each has <b>one</b>.`] : [`Mọi số tới ${n} đều chưa đủ bốn chữ số.`, `No number up to ${n} has four digits.`], { t: 1 });
    push(1, ["Viết từng số ra rồi đếm?", "Write each number out and count?"], big ? [`Phải ghé <b>${num(n)}</b> số, trong đó 999 số đầu chẳng có dấu nào.`, `That visits <b>${F(n)}</b> numbers, and the first 999 have no comma at all.`] : [`Phải ghé <b>${n}</b> số mà chẳng thu được dấu phẩy nào.`, `That visits <b>${n}</b> number${e(n)} and never finds a comma.`], { t: 1 });
    if (big) push(1, [`Lấy ${num(n)} − 1.000 = ${num(n - 1000)}?`, `Take ${F(n)} − 1,000 = ${F(n - 1000)}?`], [`Thiếu một: phép trừ bỏ quên <b>chính số 1.000</b>. Đếm cả hai đầu thì phải <b>cộng 1</b>: ${num(n - 999)}.`, `One short: the subtraction forgets <b>1,000 itself</b>. Counting both ends needs <b>+ 1</b>: ${F(n - 999)}.`], { t: 1, miss: 1 });
    push(1, ["Hỏi ngược: dấu phẩy nằm ở những số nào?", "Ask it backwards: which numbers have it?"], ["Dấu phẩy <b>thứ nhất</b> có ở mọi số từ 1.000 trở lên, dấu <b>thứ hai</b> ở mọi số từ một triệu. Mỗi mốc chỉ cần <b>một phép trừ</b>.", "The <b>first</b> comma is in every number from 1,000 up, the <b>second</b> in every number from one million up. Each mark takes <b>one subtraction</b>."], { t: 1 });
    push(2, ["Bắt đầu ở mốc 1.000", "Start at the mark 1,000"], ["Tổng đang là <b>0</b>.", "The total is <b>0</b>."], { t: 1, sum: 0, th: 1000, lines: [0, 1] });
    let answer = 0, T = 1000;
    while (T <= n) { push(2, [`Mốc ${num(T)} không vượt quá ${num(n)}`, `The mark ${F(T)} is not above ${F(n)}`], [`Các số từ ${num(T)} tới ${num(n)} đều có thêm một dấu phẩy.`, `Every number from ${F(T)} to ${F(n)} has one more comma.`], { t: 1, sum: answer, th: T, hot: 1, lines: [2] }); const c = n - T + 1; answer += c; push(2, [`Cộng ${num(c)}: tổng ${num(answer)}`, `Add ${F(c)}: total ${F(answer)}`], [`${num(n)} − ${num(T)} + 1 = <b>${num(c)}</b> số.`, `${F(n)} − ${F(T)} + 1 = <b>${F(c)}</b> number${e(c)}.`], { t: 1, sum: answer, th: T, hot: 1, eq: 1, lines: [3] }); T *= 1000; }
    push(2, [`Mốc ${T === 1000 ? "1.000" : "một triệu"} đã vượt quá ${num(n)}`, `The mark ${T === 1000 ? "1,000" : "one million"} is above ${F(n)}`], [T === 1000 ? "Không số nào có dấu phẩy. Dừng ngay." : "Không số nào có dấu phẩy thứ hai. Dừng.", T === 1000 ? "No number has a comma. Stop at once." : "No number has a second comma. Stop."], { t: 1, sum: answer, th: T, over: 1, lines: T === 1000 ? [2, 5] : [4, 2, 5] });
    if (answer !== right) throw new Error("recorded run differs from writing every number");
    end([`Phải viết <b>${num(answer)}</b> dấu phẩy.`, `<b>${F(answer)}</b> comma${e(answer)} ${answer === 1 ? "is" : "are"} written.`], ["Mỗi mốc một phép trừ, mốc sau gấp 1.000 lần mốc trước: <b>O(log n)</b>.", "One subtraction per mark, and each mark is 1,000 times the last: <b>O(log n)</b>."], ["Đếm theo <b>từng dấu phẩy</b> thay vì từng số. Đếm từ a tới b thì có <b>b − a + 1</b> số. Cách này giải luôn bài 3871.", "Count by <b>comma</b> rather than by number. From a to b there are <b>b − a + 1</b> numbers. This also solves problem 3871."], { t: 1, sum: answer, th: 0, eq: big });
    return { answer, steps, n, big };
  },

  draw(st, g, { n, big, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const F = (x) => String(x).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    let L = big ? [1, "…", 998, 999] : [1, 2, 3, "…", n - 1, n].filter((v, i) => n > 5 || (typeof v === "number" && v > 0 && v <= n && i < n)), H = !big ? [] : n <= 1005 ? Array.from({ length: n - 999 }, (_, i) => 1000 + i) : [1000, 1001, "…", n - 1, n];
    const f = (v) => (v === "…" ? v : F(v));
    note("n0", ["không có dấu phẩy", "no comma"], { size: 13.5, bold: !!st.t });
    chips("a", L.map(f), () => "soft", { size: 15 });
    y += 6;
    if (big) { note("n1", st.t ? ["mỗi số một dấu phẩy", "one comma each"] : ["có dấu phẩy", "with a comma"], { size: 13.5, bold: !!st.t }); chips("b", H.map(f), (v, i) => (st.miss ? (i ? "g0" : "red!") : st.done ? "g2" : st.hot ? "g1!" : "g0"), { size: 15 }); }
    y += 6;
    if (st.miss) note("e", ["số bị bỏ quên: 1,000", "the forgotten number: 1,000"], { size: 14.5, bold: true, c: "red" });
    if (st.eq) note("e", `${F(n)} − 1,000 + 1 = ${F(n - 999)}`, { size: 15.5, bold: true });
    if (st.th) chips("m", [g.t(["mốc: ", "mark: "]) + F(st.th), g.t(["tổng: ", "total: "]) + F(st.sum)], (v, i) => (i ? "g2" : st.over ? "red" : "g1"));
    if (st.done) ans(F(answer));
    g.text("floor", 0, y, "");
  },
};
