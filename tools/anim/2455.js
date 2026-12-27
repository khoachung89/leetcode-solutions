const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2455, Average Value of Even Numbers That Are Divisible by Three. Even and divisible by 3 means divisible by 6. Add up and count those numbers, then divide and drop the fraction, with 0 when there are none. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 4 to 8 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 6, 9, 12, 6, 10, 18]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 3, 6, 10, 12, 15]] },
    ex1: { name: ["Không số nào hợp lệ", "No number qualifies"], input: [[1, 2, 4, 7, 10]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 8), () => (r(0, 1) ? 6 * r(1, 5) : r(1, 30)))];
  },
  code: [
    "def averageValue(nums):",
    "    total = count = 0",
    "    for x in nums:",
    "        if x % 6 == 0:",
    "            total += x",
    "            count += 1",
    "    return total // count if count else 0",
  ],

  record([A]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, small = n <= 12, S = []; let tot = 0, cnt = 0; A.forEach((x, i) => { const ok = x % 6 === 0; if (ok) { tot += x; cnt++; } S.push({ i, x, ok, tot, cnt }); }); const answer = cnt ? Math.floor(tot / cnt) : 0;
    const good = A.filter((x) => x % 2 === 0 && x % 3 === 0); let q0 = 0, rem = good.reduce((a, v) => a + v, 0); while (good.length && rem >= good.length) { rem -= good.length; q0++; } if (q0 !== answer) throw new Error("recorded run differs from repeated subtraction");
    const all = A.reduce((a, v) => a + v, 0), aa = Math.floor(all / n), ex = cnt ? tot / cnt : 0, exact = Number.isInteger(ex), xv = String(Number(ex.toFixed(2))).replace(".", ","), xe = String(Number(ex.toFixed(2)));
    push(0, ["Trung bình của các số chẵn chia hết cho 3", "Average of the even numbers divisible by 3"], ["Chỉ lấy số <b>vừa chẵn vừa chia hết cho 3</b>. Trung bình được làm tròn xuống; không có số nào thì trả về 0.", "Take only numbers that are <b>both even and divisible by 3</b>. Round the average down; return 0 if there are none."], {});
    push(0, [`Đáp án: ${answer}`, `The answer: ${answer}`], cnt ? [`${cnt} số hợp lệ, tổng ${tot}: ${tot} : ${cnt} = ${xv}${exact ? "" : `, làm tròn xuống <b>${answer}</b>`}.`, `${cnt} number${es(cnt)} qualif${cnt === 1 ? "ies" : "y"}, sum ${tot}: ${tot} / ${cnt} = ${xe}${exact ? "" : `, rounded down to <b>${answer}</b>`}.`] : ["Không số nào đạt cả hai điều kiện.", "No number meets both conditions."], { upto: n });
    push(1, cnt ? ["Lấy trung bình cả mảng?", "Average the whole array?"] : ["Chia ngay cho số lượng?", "Divide by the count right away?"], cnt ? [`Cả mảng cho ${all} : ${n}, làm tròn xuống là ${aa}${aa === answer ? ", chỉ tình cờ trùng đáp án" : `, không phải ${answer}`}. Các số chỉ đạt <b>một</b> điều kiện phải bị loại.`, `The whole array gives ${all} / ${n}, which rounds down to ${aa}${aa === answer ? ", a mere coincidence" : `, not ${answer}`}. Numbers meeting only <b>one</b> condition must be left out.`] : ["Số lượng là 0, mà <b>chia cho 0</b> thì chương trình lỗi. Phải xét riêng trường hợp này.", "The count is 0, and <b>dividing by 0</b> crashes. This case needs its own check."], { marks: 1 });
    push(1, ["Ý chính: hai điều kiện gộp làm một", "Key idea: two conditions become one"], ["Chia hết cho 2 và cho 3 thì cũng là chia hết cho <b>6</b>, vì 2 và 3 không có ước chung nào ngoài 1.", "Divisible by 2 and by 3 is the same as divisible by <b>6</b>, because 2 and 3 share no factor except 1."], { marks: 1, six: 1 });
    if (small) S.forEach((q) => push(2, q.ok ? [`${q.x} chia hết cho 6: lấy`, `${q.x} is divisible by 6: take it`] : [`${q.x} chia 6 dư ${q.x % 6}: bỏ`, `${q.x} leaves ${q.x % 6} when divided by 6: skip it`], q.ok ? [`Tổng thành <b>${q.tot}</b>, số lượng thành <b>${q.cnt}</b>.`, `The total is now <b>${q.tot}</b>, the count <b>${q.cnt}</b>.`] : [q.x % 2 === 0 ? "Chẵn nhưng không chia hết cho 3." : q.x % 3 === 0 ? "Chia hết cho 3 nhưng lẻ." : "Không chẵn, cũng không chia hết cho 3.", q.x % 2 === 0 ? "Even, but not divisible by 3." : q.x % 3 === 0 ? "Divisible by 3, but odd." : "Neither even nor divisible by 3."], { now: q.i, upto: q.i + 1, tot: q.tot, cnt: q.cnt, lines: q.ok ? [2, 3, 4, 5] : [2, 3] })); else push(2, ["Đi hết mảng", "Go through the array"], [`${n} số.`, `${n} numbers.`], { upto: n, tot, cnt, lines: [2, 3, 4, 5] });
    push(2, cnt ? [`${tot} : ${cnt} = ${xv}${exact ? "" : `, lấy ${answer}`}`, `${tot} / ${cnt} = ${xe}${exact ? "" : `, keep ${answer}`}`] : ["Số lượng là 0: trả về 0", "The count is 0: return 0"], cnt ? (exact ? ["Chia vừa hết.", "It divides evenly."] : ["Phép chia nguyên <b>bỏ phần lẻ</b>.", "Whole-number division <b>drops the fraction</b>."]) : ["Kiểm tra trước nên không bao giờ chia cho 0.", "Checking first means we never divide by 0."], { upto: n, tot, cnt, lines: [6] });
    end([`<b>${answer}</b>.`, `<b>${answer}</b>.`], ["Đi qua mảng một lượt: <b>O(n)</b>.", "One pass over the array: <b>O(n)</b>."], ["Chia hết cho hai số <b>nguyên tố cùng nhau</b> là chia hết cho tích của chúng. Và luôn kiểm tra <b>mẫu số bằng 0</b>.", "Divisible by two <b>coprime</b> numbers means divisible by their product. And always check for a <b>zero denominator</b>."], { upto: n, tot, cnt, lines: [6] });
    return { answer, steps, A, n, small };
  },

  draw(st, g, { A, n, small, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!small) { note("b", ["(mảng dài, không vẽ)", "(array too long to draw)"]); return; }
    const up = st.upto || 0, R = cells("a", A, (v, i) => (i === st.now ? (v % 6 ? "g1#" : "g2#") : i < up ? (v % 6 ? "line" : "g2") : st.six && v % 6 === 0 ? "g2" : "g0"), { max: 48, idx: false });
    if (st.marks) { const rows = [["chẵn", "even", 2], ["chia hết cho 3", "divisible by 3", 3]].concat(st.six ? [["chia hết cho 6", "divisible by 6", 6]] : []); y += 4; rows.forEach(([vi, en, d], k) => { note("r" + k, [vi + "?", en + "?"], { size: 13.5, bold: d === 6, c: d === 6 ? "g2" : undefined }); A.forEach((v, i) => g.text("mk" + k + "_" + i, R.X(i), y + 8, v % d ? "✗" : "✓", { size: 17, bold: true, c: v % d ? "red" : "g2" })); y += 26; }); }
    if (st.tot !== undefined) { y += 8; const u = Math.min(130, W / 2 - 8); [["to", st.tot, ["tổng", "total"]], ["co", st.cnt, ["số lượng", "count"]]].forEach(([k, v, w], i) => { const x = W / 2 + (i - .5) * u; g.text("w" + k, x, y + 6, w, { size: 14 }); g.box("q" + k, x, y + 36, 70, 38, { t: String(v), size: 19, bold: true, c: "g2", fill: "tint", ink: "ink", r: 7 }); }); y += 66; }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
