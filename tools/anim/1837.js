const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1837, Sum of Digits in Base K. The remainder of n divided by k is the last base-k digit, and the whole-number quotient drops it, so repeating the division visits every digit once. Viewers play, pause, step or scrub, switch language, change speed and try random numbers from 1 to 100 and bases from 2 to 10.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [47, 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [34, 6] },
    ex1: { name: ["Số nhỏ hơn cơ số", "Smaller than the base"], input: [7, 8] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(12, 100), r(2, 10)];
  },
  code: [
    "total = 0",
    "while n > 0:",
    "    total += n % k",
    "    n //= k",
    "return total",
  ],

  record([N, k]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const S = []; let x = N, sum = 0; while (x > 0) { const d = x % k, q = Math.floor(x / k); sum += d; S.push({ x, d, q, sum }); x = q; }
    const answer = sum, D = [...N.toString(k)].map(Number), plain = D.reduce((a, v) => a + v, 0); if (answer !== plain) throw new Error("recorded run differs from the digits of toString");
    const dec = [...String(N)].map(Number), ds = dec.reduce((a, v) => a + v, 0), m = D.length, rows = S.map((q) => [q.x, q.q, q.d]), add = D.join(" + "), form = D.map((d, i) => `${d} × ${k ** (m - 1 - i)}`).join(" + ");
    push(0, [`Viết ${N} trong cơ số ${k} rồi cộng chữ số`, `Write ${N} in base ${k}, add the digits`], [`Trong cơ số ${k}, các cột có giá trị 1, ${k}, ${k * k}, … thay vì 1, 10, 100.` + (k === 10 ? " Ở đây cơ số đúng là 10." : ""), `In base ${k} the columns are worth 1, ${k}, ${k * k}, …` + (k === 10 ? " which is our usual system." : " instead of 1, 10, 100.")], { got: 0 });
    push(0, [`${N} viết là ${D.join("")}, tổng ${answer}`, `${N} is written ${D.join("")}, sum ${answer}`], [`${N} = ${form}. ` + (m > 1 ? `Cộng chữ số: ${add} = <b>${answer}</b>.` : `Chỉ có một chữ số, tổng là <b>${answer}</b>.`), `${N} = ${form}. ` + (m > 1 ? `Digit sum: ${add} = <b>${answer}</b>.` : `There is only one digit, so the sum is <b>${answer}</b>.`)], { got: m, show: 1 });
    push(1, ["Cộng luôn các chữ số đang thấy?", "Just add the digits we see?"], [`${dec.join(" + ")}${dec.length > 1 ? " = " + ds : ""} là tổng trong <b>cơ số 10</b>. ` + (k === 10 ? "Cơ số ở đây cũng là 10 nên đúng, nhưng cơ số khác thì không." : N < k && N < 10 ? "Số này nhỏ hơn cả hai cơ số nên viết giống nhau; số lớn hơn thì không." : ds === answer ? "Lần này trùng đáp án, nhưng chỉ là may." : `Đáp án đúng là ${answer}, nên cách này <b>sai</b>.`), `${dec.join(" + ")}${dec.length > 1 ? " = " + ds : ""} is the digit sum in <b>base 10</b>. ` + (k === 10 ? "The base here is 10 too, so it works, but not in any other base." : N < k && N < 10 ? "This number is below both bases, so it looks the same in each; larger ones do not." : ds === answer ? "It happens to match this time, but only by luck." : `The right answer is ${answer}, so this is <b>wrong</b>.`)], { dec: 1 });
    push(1, [`Chia cho ${k}: số dư là chữ số cuối`, `Divide by ${k}: the remainder is the last digit`], [`Số dư là phần lẻ không gom đủ một nhóm ${k}, tức cột cuối cùng. <b>Thương</b> là phần còn lại đã bỏ cột đó. Không cần viết cả số ra.`, `The remainder is what does not fill a group of ${k}: the last column. The <b>quotient</b> is the number without that column. No need to write it all out.`], { got: m, cut: 1 });
    push(2, ["Bắt đầu với tổng bằng 0", "Start with a total of 0"], [`Chia ${N} cho ${k}, chia mãi tới khi thương bằng 0.`, `Divide ${N} by ${k}, and go on until the quotient is 0.`], { got: 0, tb: 0, sum: 0, lines: [0] });
    S.forEach((q, i) => push(2, [`${q.x} chia ${k} dư ${q.d}`, `${q.x} divided by ${k} leaves ${q.d}`], [`${q.x} = ${k} × ${q.q} + <b>${q.d}</b>. Tổng thành <b>${q.sum}</b>. ` + (q.q ? `Làm tiếp với ${q.q}.` : "Thương bằng 0 nên dừng."), `${q.x} = ${k} × ${q.q} + <b>${q.d}</b>. The total becomes <b>${q.sum}</b>. ` + (q.q ? `Go on with ${q.q}.` : "The quotient is 0, so stop.")], { got: i + 1, tb: i + 1, now: i, sum: q.sum, lines: [1, 2, 3] }));
    end([m > 1 ? `${add} = <b>${answer}</b>.` : `Tổng là <b>${answer}</b>.`, m > 1 ? `${add} = <b>${answer}</b>.` : `The sum is <b>${answer}</b>.`], [`Mỗi chữ số một phép chia: <b>O(log n)</b>, ở đây ${m} lần. Chỉ nhớ hai số.`, `One division per digit: <b>O(log n)</b>, here ${m} time${es(m)}. Only two numbers are kept.`], ["Cần từng chữ số trong cơ số nào thì <b>lấy dư rồi chia</b> cho cơ số đó. Chữ số ra từ phải sang trái, mà cộng thì thứ tự không quan trọng.", "To get the digits in any base, <b>take the remainder, then divide</b> by that base. They come out right to left, and a sum does not mind."], { got: m, tb: m, lines: [4] });
    return { answer, steps, N, k, D, rows, dec, m };
  },

  draw(st, g, { N, k, D, rows, dec, m, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    note("n", [`n là ${N}, cơ số ${k}`, `n is ${N}, base ${k}`], { size: 16, bold: true, c: "ink" });
    if (st.dec) { y += 6; const R = cells("e", dec, () => "red", { idx: false }); dec.forEach((_, i) => g.text("ep" + i, R.X(i), y + 6, "×" + 10 ** (dec.length - 1 - i), { size: 13 })); y += 22; note("el", ["đây là các cột của cơ số 10", "these are base 10 columns"], { size: 13.5, c: "red" }); }
    else if (st.got !== undefined) {
      y += 4; note("dl", [`chữ số cơ số ${k}, dưới là giá trị cột`, `base ${k} digits, column values below`], { size: 13 });
      const R = cells("d", D.map((d, i) => (i >= m - st.got ? d : "?")), (v, i) => (st.cut ? (i === m - 1 ? "g1#" : "g0") : i < m - st.got ? "line~" : i === m - 1 - st.now ? "g2#" : "g2"), { idx: false, max: 46 });
      D.forEach((_, i) => g.text("p" + i, R.X(i), y + 6, "×" + k ** (m - 1 - i), { size: 13 })); y += 24;
      if (st.cut) { const q = rows[0][1]; note("cu", q ? [`thương ${q}, viết là ${D.slice(0, -1).join("")}`, `quotient ${q}, written ${D.slice(0, -1).join("")}`] : ["thương 0: không còn cột nào", "quotient 0: no column left"], { size: 14, bold: true, c: "g0" }); note("cv", [`số dư ${rows[0][2]}: cột cuối cùng`, `remainder ${rows[0][2]}: the last column`], { size: 14, bold: true, c: "g1" }); }
    }
    if (st.tb !== undefined) { y += 6; table("t", rows.map((r, i) => r.map((v) => (i < st.tb ? v : ""))), (v, i, j) => (i >= st.tb ? "line-" : j === 2 ? (i === st.now ? "g2#" : "g2") : i === st.now ? "g1" : "g0"), { top: [["số", "number"], [`chia ${k}`, `÷ ${k}`], ["số dư", "remainder"]], max: 84, h: 32 }); }
    if (st.sum !== undefined) note("s", [`tổng: ${st.sum}`, `total: ${st.sum}`], { size: 16, bold: true, c: "g2" });
    if (st.done || st.show) ans([`tổng chữ số: ${answer}`, `digit sum: ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
